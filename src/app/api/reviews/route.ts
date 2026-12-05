import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { checkReviewRateLimit, generateReviewId, isFeaturedReview, isValidBookId, moderateReviewContent, readAllReviews, reviewRequestKey, saveReview, toPublicReview, type BookReview } from "@/lib/reviews";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const bookId = request.nextUrl.searchParams.get("bookId")?.trim() || "";
    if (bookId && !isValidBookId(bookId)) return NextResponse.json({ error: "Unknown book." }, { status: 404 });
    const user = await getSessionUser(request);
    const all = (await readAllReviews()).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    const featured = all.filter((review) => (!bookId || review.bookId === bookId) && isFeaturedReview(review));
    return NextResponse.json({
      bookId: bookId || null,
      reviews: featured.map((review) => toPublicReview(review)),
      ownerReviews: user?.role === "owner" ? all.map((review) => ({ ...toPublicReview(review), moderationReason: review.moderationReason })) : [],
    }, { headers: { "Cache-Control": "private, no-store", Vary: "Cookie" } });
  } catch {
    return NextResponse.json({ error: "Reviews are temporarily unavailable." }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  let body;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid submission." }, { status: 400 }); }
  const bookId = String(body?.bookId ?? "").trim();
  const displayName = String(body?.displayName ?? "").trim();
  const rating = body?.rating;
  const title = String(body?.title ?? "").trim();
  const reviewText = String(body?.reviewText ?? "").trim();
  if (!isValidBookId(bookId)) return NextResponse.json({ error: "Select a book from the catalogue." }, { status: 400 });
  if (displayName.length < 2 || displayName.length > 60) return NextResponse.json({ error: "Display name must be 2–60 characters." }, { status: 400 });
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return NextResponse.json({ error: "Choose 1–5 stars." }, { status: 400 });
  if (title.length < 3 || title.length > 120) return NextResponse.json({ error: "Review title must be 3–120 characters." }, { status: 400 });
  if (reviewText.length < 15 || reviewText.length > 2000) return NextResponse.json({ error: "Review must be 15–2000 characters." }, { status: 400 });
  if (body?.consent !== true) return NextResponse.json({ error: "Please agree to the review display policy." }, { status: 400 });
  try {
    const ip = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (!await checkReviewRateLimit(reviewRequestKey(ip))) return NextResponse.json({ error: "Too many submissions. Please wait ten minutes." }, { status: 429 });
    const moderation = moderateReviewContent({ title, reviewText, websiteHp: String(body?.websiteHp ?? "") });
    const now = new Date().toISOString();
    const review: BookReview = {
      id: generateReviewId(), bookId, userId: `guest-${generateReviewId()}`, displayName, rating, title, reviewText,
      createdAt: now, updatedAt: now, moderationStatus: moderation.status, moderationReason: moderation.reason,
    };
    await saveReview(review);
    return NextResponse.json({
      ok: true,
      message: isFeaturedReview(review)
        ? "Thank you. Your review appears in the selected positive reviews."
        : "Thank you. Your feedback has been received privately by the site owner.",
    }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to save your review right now. Please try again." }, { status: 503 });
  }
}
