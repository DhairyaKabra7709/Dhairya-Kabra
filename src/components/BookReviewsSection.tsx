"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Pencil,
  ShieldAlert,
  Star,
  Trash2,
} from "lucide-react";
import { books } from "@/data/author";
import type { PublicSessionUser } from "@/lib/auth";
import type { PublicBookReview } from "@/lib/reviews";
import { AuthBox } from "./AuthBox";
import { ScrollReveal } from "./ScrollReveal";

interface ReviewsPayload {
  bookId: string | null;
  averageRating: number | null;
  reviewCount: number;
  reviews: PublicBookReview[];
  myReviews: PublicBookReview[];
  moderationQueue: PublicBookReview[];
}

function StarDisplay({ rating }: { rating: number }) {
  return (
    <span
      className="inline-flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((value) => (
        <Star
          key={value}
          className={`h-4 w-4 ${
            value <= rating
              ? "fill-[var(--obs-accent)] text-[var(--obs-accent)]"
              : "text-[var(--obs-muted)]/40"
          }`}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export function BookReviewsSection({
  defaultBookSlug,
}: {
  defaultBookSlug?: string;
}) {
  const [selectedBookSlug, setSelectedBookSlug] = useState<string>(
    defaultBookSlug && books.some((b) => b.slug === defaultBookSlug)
      ? defaultBookSlug
      : books[0]?.slug ?? "my-idiot"
  );

  const [sessionUser, setSessionUser] = useState<PublicSessionUser | null>(null);
  const [emailConfigured, setEmailConfigured] = useState(false);
  const [ownerEmailHint, setOwnerEmailHint] = useState("");

  const [data, setData] = useState<ReviewsPayload>({
    bookId: selectedBookSlug,
    averageRating: null,
    reviewCount: 0,
    reviews: [],
    myReviews: [],
    moderationQueue: [],
  });
  const [loadingReviews, setLoadingReviews] = useState(true);

  // Review Form State — NO default star selection
  const [rating, setRating] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [consent, setConsent] = useState(false);
  const [websiteHp, setWebsiteHp] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [submitResult, setSubmitResult] = useState<{
    type: "idle" | "published" | "pending" | "error";
    message: string;
    submittedReview?: {
      bookId: string;
      rating: number;
      title: string;
      reviewText: string;
    };
  }>({ type: "idle", message: "" });

  const [copiedExternal, setCopiedExternal] = useState(false);

  // Edit Review State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editRating, setEditRating] = useState<number>(5);
  const [editTitle, setEditTitle] = useState("");
  const [editText, setEditText] = useState("");
  const [editBusy, setEditBusy] = useState(false);

  const selectedBook = useMemo(
    () => books.find((b) => b.slug === selectedBookSlug) ?? books[0],
    [selectedBookSlug]
  );

  // External review platforms strictly from configured book links
  const externalDestinations = useMemo(() => {
    const links = selectedBook?.purchaseLinks ?? [];
    return links
      .filter(
        (l) =>
          l.label.includes("Amazon") ||
          l.label.includes("Flipkart") ||
          l.label.includes("Google")
      )
      .map((l) => ({
        label: l.label,
        url: l.url,
      }));
  }, [selectedBook]);

  const loadSession = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/session", { cache: "no-store" });
      if (!res.ok) return;
      const json = await res.json();
      setSessionUser(json?.user ?? null);
      setEmailConfigured(Boolean(json?.emailConfigured));
      setOwnerEmailHint(String(json?.ownerEmail ?? ""));
    } catch {
      // Ignore network hiccup
    }
  }, []);

  const loadReviews = useCallback(async (slug: string) => {
    setLoadingReviews(true);
    try {
      const res = await fetch(
        `/api/reviews?bookId=${encodeURIComponent(slug)}`,
        { cache: "no-store" }
      );
      if (!res.ok) return;
      const json = (await res.json()) as ReviewsPayload;
      setData(json);
    } catch {
      // Ignore transient network error
    } finally {
      setLoadingReviews(false);
    }
  }, []);

  useEffect(() => {
    loadSession();
    const onAuthChanged = () => {
      loadSession();
      loadReviews(selectedBookSlug);
    };
    window.addEventListener("dk-auth-changed", onAuthChanged);
    return () => window.removeEventListener("dk-auth-changed", onAuthChanged);
  }, [loadSession, loadReviews, selectedBookSlug]);

  useEffect(() => {
    loadReviews(selectedBookSlug);
  }, [selectedBookSlug, loadReviews]);

  async function handleSubmitReview(e: React.FormEvent) {
    e.preventDefault();

    if (!sessionUser) {
      setSubmitResult({
        type: "error",
        message: "Please sign in above before submitting your website review.",
      });
      return;
    }

    if (rating === null || rating < 1 || rating > 5) {
      setSubmitResult({
        type: "error",
        message: "Please select a rating from 1 to 5 stars.",
      });
      return;
    }

    if (title.trim().length < 3) {
      setSubmitResult({
        type: "error",
        message: "Please enter a review title (at least 3 characters).",
      });
      return;
    }

    if (reviewText.trim().length < 15) {
      setSubmitResult({
        type: "error",
        message: "Please write at least 15 characters for your review.",
      });
      return;
    }

    if (!consent) {
      setSubmitResult({
        type: "error",
        message:
          "Please check the consent box to publish your rating and review with your display name.",
      });
      return;
    }

    setSubmitting(true);
    setSubmitResult({ type: "idle", message: "" });

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookId: selectedBookSlug,
          rating,
          title: title.trim(),
          reviewText: reviewText.trim(),
          consent,
          websiteHp,
        }),
      });
      const json = await res.json();

      if (!res.ok) {
        setSubmitResult({
          type: "error",
          message:
            json?.message || json?.error || "Could not submit your review.",
        });
        return;
      }

      const status: "published" | "pending" =
        json?.moderationStatus === "pending" ? "pending" : "published";

      const snapshot = {
        bookId: selectedBookSlug,
        rating,
        title: title.trim(),
        reviewText: reviewText.trim(),
      };

      setSubmitResult({
        type: status,
        message:
          json?.message ||
          (status === "pending"
            ? "Your review is awaiting approval"
            : "Your review is published"),
        submittedReview: snapshot,
      });

      setRating(null);
      setTitle("");
      setReviewText("");
      setConsent(false);
      await loadReviews(selectedBookSlug);
    } catch {
      setSubmitResult({
        type: "error",
        message: "Network error submitting website review.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyExternalReview() {
    const src = submitResult.submittedReview;
    if (!src) return;
    const textToCopy = `${src.title}\n\n${src.reviewText}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedExternal(true);
      setTimeout(() => setCopiedExternal(false), 2200);
    } catch {
      setCopiedExternal(false);
    }
  }

  async function handleSaveEdit(reviewId: string) {
    setEditBusy(true);
    try {
      const res = await fetch(`/api/reviews/${encodeURIComponent(reviewId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating: editRating,
          title: editTitle.trim(),
          reviewText: editText.trim(),
        }),
      });
      if (res.ok) {
        setEditingId(null);
        await loadReviews(selectedBookSlug);
      }
    } finally {
      setEditBusy(false);
    }
  }

  async function handleDeleteReview(reviewId: string) {
    const res = await fetch(`/api/reviews/${encodeURIComponent(reviewId)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await loadReviews(selectedBookSlug);
    }
  }

  async function handleModerate(
    reviewId: string,
    action: "published" | "rejected"
  ) {
    const res = await fetch(`/api/reviews/${encodeURIComponent(reviewId)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ moderationAction: action }),
    });
    if (res.ok) {
      await loadReviews(selectedBookSlug);
    }
  }

  return (
    <section
      id="rate-review"
      className="relative border-t border-[var(--obs-border-subtle)] bg-[var(--obs-bg)] py-16 text-[var(--obs-text)] sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 top-20 h-72 -z-0 rounded-full bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(124,117,152,0.12),rgba(200,174,130,0.08)_55%,transparent_75%)] blur-2xl"
      />

      <ScrollReveal className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 space-y-10">
        {/* Section Heading + Website Rating Summary */}
        <div className="obs-glass flex flex-col justify-between gap-6 rounded-[22px] p-6 sm:p-9 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--obs-accent)]">
              Rate &amp; Review a Book
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-4xl font-medium tracking-tight text-[var(--obs-text)] sm:text-5xl">
              Reader reviews on this website
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-[1.8] text-[var(--obs-muted)]">
              Share your honest reading experience on this website under your
              public display name, then optionally copy your review to post on
              official store listings.
            </p>
          </div>

          <div className="obs-raised shrink-0 rounded-2xl px-5 py-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--obs-accent)]">
              Website Average · {selectedBook?.title}
            </p>
            {data.averageRating !== null ? (
              <div className="mt-1.5 flex items-center gap-3">
                <span className="font-[family-name:var(--font-serif)] text-3xl font-semibold text-[var(--obs-text)]">
                  {data.averageRating.toFixed(1)}
                </span>
                <div>
                  <StarDisplay rating={Math.round(data.averageRating)} />
                  <p className="text-xs text-[var(--obs-muted)]">
                    Based on {data.reviewCount} published website review
                    {data.reviewCount === 1 ? "" : "s"}
                  </p>
                </div>
              </div>
            ) : (
              <p className="mt-1.5 text-sm text-[var(--obs-muted)]">
                No published website reviews yet
              </p>
            )}
          </div>
        </div>

        {/* Review Composer & Sign-In */}
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 obs-glass rounded-[22px] p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="font-[family-name:var(--font-serif)] text-3xl font-medium text-[var(--obs-text)]">
                Write a Website Review
              </h3>
              <p className="mt-1 text-xs text-[var(--obs-muted)]">
                All star ratings (1–5) are treated equally under spam and abuse
                guidelines.
              </p>
            </div>

            {/* Step 4: Website Authentication */}
            <AuthBox
              user={sessionUser}
              emailConfigured={emailConfigured}
              ownerEmailHint={ownerEmailHint}
              mode="reader"
              onAuthChange={(u) => {
                setSessionUser(u);
                loadReviews(selectedBookSlug);
              }}
            />

            <form onSubmit={handleSubmitReview} className="space-y-5" noValidate>
              {/* Step 1: Select an existing book */}
              <div>
                <label
                  htmlFor="review-book-select"
                  className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--obs-label)] mb-2"
                >
                  1. Select Book
                </label>
                <select
                  id="review-book-select"
                  value={selectedBookSlug}
                  onChange={(e) => {
                    setSelectedBookSlug(e.target.value);
                    setSubmitResult({ type: "idle", message: "" });
                  }}
                  className="obs-input px-4 py-2.5 cursor-pointer"
                >
                  {books.map((book) => (
                    <option key={book.slug} value={book.slug}>
                      {book.title} ({book.status})
                    </option>
                  ))}
                </select>
              </div>

              {/* Step 2: 1-5 Star Rating (NO default selection) */}
              <div>
                <p
                  id="review-rating-label"
                  className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--obs-label)] mb-2"
                >
                  2. Honest Rating (1–5 Stars) *
                </p>
                <div
                  role="radiogroup"
                  aria-labelledby="review-rating-label"
                  className="flex flex-wrap items-center gap-2"
                >
                  {[1, 2, 3, 4, 5].map((value) => {
                    const checked = rating === value;
                    const filled = rating !== null && value <= rating;
                    return (
                      <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={checked}
                        aria-label={`${value} star${value === 1 ? "" : "s"}`}
                        onClick={() => setRating(value)}
                        className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition-all cursor-pointer ${
                          checked
                            ? "border-[var(--obs-accent)] bg-[var(--obs-badge-accent-bg)] text-[var(--obs-text)]"
                            : "border-[var(--obs-border)] bg-[var(--obs-pill-bg)] text-[var(--obs-muted)] hover:border-[var(--obs-accent)]/60"
                        }`}
                      >
                        <Star
                          className={`h-4 w-4 ${
                            filled
                              ? "fill-[var(--obs-accent)] text-[var(--obs-accent)]"
                              : "text-[var(--obs-muted)]"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{value}</span>
                      </button>
                    );
                  })}
                  <span className="text-xs text-[var(--obs-muted)] ml-1">
                    {rating === null
                      ? "No rating selected yet"
                      : `Selected: ${rating} of 5 stars`}
                  </span>
                </div>
              </div>

              {/* Step 3: Title & Review Text */}
              <div>
                <label
                  htmlFor="review-title-input"
                  className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--obs-label)] mb-2"
                >
                  3. Review Title *
                </label>
                <input
                  id="review-title-input"
                  type="text"
                  required
                  maxLength={120}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Summarize your thoughts in a few words"
                  className="obs-input px-4 py-2.5"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="review-text-input"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--obs-label)]"
                  >
                    Your Review *
                  </label>
                  <span className="text-[11px] text-[var(--obs-muted)]">
                    {reviewText.length} / 2000
                  </span>
                </div>
                <textarea
                  id="review-text-input"
                  rows={5}
                  required
                  maxLength={2000}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Share what stayed with you about the characters, pacing, or story..."
                  className="obs-input min-h-[132px] px-4 py-3"
                />
              </div>

              {/* Honeypot */}
              <input
                type="text"
                name="websiteHp"
                value={websiteHp}
                onChange={(e) => setWebsiteHp(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              {/* Step 5: Public Display Name notice */}
              <div className="obs-glass-pill rounded-xl px-4 py-3 text-xs text-[var(--obs-muted)]">
                Public attribution:{" "}
                {sessionUser ? (
                  <strong className="text-[var(--obs-text)]">
                    Publishing publicly as {sessionUser.displayName}
                  </strong>
                ) : (
                  <span>
                    Sign in above to confirm the public display name that will
                    accompany your review.
                  </span>
                )}
              </div>

              {/* Step 6: Required Unchecked Consent Box */}
              <label className="flex items-start gap-3 cursor-pointer text-sm text-[var(--obs-text)]">
                <input
                  id="review-consent-checkbox"
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-[var(--obs-border)] accent-[var(--obs-accent)] cursor-pointer"
                />
                <span>
                  Publish my rating and review on this website with my display
                  name.
                </span>
              </label>

              {submitResult.message && (
                <p
                  role={submitResult.type === "error" ? "alert" : "status"}
                  aria-live="polite"
                  style={
                    submitResult.type === "error"
                      ? {
                          backgroundColor: "var(--obs-error-bg)",
                          borderColor: "var(--obs-error-border)",
                          color: "var(--obs-error-text)",
                        }
                      : undefined
                  }
                  className={`rounded-xl border px-4 py-3 text-sm font-medium ${
                    submitResult.type === "published" ||
                    submitResult.type === "pending"
                      ? "border-[var(--obs-accent)]/45 bg-[var(--obs-badge-accent-bg)] text-[var(--obs-text)]"
                      : ""
                  }`}
                >
                  {submitResult.message}
                </p>
              )}

              {/* Step 7: Submit Website Review */}
              <button
                type="submit"
                disabled={submitting}
                className="obs-btn-primary px-7 py-3.5 text-xs uppercase tracking-[0.14em]"
              >
                {submitting ? "Submitting..." : "Submit Website Review"}
              </button>
            </form>

            {/* External Platform Flow — Offered after website submission */}
            {(submitResult.type === "published" ||
              submitResult.type === "pending") &&
              submitResult.submittedReview && (
                <div className="obs-raised rounded-2xl border border-[var(--obs-accent)]/35 p-5 space-y-4 obs-animate-panel">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--obs-accent)]">
                      Optional External Sharing
                    </p>
                    <h4 className="mt-1 font-[family-name:var(--font-serif)] text-2xl font-medium text-[var(--obs-text)]">
                      Also share your review on…
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--obs-muted)]">
                      To post on an external platform, copy your review below
                      and open the book listing. You will need to sign in with
                      your own account on that platform, select your star
                      rating, paste your text, and complete submission there.
                      External attribution comes from your platform account and
                      may differ from your display name on this website. Opening
                      a platform does not mark or synchronize an external review
                      automatically.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyExternalReview}
                      className="obs-btn-primary !min-h-[40px] px-4 py-2 text-xs uppercase tracking-[0.12em]"
                    >
                      {copiedExternal ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Review</span>
                        </>
                      )}
                    </button>

                    {externalDestinations.map((dest) => (
                      <a
                        key={dest.label}
                        href={dest.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="obs-btn-secondary !min-h-[40px] px-4 py-2 text-xs"
                      >
                        <span>Continue to {dest.label}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>

                  {externalDestinations.length === 0 && (
                    <p className="text-xs text-[var(--obs-muted)]">
                      No external Amazon, Flipkart, or Google Play Books listing
                      URLs are configured for {selectedBook?.title} yet.
                    </p>
                  )}
                </div>
              )}
          </div>

          {/* Right Column: Published Website Reviews + Own Reviews + Moderation */}
          <div className="lg:col-span-5 space-y-6">
            {/* Authenticated User's Pending Reviews Notice */}
            {sessionUser &&
              data.myReviews.some((r) => r.moderationStatus !== "published") && (
                <div className="obs-glass rounded-[22px] p-5 space-y-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--obs-accent)]">
                    Your Unpublished Submissions
                  </p>
                  {data.myReviews
                    .filter((r) => r.moderationStatus !== "published")
                    .map((rev) => (
                      <div
                        key={rev.id}
                        className="obs-raised rounded-xl p-4 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[var(--obs-accent)]">
                            {rev.moderationStatus === "pending"
                              ? "Your review is awaiting approval"
                              : "Rejected by content guidelines"}
                          </span>
                          <StarDisplay rating={rev.rating} />
                        </div>
                        <p className="font-medium text-sm text-[var(--obs-text)]">
                          {rev.title}
                        </p>
                        <p className="text-xs text-[var(--obs-muted)] whitespace-pre-line">
                          {rev.reviewText}
                        </p>
                        <div className="flex gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => handleDeleteReview(rev.id)}
                            className="inline-flex items-center gap-1 text-xs text-[var(--obs-muted)] hover:text-rose-400 cursor-pointer"
                          >
                            <Trash2 className="h-3 w-3" aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              )}

            {/* Owner Moderation Queue */}
            {sessionUser?.role === "owner" &&
              data.moderationQueue.length > 0 && (
                <div className="obs-glass rounded-[22px] p-5 space-y-3">
                  <div className="flex items-center gap-2 text-[var(--obs-accent)]">
                    <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em]">
                      Owner Moderation Queue ({data.moderationQueue.length})
                    </p>
                  </div>
                  {data.moderationQueue.map((rev) => (
                    <div
                      key={rev.id}
                      className="obs-raised rounded-xl p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[var(--obs-text)]">
                          {rev.displayName} ({rev.moderationStatus})
                        </span>
                        <StarDisplay rating={rev.rating} />
                      </div>
                      <p className="text-sm font-medium text-[var(--obs-text)]">
                        {rev.title}
                      </p>
                      <p className="text-xs text-[var(--obs-muted)] whitespace-pre-line">
                        {rev.reviewText}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => handleModerate(rev.id, "published")}
                          className="obs-btn-primary !min-h-[34px] px-3 py-1 text-xs"
                        >
                          Approve &amp; Publish
                        </button>
                        <button
                          type="button"
                          onClick={() => handleModerate(rev.id, "rejected")}
                          className="obs-btn-secondary !min-h-[34px] px-3 py-1 text-xs"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            {/* Published Reviews List */}
            <div className="obs-glass rounded-[22px] p-6 space-y-5">
              <div className="border-b border-[var(--obs-border-subtle)] pb-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--obs-accent)]">
                  Published on This Website
                </p>
                <h3 className="font-[family-name:var(--font-serif)] text-2xl font-medium text-[var(--obs-text)]">
                  {selectedBook?.title}
                </h3>
              </div>

              {loadingReviews ? (
                <p className="text-sm text-[var(--obs-muted)]">
                  Loading website reviews...
                </p>
              ) : data.reviews.length === 0 ? (
                <p className="text-sm text-[var(--obs-muted)] leading-relaxed">
                  No reader reviews have been published on this website for{" "}
                  {selectedBook?.title} yet. Be the first to share your thoughts.
                </p>
              ) : (
                <div className="space-y-4">
                  {data.reviews.map((rev) => {
                    const isEditing = editingId === rev.id;
                    return (
                      <article
                        key={rev.id}
                        className="obs-glass-card rounded-[18px] p-5 space-y-2.5"
                      >
                        {isEditing ? (
                          <div className="space-y-3">
                            <div className="flex flex-wrap gap-1.5">
                              {[1, 2, 3, 4, 5].map((v) => (
                                <button
                                  key={v}
                                  type="button"
                                  onClick={() => setEditRating(v)}
                                  className={`rounded-lg border px-2.5 py-1 text-xs cursor-pointer ${
                                    editRating === v
                                      ? "border-[var(--obs-accent)] bg-[var(--obs-badge-accent-bg)] text-[var(--obs-text)]"
                                      : "border-[var(--obs-border)] text-[var(--obs-muted)]"
                                  }`}
                                >
                                  {v} ★
                                </button>
                              ))}
                            </div>
                            <input
                              type="text"
                              value={editTitle}
                              onChange={(e) => setEditTitle(e.target.value)}
                              className="obs-input !min-h-[40px] px-3"
                            />
                            <textarea
                              rows={3}
                              value={editText}
                              onChange={(e) => setEditText(e.target.value)}
                              className="obs-input p-3"
                            />
                            <div className="flex gap-2">
                              <button
                                type="button"
                                disabled={editBusy}
                                onClick={() => handleSaveEdit(rev.id)}
                                className="obs-btn-primary !min-h-[36px] px-4 text-xs"
                              >
                                {editBusy ? "Saving..." : "Save Changes"}
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingId(null)}
                                className="obs-btn-secondary !min-h-[36px] px-3 text-xs"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-sm font-semibold text-[var(--obs-text)]">
                                {rev.displayName}
                              </span>
                              <StarDisplay rating={rev.rating} />
                            </div>
                            <h4 className="font-[family-name:var(--font-serif)] text-xl font-medium text-[var(--obs-text)]">
                              {rev.title}
                            </h4>
                            <p className="text-sm leading-relaxed text-[var(--obs-muted)] whitespace-pre-line">
                              {rev.reviewText}
                            </p>
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--obs-border-subtle)] text-[11px] text-[var(--obs-muted)]">
                              <span>
                                {new Date(rev.createdAt).toLocaleDateString()}
                                {rev.updatedAt !== rev.createdAt
                                  ? " · Edited"
                                  : ""}
                              </span>

                              {rev.isMine && (
                                <div className="flex items-center gap-3">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEditingId(rev.id);
                                      setEditRating(rev.rating);
                                      setEditTitle(rev.title);
                                      setEditText(rev.reviewText);
                                    }}
                                    className="inline-flex items-center gap-1 hover:text-[var(--obs-accent)] cursor-pointer"
                                  >
                                    <Pencil
                                      className="h-3 w-3"
                                      aria-hidden="true"
                                    />
                                    <span>Edit</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteReview(rev.id)}
                                    className="inline-flex items-center gap-1 hover:text-rose-400 cursor-pointer"
                                  >
                                    <Trash2
                                      className="h-3 w-3"
                                      aria-hidden="true"
                                    />
                                    <span>Delete</span>
                                  </button>
                                </div>
                              )}
                            </div>
                          </>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
