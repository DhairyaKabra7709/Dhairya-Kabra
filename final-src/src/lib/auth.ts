import {
  createHash,
  createHmac,
  randomBytes,
  randomInt,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { NextRequest } from "next/server";
import nodemailer from "nodemailer";
import { authorProfile } from "@/data/author";
import { usesRemoteAuthStore, readRemoteUser, upsertRemoteUser, allowRemoteCodeRequest, saveRemoteCode, consumeRemoteCode } from "./auth-store";

export type UserRole = "reader" | "owner";

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

export interface PublicSessionUser {
  id: string;
  displayName: string;
  role: UserRole;
  email: string;
}

interface VerificationCodeRecord {
  email: string;
  displayName: string;
  codeHash: string;
  expiresAt: number;
  attempts: number;
  requestedAt: number;
}

interface RateBucket {
  timestamps: number[];
}

interface OwnerCredential {
  salt: string;
  hash: string;
}

const AUTH_DIR = path.join(process.cwd(), "storage", "auth");
const SECRET_PATH = path.join(AUTH_DIR, ".secret");
const USERS_PATH = path.join(AUTH_DIR, "users.json");
const CODES_PATH = path.join(AUTH_DIR, "codes.json");
const OWNER_CRED_PATH = path.join(AUTH_DIR, "owner-credential.json");
const OWNER_PASSCODE_TXT = path.join(AUTH_DIR, "owner-passcode.txt");

export const SESSION_COOKIE_NAME = "dk_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

const codeRequestBuckets = new Map<string, RateBucket>();
const ownerAttemptBuckets = new Map<string, RateBucket>();

export function getSiteOwnerEmail(): string {
  return (process.env.SITE_OWNER_EMAIL || authorProfile.contact.email)
    .trim()
    .toLowerCase();
}

interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
}

function getSmtpConfig(): SmtpConfig | null {
  const user = (
    process.env.SMTP_USER ||
    process.env.GMAIL_USER ||
    ""
  ).trim();
  const rawPass =
    process.env.SMTP_PASS ||
    process.env.GMAIL_APP_PASSWORD ||
    "";
  const pass = rawPass.replace(/\s+/g, "").trim();

  if (!user || !pass) return null;

  const isGmail =
    Boolean(process.env.GMAIL_APP_PASSWORD?.trim()) ||
    user.toLowerCase().endsWith("@gmail.com");
  const host = (
    process.env.SMTP_HOST || (isGmail ? "smtp.gmail.com" : "")
  ).trim();
  if (!host) return null;

  const port = Number(process.env.SMTP_PORT || (isGmail ? 465 : 587));
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE.trim().toLowerCase() === "true"
      : port === 465;

  const from = (
    process.env.EMAIL_FROM_ADDRESS ||
    `${authorProfile.name} <${user}>`
  ).trim();

  return { host, port, secure, user, pass, from };
}

function isResendConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      process.env.EMAIL_FROM_ADDRESS?.trim()
  );
}

export function isEmailConfigured(): boolean {
  return isResendConfigured() || Boolean(getSmtpConfig());
}

async function ensureAuthDir() {
  await mkdir(AUTH_DIR, { recursive: true });
}

async function getSessionSecret(): Promise<string> {
  if (process.env.AUTH_SECRET?.trim()) {
    return process.env.AUTH_SECRET.trim();
  }
  if (process.env.VERCEL) {
    throw new Error("AUTH_SECRET must be configured for deployed authentication.");
  }
  await ensureAuthDir();
  try {
    const existing = (await readFile(SECRET_PATH, "utf8")).trim();
    if (existing.length >= 32) return existing;
  } catch {
    // Generate once
  }
  const generated = randomBytes(32).toString("hex");
  await writeFile(SECRET_PATH, generated, { encoding: "utf8", mode: 0o600 });
  return generated;
}

function hashCode(email: string, code: string): string {
  return createHash("sha256")
    .update(`${email.toLowerCase()}:${code}`)
    .digest("hex");
}

function checkRateLimit(
  map: Map<string, RateBucket>,
  key: string,
  maxRequests: number,
  windowMs: number
): boolean {
  const now = Date.now();
  const bucket = map.get(key) ?? { timestamps: [] };
  const recent = bucket.timestamps.filter((ts) => now - ts < windowMs);
  if (recent.length >= maxRequests) {
    map.set(key, { timestamps: recent });
    return false;
  }
  recent.push(now);
  map.set(key, { timestamps: recent });
  return true;
}

