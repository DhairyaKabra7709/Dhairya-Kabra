import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { deleteReview, isFeaturedReview, readAllReviews, saveReview } from "@/lib/reviews";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function ownerAllowed(request: NextRequest) {
  const origin = request.headers.get("origin");
  return (!origin || origin === request.nextUrl.origin) && (await getSessionUser(request))?.role === "owner";
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    if (!await ownerAllowed(request)) return NextResponse.json({ error: "Owner access required." }, { status: 403 });
    const { id } = await params;
    const target = (await readAllReviews()).find((review) => review.id === id);
    if (!target) return NextResponse.json({ error: "Review not found." }, { status: 404 });
    const body = await request.json();
    if (!["published", "rejected"].includes(body?.moderationAction)) return NextResponse.json({ error: "Invalid moderation action." }, { status: 400 });
    const review = { ...target, moderationStatus: body.moderationAction as "published" | "rejected", updatedAt: new Date().toISOString() };
    await saveReview(review);
    return NextResponse.json({ ok: true, message: isFeaturedReview(review) ? "Review is visible in selected positive reviews." : "Review is visible only to the owner." });
  } catch {
    return NextResponse.json({ error: "Unable to update review." }, { status: 503 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    if (!await ownerAllowed(request)) return NextResponse.json({ error: "Owner access required." }, { status: 403 });
    const { id } = await params;
    await deleteReview(id);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to delete review." }, { status: 503 });
  }
}
