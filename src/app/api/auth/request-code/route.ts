import { NextRequest, NextResponse } from "next/server";
import { issueEmailVerificationCode } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: { email?: unknown; displayName?: unknown };
  try {
    body = (await request.json()) as { email?: unknown; displayName?: unknown };
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request payload." },
      { status: 400 }
    );
  }

  try {
    const email = String(body?.email ?? "").trim();
    const displayName = String(body?.displayName ?? "").trim();

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (displayName.length < 2 || displayName.length > 60) {
      return NextResponse.json(
        { error: "Please enter a public display name (2 to 60 characters)." },
        { status: 400 }
      );
    }

    const result = await issueEmailVerificationCode({ email, displayName });
    if (!result.ok) {
      return NextResponse.json(
        {
          error: result.error || "Could not send verification code.",
          emailConfigured: result.emailConfigured,
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      emailConfigured: result.emailConfigured,
      emailSent: result.emailSent,
      localVerificationCode: result.localVerificationCode,
      message: result.emailSent
        ? "Verification code sent to your email address."
        : "Outbound email provider (Gmail SMTP or RESEND_API_KEY) is not configured in .env.local. Use the one-time local verification code below to complete verified-email reader sign-in.",
    });
  } catch (err) {
    console.error("[request-code] Unexpected error:", err);
    return NextResponse.json(
      { error: "Unable to issue verification code right now." },
      { status: 500 }
    );
  }
}