async function readJsonArray<T>(filePath: string): Promise<T[]> {
  await ensureAuthDir();
  try {
    const raw = await readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeJsonArray<T>(filePath: string, data: T[]): Promise<void> {
  await ensureAuthDir();
  await writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}

export async function findUserById(id: string): Promise<AuthUser | null> {
  const owner = getConfiguredOwner();
  if (owner && id === owner.id) return owner;
  if (usesRemoteAuthStore()) return readRemoteUser(id);
  const users = await readJsonArray<AuthUser>(USERS_PATH);
  return users.find((u) => u.id === id) ?? null;
}

// The single configured owner does not need a writable user database.
function getConfiguredOwner(): AuthUser | null {
  if (!process.env.SITE_OWNER_PASSCODE?.trim()) return null;
  const email = getSiteOwnerEmail();
  return {
    id: `owner-${createHash("sha256").update(email).digest("hex")}`,
    email,
    displayName: authorProfile.name,
    role: "owner",
    createdAt: "1970-01-01T00:00:00.000Z",
    updatedAt: "1970-01-01T00:00:00.000Z",
  };
}

export async function upsertVerifiedUser(params: {
  email: string;
  displayName: string;
  role: UserRole;
}): Promise<AuthUser> {
  if (usesRemoteAuthStore()) return upsertRemoteUser(params);
  const normalizedEmail = params.email.trim().toLowerCase();
  const cleanName = params.displayName.trim().slice(0, 60);
  const users = await readJsonArray<AuthUser>(USERS_PATH);
  const now = new Date().toISOString();

  const existingIdx = users.findIndex((u) => u.email === normalizedEmail);
  if (existingIdx >= 0) {
    const updated: AuthUser = {
      ...users[existingIdx],
      displayName: cleanName || users[existingIdx].displayName,
      role: params.role === "owner" ? "owner" : users[existingIdx].role,
      updatedAt: now,
    };
    users[existingIdx] = updated;
    await writeJsonArray(USERS_PATH, users);
    return updated;
  }

  const created: AuthUser = {
    id: `usr-${Date.now()}-${randomBytes(4).toString("hex")}`,
    email: normalizedEmail,
    displayName: cleanName || "Reader",
    role: params.role,
    createdAt: now,
    updatedAt: now,
  };
  users.push(created);
  await writeJsonArray(USERS_PATH, users);
  return created;
}

export async function createSessionToken(userId: string): Promise<string> {
  const secret = await getSessionSecret();
  const nowSec = Math.floor(Date.now() / 1000);
  const payload = Buffer.from(
    JSON.stringify({
      sub: userId,
      iat: nowSec,
      exp: nowSec + SESSION_TTL_SECONDS,
    })
  ).toString("base64url");

  const sig = createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export async function verifySessionToken(
  token: string | undefined
): Promise<AuthUser | null> {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;

  try {
    const secret = await getSessionSecret();
    const expectedSig = createHmac("sha256", secret)
      .update(payload)
      .digest("base64url");

    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expBuf.length || !timingSafeEqual(sigBuf, expBuf)) {
      return null;
    }

    const decoded = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as { sub?: string; exp?: number };

    if (!decoded.sub || !decoded.exp) return null;
    if (Math.floor(Date.now() / 1000) > decoded.exp) return null;

    return await findUserById(decoded.sub);
  } catch {
    return null;
  }
}

export async function getSessionUser(
  request: NextRequest
): Promise<AuthUser | null> {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function sanitizeSessionUser(
  user: AuthUser | null
): PublicSessionUser | null {
  if (!user) return null;
  return {
    id: user.id,
    displayName: user.displayName,
    role: user.role,
    email: user.email,
  };
}

export async function issueEmailVerificationCode(params: {
  email: string;
  displayName: string;
}): Promise<{
  ok: boolean;
  error?: string;
  emailConfigured: boolean;
  emailSent: boolean;
  localVerificationCode?: string;
}> {
  const normalizedEmail = params.email.trim().toLowerCase();
  const ownerEmail = getSiteOwnerEmail();
  const configured = isEmailConfigured();

  if (process.env.NODE_ENV === "production" && !configured) {
    return {
      ok: false,
      emailConfigured: false,
      emailSent: false,
      error: "Email sign-in is temporarily unavailable. Please try again later.",
    };
  }

  if (normalizedEmail === ownerEmail && !configured) {
    return {
      ok: false,
      emailConfigured: false,
      emailSent: false,
      error:
        "Outbound email is not configured locally. Please use the Site Owner Passcode tab to sign in as the site owner.",
    };
  }

  const allowed = usesRemoteAuthStore()
    ? await allowRemoteCodeRequest(normalizedEmail)
    : checkRateLimit(codeRequestBuckets, normalizedEmail, 5, 15 * 60 * 1000);
  if (!allowed) {
    return {
      ok: false,
      emailConfigured: configured,
      emailSent: false,
      error: "Too many verification requests. Please wait a few minutes.",
    };
  }

  const code = String(randomInt(100000, 1000000));
  const now = Date.now();
  const record: VerificationCodeRecord = {
    email: normalizedEmail,
    displayName: params.displayName.trim().slice(0, 60),
    codeHash: hashCode(normalizedEmail, code),
    expiresAt: now + 10 * 60 * 1000, // 10 minutes
    attempts: 0,
    requestedAt: now,
  };

  if (usesRemoteAuthStore()) {
    await saveRemoteCode(record);
  } else {
    const existing = await readJsonArray<VerificationCodeRecord>(CODES_PATH);
    const filtered = existing.filter(
      (c) => c.email !== normalizedEmail && c.expiresAt > now
    );
    filtered.push(record);
    await writeJsonArray(CODES_PATH, filtered);
  }

  if (configured) {
    const subject = `Your verification code for ${authorProfile.name} Website`;
    const text = `Your one-time verification code is: ${code}\n\nThis code expires in 10 minutes.`;
    const html = `
      <div style="font-family: Georgia, serif; max-width: 520px; margin: 0 auto; padding: 24px; background: #0d0f15; color: #f4f1eb; border-radius: 16px; border: 1px solid rgba(255,255,255,0.14);">
        <p style="font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: #c8ae82; margin: 0 0 8px;">${authorProfile.name}</p>
        <h2 style="margin: 0 0 12px; font-weight: 500; font-size: 22px;">Reader Verification Code</h2>
        <p style="font-size: 14px; color: #aaaebb; line-height: 1.6; margin: 0 0 18px;">Use this one-time 6-digit code to finish verifying your email address:</p>
        <div style="font-family: monospace; font-size: 28px; font-weight: 700; letter-spacing: 0.25em; color: #c8ae82; padding: 14px 18px; background: rgba(255,255,255,0.06); border-radius: 12px; text-align: center; margin-bottom: 18px;">${code}</div>
        <p style="font-size: 12px; color: #aaaebb; margin: 0;">This code expires in 10 minutes. If you did not request it, you can ignore this email.</p>
      </div>
    `;

    const smtp = getSmtpConfig();
    if (smtp) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtp.host,
          port: smtp.port,
          secure: smtp.secure,
          auth: {
            user: smtp.user,
            pass: smtp.pass,
          },
        });
        await transporter.sendMail({
          from: smtp.from,
          to: normalizedEmail,
          subject,
          text,
          html,
        });
        return {
          ok: true,
          emailConfigured: true,
          emailSent: true,
        };
      } catch (err) {
        console.error("[auth] SMTP sendMail error:", err);
        return {
          ok: false,
          emailConfigured: true,
          emailSent: false,
          error:
            "Unable to send verification email via SMTP. Please verify your SMTP/Gmail App Password settings.",
        };
      }
    }

    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM_ADDRESS,
          to: [normalizedEmail],
          subject,
          text,
          html,
        }),
      });

      if (!res.ok) {
        const detail = await res.text().catch(() => "");
        console.error("[auth] Resend API error:", res.status, detail);
        return {
          ok: false,
          emailConfigured: true,
          emailSent: false,
          error: "Unable to send verification email right now. Please try again.",
        };
      }

      return {
        ok: true,
        emailConfigured: true,
        emailSent: true,
      };
    } catch (err) {
      console.error("[auth] Resend network error:", err);
      return {
        ok: false,
        emailConfigured: true,
        emailSent: false,
        error: "Unable to reach email service right now. Please try again.",
      };
    }
  }

  // Honest local fallback ONLY for non-owner reader sign-in when Resend is unconfigured
  return {
    ok: true,
    emailConfigured: false,
    emailSent: false,
    localVerificationCode: code,
  };
}

