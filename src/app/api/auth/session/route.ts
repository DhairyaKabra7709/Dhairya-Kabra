import { NextRequest, NextResponse } from "next/server";
import {
  ensureLocalOwnerCredential,
  getSessionUser,
  getSiteOwnerEmail,
  isEmailConfigured,
  sanitizeSessionUser,
} from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!process.env.VERCEL && !process.env.SITE_OWNER_PASSCODE?.trim()) {
    await ensureLocalOwnerCredential();
  }
  const user = await getSessionUser(request);
  return NextResponse.json(
    {
      user: sanitizeSessionUser(user),
      emailConfigured: isEmailConfigured(),
      ownerEmail: getSiteOwnerEmail(),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
