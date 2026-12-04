import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import {
  moderateReviewContent,
  readAllReviews,
  toPublicReview,
  writeAllReviews,
} from "@/lib/reviews";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const sessionUser = await getSessionUser(request);
    if (!sessionUser) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      );
    }

    const { id } = await params;
    const all = await readAllReviews();
    const idx = all.findIndex((r) => r.id === id);
    if (idx < 0) {
      return NextResponse.json({ error: "Review not found." }, { status: 404 });
    }

    const target = all[idx];
    const body = await request.json();

    // Site owner moderation action (approve/reject pending reviews)
    if (
      sessionUser.role === "owner" &&
      (body?.moderationAction === "published" ||
        body?.moderationAction === "rejected")
    ) {
      all[idx] = {
        ...target,
        moderationStatus: body.moderationAction,
        updatedAt: new Date().toISOString(),
      };
      await writeAllReviews(all);
      return NextResponse.json({
        review: toPublicReview(all[idx], sessionUser.id),
        message:
          body.moderationAction === "published"
            ? "Review approved and published."
            : "Review marked as rejected.",
      });
    }

    // Strict ownership check for editing own review
    if (target.userId !== sessionUser.id) {
      return NextResponse.json(
        { error: "You can only edit your own reviews." },
        { status: 403 }
      );
    }

    const ratingRaw = body?.rating;
    const title = String(body?.title ?? "").trim();
    const reviewText = String(body?.reviewText ?? "").trim();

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

    const moderation = moderateReviewContent({ title, reviewText });
    all[idx] = {
      ...target,
      displayName: sessionUser.displayName,
      rating,
      title,
      reviewText,
      updatedAt: new Date().toISOString(),
      moderationStatus: moderation.status,
      moderationReason: moderation.reason,
    };

    await writeAllReviews(all);

    return NextResponse.json({
      review: toPublicReview(all[idx], sessionUser.id),
      moderationStatus: all[idx].moderationStatus,
      message:
        all[idx].moderationStatus === "published"
          ? "Your review is published"
          : all[idx].moderationStatus === "pending"
            ? "Your review is awaiting approval"
            : moderation.reason || "Review rejected by content guidelines.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid update payload." },
      { status: 400 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const sessionUser = await getSessionUser(request);
  if (!sessionUser) {
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401 }
    );
  }

  const { id } = await params;
  const all = await readAllReviews();
  const target = all.find((r) => r.id === id);
  if (!target) {
    return NextResponse.json({ error: "Review not found." }, { status: 404 });
  }

  if (target.userId !== sessionUser.id && sessionUser.role !== "owner") {
    return NextResponse.json(
      { error: "You can only delete your own reviews." },
      { status: 403 }
    );
  }

  const remaining = all.filter((r) => r.id !== id);
  await writeAllReviews(remaining);

  return NextResponse.json({ ok: true });
}
