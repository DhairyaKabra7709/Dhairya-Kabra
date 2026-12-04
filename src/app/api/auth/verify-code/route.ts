import { NextRequest, NextResponse } from "next/server";
import {
  SESSION_COOKIE_NAME,
  createSessionToken,
  sanitizeSessionUser,
  verifyEmailCode,
} from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const email = String(body?.email ?? "").trim();
    const code = String(body?.code ?? "").trim();
    const displayName = String(body?.displayName ?? "").trim();

    if (!email || !/^\d{6}$/.test(code)) {
      return NextResponse.json(
        { error: "Please enter your email and the 6-digit verification code." },
        { status: 400 }
      );
    }

    const result = await verifyEmailCode({ email, code, displayName });
    if (!result.ok || !result.user) {
      return NextResponse.json(
        { error: result.error || "Verification failed." },
        { status: 401 }
      );
    }

    const token = await createSessionToken(result.user.id);
    const response = NextResponse.json({
      ok: true,
      user: sanitizeSessionUser(result.user),
    });

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Invalid verification request." },
      { status: 400 }
    );
  }
}
