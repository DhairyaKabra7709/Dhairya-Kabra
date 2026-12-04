import { randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { books } from "@/data/author";

export type ModerationStatus = "pending" | "published" | "rejected";

export interface BookReview {
  id: string;
  bookId: string;
  userId: string;
  displayName: string;
  rating: number;
  title: string;
  reviewText: string;
  createdAt: string;
  updatedAt: string;
  moderationStatus: ModerationStatus;
  moderationReason?: string;
}

export interface PublicBookReview {
  id: string;
  bookId: string;
  displayName: string;
  rating: number;
  title: string;
  reviewText: string;
  createdAt: string;
  updatedAt: string;
  moderationStatus: ModerationStatus;
  isMine: boolean;
}

const REVIEWS_DIR = path.join(process.cwd(), "storage", "reviews");
const REVIEWS_PATH = path.join(REVIEWS_DIR, "reviews.json");

const reviewRateMap = new Map<string, number[]>();

async function ensureReviewsDir() {
  await mkdir(REVIEWS_DIR, { recursive: true });
}

export async function readAllReviews(): Promise<BookReview[]> {
  await ensureReviewsDir();
  try {
    const raw = await readFile(REVIEWS_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function writeAllReviews(reviews: BookReview[]): Promise<void> {
  await ensureReviewsDir();
  await writeFile(REVIEWS_PATH, JSON.stringify(reviews, null, 2), "utf8");
}

export function isValidBookId(bookId: string): boolean {
  return books.some((b) => b.slug === bookId);
}

export function checkReviewRateLimit(userId: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const recent = (reviewRateMap.get(userId) ?? []).filter(
    (ts) => now - ts < windowMs
  );
  if (recent.length >= 6) {
    reviewRateMap.set(userId, recent);
    return false;
  }
  recent.push(now);
  reviewRateMap.set(userId, recent);
  return true;
}

/**
 * Rating-blind moderation for spam and abuse.
 * Never checks or suppresses based on star rating (1-5 treated identically).
 */
export function moderateReviewContent(params: {
  title: string;
  reviewText: string;
  websiteHp?: string;
}): { status: ModerationStatus; reason?: string } {
  if (params.websiteHp && params.websiteHp.trim().length > 0) {
    return { status: "rejected", reason: "Automated spam field triggered." };
  }

  const combined = `${params.title} ${params.reviewText}`.toLowerCase();

  // Reject external URLs / link spam
  if (
    /https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|xyz|info|ru|click|tk)\b/i.test(
      combined
    )
  ) {
    return {
      status: "rejected",
      reason: "External links and promotional URLs are not allowed in reviews.",
    };
  }

  // Reject spam / phishing / abusive keywords
  const abusePatterns = [
    /\b(viagra|cialis|casino|crypto\s*giveaway|whatsapp\s*me|telegram\s*@|earn\s*\$\d+|free\s*followers|buy\s*cheap)\b/i,
    /\b(fuck|fucking|shithead|bitch|asshole|bastard|slur|kys|kill\s*yourself)\b/i,
  ];
  for (const re of abusePatterns) {
    if (re.test(combined)) {
      return {
        status: "rejected",
        reason: "Review did not meet community content guidelines.",
      };
    }
  }

  // Hold borderline repetitive/shouting content for owner approval
  const letters = params.reviewText.replace(/[^a-zA-Z]/g, "");
  const upperCount = (params.reviewText.match(/[A-Z]/g) ?? []).length;
  const upperRatio = letters.length > 20 ? upperCount / letters.length : 0;

  if (/(.)\1{7,}/.test(combined) || upperRatio > 0.72) {
    return {
      status: "pending",
      reason: "Held for routine author moderation review.",
    };
  }

  return { status: "published" };
}

export function toPublicReview(
  review: BookReview,
  currentUserId?: string | null
): PublicBookReview {
  return {
    id: review.id,
    bookId: review.bookId,
    displayName: review.displayName,
    rating: review.rating,
    title: review.title,
    reviewText: review.reviewText,
    createdAt: review.createdAt,
    updatedAt: review.updatedAt,
    moderationStatus: review.moderationStatus,
    isMine: Boolean(currentUserId && review.userId === currentUserId),
  };
}

export function generateReviewId(): string {
  return `rev-${Date.now()}-${randomBytes(4).toString("hex")}`;
}
