import { NextRequest, NextResponse } from "next/server";
import {
  SESSION_COOKIE_NAME,
  createSessionToken,
  sanitizeSessionUser,
  verifyOwnerLogin,
} from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const email = String(body?.email ?? "").trim();
    const passcode = String(body?.passcode ?? "");

    if (!email || !passcode) {
      return NextResponse.json(
        { error: "Please enter the site owner email and passcode." },
        { status: 400 }
      );
    }

    const result = await verifyOwnerLogin({ email, passcode });
    if (!result.ok || !result.user) {
      return NextResponse.json(
        { error: result.error || "Owner authentication failed." },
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
      { error: "Invalid sign-in request." },
      { status: 400 }
    );
  }
}
