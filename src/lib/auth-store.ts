import { createHash } from "node:crypto";
import type { AuthUser, UserRole } from "./auth";

export function usesRemoteAuthStore(): boolean {
  return Boolean(process.env.VERCEL || process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL);
}

export async function authRedis<T>(command: (string | number)[]): Promise<T> {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new Error("Reader authentication requires a connected Redis database.");
  if (new URL(url).protocol !== "https:") throw new Error("Redis requires HTTPS.");
  const response = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`Authentication storage returned ${response.status}.`);
  const data = await response.json() as { result: T; error?: string };
  if (data.error) throw new Error("Authentication storage command failed.");
  return data.result;
}

function emailHash(email: string): string {
  return createHash("sha256").update(email.trim().toLowerCase()).digest("hex");
}

function codeKey(email: string) { return `dk:auth:code:${emailHash(email)}`; }

export async function readRemoteUser(id: string): Promise<AuthUser | null> {
  const raw = await authRedis<string | null>(["GET", `dk:auth:user:${id}`]);
  return raw ? JSON.parse(raw) as AuthUser : null;
}

export async function upsertRemoteUser(params: { email: string; displayName: string; role: UserRole }): Promise<AuthUser> {
  const now = new Date().toISOString();
  const user: AuthUser = {
    id: `usr-${emailHash(params.email)}`, email: params.email.trim().toLowerCase(),
    displayName: params.displayName.trim().slice(0, 60) || "Reader", role: params.role,
    createdAt: now, updatedAt: now,
  };
  const script = `
    local user = cjson.decode(ARGV[1])
    local old = redis.call('GET', KEYS[1])
    if old then
      old = cjson.decode(old)
      user.createdAt = old.createdAt
      if old.role == 'owner' then user.role = 'owner' end
    end
    local raw = cjson.encode(user)
    redis.call('SET', KEYS[1], raw)
    return raw
  `;
  return JSON.parse(await authRedis<string>(["EVAL", script, 1, `dk:auth:user:${user.id}`, JSON.stringify(user)])) as AuthUser;
}

export async function allowRemoteCodeRequest(email: string): Promise<boolean> {
  const script = `
    local count = redis.call('INCR', KEYS[1])
    if count == 1 then redis.call('EXPIRE', KEYS[1], 900) end
    return count
  `;
  return await authRedis<number>(["EVAL", script, 1, `dk:auth:requests:${emailHash(email)}`]) <= 5;
}

export async function saveRemoteCode(record: { email: string; displayName: string; codeHash: string; expiresAt: number; attempts: number }): Promise<void> {
  await authRedis(["SET", codeKey(record.email), JSON.stringify(record), "EX", 600]);
}

export async function consumeRemoteCode(email: string, hash: string): Promise<{ ok: boolean; displayName?: string; error?: string }> {
  // Validate, increment attempts, and consume in one atomic operation so a code
  // cannot be replayed by concurrent serverless instances.
  const script = `
    local raw = redis.call('GET', KEYS[1])
    if not raw then return cjson.encode({ok=false, error='Verification code expired or not found. Please request a new code.'}) end
    local record = cjson.decode(raw)
    if record.attempts >= 5 then
      redis.call('DEL', KEYS[1])
      return cjson.encode({ok=false, error='Too many invalid attempts. Please request a new code.'})
    end
    if record.codeHash ~= ARGV[1] then
      record.attempts = record.attempts + 1
      redis.call('SET', KEYS[1], cjson.encode(record), 'KEEPTTL')
      return cjson.encode({ok=false, error='Incorrect verification code.'})
    end
    redis.call('DEL', KEYS[1])
    return cjson.encode({ok=true, displayName=record.displayName})
  `;
  return JSON.parse(await authRedis<string>(["EVAL", script, 1, codeKey(email), hash]));
}
