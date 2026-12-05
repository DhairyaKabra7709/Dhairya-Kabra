import { NextResponse } from "next/server";
export async function POST() {
  return NextResponse.json({ error: "Email verification is no longer required. Submit your review directly on the book page." }, { status: 410 });
}
