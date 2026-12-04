import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import {
  checkReviewRateLimit,
  generateReviewId,
  isValidBookId,
  moderateReviewContent,
  readAllReviews,
  toPublicReview,
  writeAllReviews,
  type BookReview,
} from "@/lib/reviews";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const bookId = request.nextUrl.searchParams.get("bookId")?.trim() || "";
  if (bookId && !isValidBookId(bookId)) {
    return NextResponse.json({ error: "Unknown book." }, { status: 404 });
  }

  const sessionUser = await getSessionUser(request);
  const all = await readAllReviews();

  const scoped = bookId ? all.filter((r) => r.bookId === bookId) : all;

  // Public published reviews only
  const published = scoped
    .filter((r) => r.moderationStatus === "published")
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const reviewCount = published.length;
  const averageRating =
    reviewCount > 0
      ? Number(
          (
            published.reduce((sum, r) => sum + r.rating, 0) / reviewCount
          ).toFixed(1)
        )
      : null;

  // Signed-in user's own pending/rejected/published reviews (only for them)
  const myReviews = sessionUser
    ? scoped
        .filter((r) => r.userId === sessionUser.id)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .map((r) => toPublicReview(r, sessionUser.id))
    : [];

  // Owner moderation queue (only if site owner)
  const moderationQueue =
    sessionUser?.role === "owner"
      ? scoped
          .filter((r) => r.moderationStatus !== "published")
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
          .map((r) => toPublicReview(r, sessionUser.id))
      : [];

  return NextResponse.json(
    {
      bookId: bookId || null,
      averageRating,
      reviewCount,
      reviews: published.map((r) => toPublicReview(r, sessionUser?.id)),
      myReviews,
      moderationQueue,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: NextRequest) {
  try {
    const sessionUser = await getSessionUser(request);
    if (!sessionUser) {
      return NextResponse.json(
        { error: "Please sign in before submitting a review." },
        { status: 401 }
      );
    }

    if (!checkReviewRateLimit(sessionUser.id)) {
      return NextResponse.json(
        { error: "You have submitted several reviews recently. Please wait a few minutes." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const bookId = String(body?.bookId ?? "").trim();
    const ratingRaw = body?.rating;
    const title = String(body?.title ?? "").trim();
    const reviewText = String(body?.reviewText ?? "").trim();
    const consent = body?.consent === true;
    const websiteHp = String(body?.websiteHp ?? "");

    if (!isValidBookId(bookId)) {
      return NextResponse.json(
        { error: "Please select an existing book from the catalog." },
        { status: 400 }
      );
    }

    const rating =
      typeof ratingRaw === "number" && Number.isInteger(ratingRaw)
        ? ratingRaw
        : NaN;
    if (Number.isNaN(rating) || rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: "Please choose a rating between 1 and 5 stars." },
        { status: 400 }
      );
    }

    if (title.length < 3 || title.length > 120) {
      return NextResponse.json(
        { error: "Review title must be between 3 and 120 characters." },
        { status: 400 }
      );
    }

    if (reviewText.length < 15 || reviewText.length > 2000) {
      return NextResponse.json(
        { error: "Review text must be between 15 and 2000 characters." },
        { status: 400 }
      );
    }

    if (!consent) {
      return NextResponse.json(
        {
          error:
            "Please confirm the consent checkbox to publish your rating and review with your display name.",
        },
        { status: 400 }
      );
    }

    const moderation = moderateReviewContent({ title, reviewText, websiteHp });
    const now = new Date().toISOString();

    const newReview: BookReview = {
      id: generateReviewId(),
      bookId,
      userId: sessionUser.id, // Always derived from verified session, never client payload
      displayName: sessionUser.displayName,
      rating,
      title,
      reviewText,
      createdAt: now,
      updatedAt: now,
      moderationStatus: moderation.status,
      moderationReason: moderation.reason,
    };

    const existing = await readAllReviews();
    existing.unshift(newReview);
    await writeAllReviews(existing);

    const statusMessage =
      newReview.moderationStatus === "published"
        ? "Your review is published"
        : newReview.moderationStatus === "pending"
          ? "Your review is awaiting approval"
          : moderation.reason ||
            "Your review could not be published due to content guidelines.";

    return NextResponse.json(
      {
        review: toPublicReview(newReview, sessionUser.id),
        moderationStatus: newReview.moderationStatus,
        message: statusMessage,
      },
      { status: newReview.moderationStatus === "rejected" ? 422 : 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid review submission payload." },
      { status: 400 }
    );
  }
}