export async function verifyEmailCode(params: {
  email: string;
  code: string;
  displayName?: string;
}): Promise<{ ok: boolean; user?: AuthUser; error?: string }> {
  const normalizedEmail = params.email.trim().toLowerCase();
  const cleanCode = params.code.trim();
  const now = Date.now();

  if (usesRemoteAuthStore()) {
    if (!/^\d{6}$/.test(cleanCode)) return { ok: false, error: "Enter a six-digit verification code." };
    const result = await consumeRemoteCode(normalizedEmail, hashCode(normalizedEmail, cleanCode));
    if (!result.ok) return { ok: false, error: result.error };
    const user = await upsertVerifiedUser({
      email: normalizedEmail,
      displayName: params.displayName?.trim() || result.displayName || "Reader",
      role: normalizedEmail === getSiteOwnerEmail() ? "owner" : "reader",
    });
    return { ok: true, user };
  }

  const records = await readJsonArray<VerificationCodeRecord>(CODES_PATH);
  const idx = records.findIndex((r) => r.email === normalizedEmail);
  if (idx < 0) {
    return { ok: false, error: "No active verification code found for this email." };
  }

  const record = records[idx];
  if (now > record.expiresAt) {
    records.splice(idx, 1);
    await writeJsonArray(CODES_PATH, records);
    return { ok: false, error: "Verification code expired. Please request a new code." };
  }

  if (record.attempts >= 5) {
    records.splice(idx, 1);
    await writeJsonArray(CODES_PATH, records);
    return {
      ok: false,
      error: "Too many invalid attempts. Please request a new verification code.",
    };
  }

  const providedHash = Buffer.from(hashCode(normalizedEmail, cleanCode));
  const storedHash = Buffer.from(record.codeHash);
  if (
    providedHash.length !== storedHash.length ||
    !timingSafeEqual(providedHash, storedHash)
  ) {
    record.attempts += 1;
    records[idx] = record;
    await writeJsonArray(CODES_PATH, records);
    return { ok: false, error: "Incorrect verification code." };
  }

  // Consume code on success
  records.splice(idx, 1);
  await writeJsonArray(CODES_PATH, records);

  const role: UserRole =
    normalizedEmail === getSiteOwnerEmail() ? "owner" : "reader";
  const user = await upsertVerifiedUser({
    email: normalizedEmail,
    displayName: params.displayName?.trim() || record.displayName || "Reader",
    role,
  });

  return { ok: true, user };
}

export async function ensureLocalOwnerCredential(): Promise<OwnerCredential> {
  await ensureAuthDir();
  try {
    const raw = await readFile(OWNER_CRED_PATH, "utf8");
    const parsed = JSON.parse(raw) as OwnerCredential;
    if (parsed.salt && parsed.hash) return parsed;
  } catch {
    // Generate initial local passcode once
  }

  const generatedPasscode = randomBytes(9).toString("base64url");
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(generatedPasscode, salt, 64).toString("hex");
  const cred: OwnerCredential = { salt, hash };

  await writeFile(OWNER_CRED_PATH, JSON.stringify(cred, null, 2), "utf8");
  await writeFile(
    OWNER_PASSCODE_TXT,
    `Site Owner Login Email: ${getSiteOwnerEmail()}\nSite Owner Passcode: ${generatedPasscode}\n(Set SITE_OWNER_PASSCODE in .env.local to override.)\n`,
    "utf8"
  );
  return cred;
}

export async function verifyOwnerLogin(params: {
  email: string;
  passcode: string;
}): Promise<{ ok: boolean; user?: AuthUser; error?: string }> {
  const normalizedEmail = params.email.trim().toLowerCase();
  const cleanPasscode = params.passcode.trim();
  const ownerEmail = getSiteOwnerEmail();

  if (!checkRateLimit(ownerAttemptBuckets, "owner-login", 6, 15 * 60 * 1000)) {
    return {
      ok: false,
      error: "Too many sign-in attempts. Please wait 15 minutes and try again.",
    };
  }

  if (normalizedEmail !== ownerEmail) {
    return { ok: false, error: "Email does not match the configured site owner." };
  }

  const envPasscode = process.env.SITE_OWNER_PASSCODE?.trim();
  if (envPasscode) {
    const provided = Buffer.from(cleanPasscode);
    const expected = Buffer.from(envPasscode);
    if (
      provided.length !== expected.length ||
      !timingSafeEqual(provided, expected)
    ) {
      return { ok: false, error: "Invalid site owner passcode." };
    }
    if (process.env.VERCEL && !process.env.AUTH_SECRET?.trim()) {
      return { ok: false, error: "Owner sign-in is not configured. Set AUTH_SECRET in the hosting environment." };
    }
    return { ok: true, user: getConfiguredOwner()! };
  } else {
    if (process.env.VERCEL) {
      return { ok: false, error: "Owner sign-in is not configured. Set SITE_OWNER_PASSCODE and AUTH_SECRET in the hosting environment." };
    }
    const cred = await ensureLocalOwnerCredential();
    const derived = scryptSync(cleanPasscode, cred.salt, 64);
    const stored = Buffer.from(cred.hash, "hex");
    if (derived.length !== stored.length || !timingSafeEqual(derived, stored)) {
      return { ok: false, error: "Invalid site owner passcode." };
    }
  }

  const user = await upsertVerifiedUser({
    email: ownerEmail,
    displayName: authorProfile.name,
    role: "owner",
  });

  return { ok: true, user };
}
