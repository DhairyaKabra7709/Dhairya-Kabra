"use client";

import { useCallback, useEffect, useState } from "react";
import { Star } from "lucide-react";
import { books } from "@/data/author";
import type { PublicSessionUser } from "@/lib/auth";
import type { PublicBookReview } from "@/lib/reviews";
import { AuthBox } from "./AuthBox";

type OwnerReview = PublicBookReview & { moderationReason?: string };
interface ReviewsPayload { reviews: PublicBookReview[]; ownerReviews: OwnerReview[] }

function Stars({ rating }: { rating: number }) {
  return <span className="inline-flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((value) => <Star key={value} aria-hidden="true" className={`h-4 w-4 ${value <= rating ? "fill-[var(--obs-accent)] text-[var(--obs-accent)]" : "text-[var(--obs-muted)]"}`} />)}
  </span>;
}

export function BookReviewsSection({ defaultBookSlug }: { defaultBookSlug?: string }) {
  const [bookId, setBookId] = useState(defaultBookSlug || books[0]?.slug || "my-idiot");
  const [displayName, setDisplayName] = useState("");
  const [rating, setRating] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [consent, setConsent] = useState(false);
  const [websiteHp, setWebsiteHp] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ text: string; error: boolean } | null>(null);
  const [user, setUser] = useState<PublicSessionUser | null>(null);
  const [ownerEmail, setOwnerEmail] = useState("");
  const [showOwnerLogin, setShowOwnerLogin] = useState(false);
  const [ownerFilter, setOwnerFilter] = useState("all");
  const [data, setData] = useState<ReviewsPayload>({ reviews: [], ownerReviews: [] });
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [ownerNotice, setOwnerNotice] = useState("");
  const [moderating, setModerating] = useState<string | null>(null);

  const loadReviews = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/reviews?bookId=${encodeURIComponent(bookId)}`, { cache: "no-store" });
      if (!response.ok) throw new Error("Reviews are temporarily unavailable. Please try again.");
      setData(await response.json());
      setLoadError("");
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Unable to load reviews.");
    } finally { setLoading(false); }
  }, [bookId]);

  const loadSession = useCallback(async () => {
    try {
      const response = await fetch("/api/auth/session", { cache: "no-store" });
      if (!response.ok) return;
      const session = await response.json();
      setUser(session.user ?? null);
      setOwnerEmail(session.ownerEmail ?? "");
    } catch { /* Public reviews do not require a session. */ }
  }, []);

  useEffect(() => { loadSession(); loadReviews(); }, [loadSession, loadReviews]);
  useEffect(() => {
    const changed = () => { loadSession(); loadReviews(); };
    window.addEventListener("dk-auth-changed", changed);
    return () => window.removeEventListener("dk-auth-changed", changed);
  }, [loadSession, loadReviews]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!rating) { setNotice({ text: "Please choose a rating from 1 to 5 stars.", error: true }); return; }
    setBusy(true); setNotice(null);
    try {
      const response = await fetch("/api/reviews", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookId, displayName, rating, title, reviewText, consent, websiteHp }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to submit review.");
      setNotice({ text: result.message, error: false });
      setRating(null); setTitle(""); setReviewText(""); setConsent(false);
      await loadReviews();
    } catch (error) {
      setNotice({ text: error instanceof Error ? error.message : "Unable to submit review.", error: true });
    } finally { setBusy(false); }
  }

  async function moderate(id: string, action: "published" | "rejected") {
    setModerating(id); setOwnerNotice("");
    try {
      const response = await fetch(`/api/reviews/${encodeURIComponent(id)}`, {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ moderationAction: action }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to update review.");
      setOwnerNotice(result.message);
      await loadReviews();
    } catch (error) { setOwnerNotice(error instanceof Error ? error.message : "Unable to update review."); }
    finally { setModerating(null); }
  }

  async function removeReview(review: OwnerReview) {
    if (!window.confirm(`Delete the review "${review.title}" by ${review.displayName}? This cannot be undone.`)) return;
    setModerating(review.id); setOwnerNotice("");
    try {
      const response = await fetch(`/api/reviews/${encodeURIComponent(review.id)}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to delete review.");
      setOwnerNotice("Review deleted.");
      await loadReviews();
    } catch (error) { setOwnerNotice(error instanceof Error ? error.message : "Unable to delete review."); }
    finally { setModerating(null); }
  }

  function reviewCard(review: PublicBookReview) {
    return <article key={review.id} className="obs-glass-card rounded-2xl p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2"><span className="font-semibold">{review.displayName}</span><Stars rating={review.rating} /></div>
      <h4 className="font-[family-name:var(--font-serif)] text-xl">{review.title}</h4>
      <p className="whitespace-pre-line break-words text-sm leading-relaxed text-[var(--obs-muted)]">{review.reviewText}</p>
      <p className="text-xs text-[var(--obs-muted)]">{new Date(review.createdAt).toLocaleDateString()}</p>
    </article>;
  }

  return <section id="rate-review" className="border-t border-[var(--obs-border-subtle)] bg-[var(--obs-bg)] py-16 text-[var(--obs-text)]">
    <div className="mx-auto max-w-6xl px-5 space-y-8">
      <header className="obs-glass rounded-[22px] p-6 sm:p-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--obs-accent)]">Reader feedback</p>
        <h2 className="mt-2 font-[family-name:var(--font-serif)] text-4xl">Share your reading experience</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--obs-muted)]">All ratings from 1 to 5 stars are welcome. The site owner can read every submission. The public showcase contains selected positive reviews rated 3 stars and above; lower ratings remain private to the owner. Reviews are submitted without email verification.</p>
      </header>
      <div className="grid items-start gap-8 lg:grid-cols-2">
        <form onSubmit={submit} className="obs-glass rounded-[22px] p-6 sm:p-8 space-y-5">
          <h3 className="font-[family-name:var(--font-serif)] text-3xl">Write a review</h3>
          <div><label htmlFor="review-display-name" className="mb-2 block text-sm">Display name</label><input id="review-display-name" className="obs-input px-4 py-3" required minLength={2} maxLength={60} value={displayName} onChange={(e) => setDisplayName(e.target.value)} autoComplete="nickname" /></div>
          <div><label htmlFor="review-book-select" className="mb-2 block text-sm">Book</label><select id="review-book-select" className="obs-input px-4 py-3" value={bookId} onChange={(e) => setBookId(e.target.value)}>{books.map((book) => <option key={book.slug} value={book.slug}>{book.title}</option>)}</select></div>
          <fieldset><legend className="mb-2 text-sm">Rating (1–5 stars)</legend><div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Rating (1–5 stars)">{[1,2,3,4,5].map((value) => <button key={value} type="button" role="radio" aria-checked={rating === value} aria-label={`${value} star${value === 1 ? "" : "s"}`} onClick={() => setRating(value)} className={`inline-flex items-center gap-1 rounded-xl border px-3 py-2 ${rating === value ? "border-[var(--obs-accent)] bg-[var(--obs-badge-accent-bg)]" : "border-[var(--obs-border)]"}`}><Star aria-hidden="true" className={`h-4 w-4 ${rating !== null && value <= rating ? "fill-[var(--obs-accent)] text-[var(--obs-accent)]" : ""}`} />{value}</button>)}</div></fieldset>
          <div><label htmlFor="review-title-input" className="mb-2 block text-sm">Review title</label><input id="review-title-input" required minLength={3} maxLength={120} value={title} onChange={(e) => setTitle(e.target.value)} className="obs-input px-4 py-3" /></div>
          <div><label htmlFor="review-text-input" className="mb-2 block text-sm">Your review</label><textarea id="review-text-input" required minLength={15} maxLength={2000} rows={5} value={reviewText} onChange={(e) => setReviewText(e.target.value)} className="obs-input px-4 py-3" /></div>
          <input type="text" name="websiteHp" aria-hidden="true" tabIndex={-1} autoComplete="off" className="hidden" value={websiteHp} onChange={(e) => setWebsiteHp(e.target.value)} />
          <label className="flex items-start gap-3 text-sm"><input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 accent-[var(--obs-accent)]" /><span>I agree to share my feedback with the owner and allow eligible reviews to appear publicly with my display name.</span></label>
          {notice && <p role={notice.error ? "alert" : "status"} className="rounded-xl border border-[var(--obs-border)] p-3 text-sm">{notice.text}</p>}
          <button className="obs-btn-primary px-6 py-3" disabled={busy} type="submit">{busy ? "Submitting..." : "Submit review"}</button>
        </form>
        <div className="obs-glass rounded-[22px] p-6 sm:p-8 space-y-4">
          <h3 className="font-[family-name:var(--font-serif)] text-3xl">Reader reviews</h3>
          <p className="text-sm text-[var(--obs-muted)]">Showing ratings of 3 stars and above · {books.find((book) => book.slug === bookId)?.title}</p>
          {loadError ? <p role="alert">{loadError}</p> : loading ? <p>Loading reviews...</p> : data.reviews.length ? data.reviews.map(reviewCard) : <p className="text-sm text-[var(--obs-muted)]">No featured reviews for this book yet.</p>}
        </div>
      </div>
      <div className="obs-glass rounded-[22px] p-6 space-y-5">
        <button type="button" className="obs-btn-secondary px-4 py-2" onClick={() => setShowOwnerLogin(!showOwnerLogin)}>{showOwnerLogin ? "Close owner sign-in" : "Owner sign-in"}</button>
        {showOwnerLogin && <AuthBox user={user} emailConfigured={false} ownerEmailHint={ownerEmail} mode="owner" onAuthChange={(nextUser) => { setUser(nextUser); loadReviews(); }} />}
        {user?.role === "owner" && <div className="space-y-5">
          <h3 className="font-[family-name:var(--font-serif)] text-3xl">Owner inbox — all reviews ({data.ownerReviews.length})</h3>
          <p className="text-sm text-[var(--obs-muted)]">Private to your owner account. Includes 1–5 star ratings, spam, and held reviews across every book.</p>
          <label className="block text-sm">Filter owner inbox<select aria-label="Filter owner inbox" className="obs-input mt-2 px-4 py-2" value={ownerFilter} onChange={(e) => setOwnerFilter(e.target.value)}><option value="all">All books</option>{books.map((book) => <option key={book.slug} value={book.slug}>{book.title}</option>)}</select></label>
          {ownerNotice && <p role="status">{ownerNotice}</p>}
          {data.ownerReviews.filter((review) => ownerFilter === "all" || review.bookId === ownerFilter).map((review) => <div key={review.id} className="space-y-3 rounded-2xl border border-[var(--obs-border)] p-4">
            <p className="text-xs text-[var(--obs-accent)]">{books.find((book) => book.slug === review.bookId)?.title} · {review.rating >= 3 && review.moderationStatus === "published" ? "Public showcase" : "Owner only"} · {review.moderationStatus}</p>
            {reviewCard(review)}
            {review.moderationReason && <p className="text-xs">{review.moderationReason}</p>}
            <div className="flex flex-wrap gap-2"><button type="button" disabled={moderating === review.id} className="obs-btn-secondary px-3 py-2 text-xs" onClick={() => moderate(review.id, "published")}>{review.rating >= 3 ? "Show in public showcase" : "Mark reviewed (stays private)"}</button><button type="button" disabled={moderating === review.id} className="obs-btn-secondary px-3 py-2 text-xs" onClick={() => moderate(review.id, "rejected")}>Keep private</button><button type="button" disabled={moderating === review.id} className="obs-btn-secondary px-3 py-2 text-xs text-red-400" onClick={() => removeReview(review)}>Delete review</button></div>
          </div>)}
          {!data.ownerReviews.length && <p>No reviews have been received yet.</p>}
        </div>}
      </div>
    </div>
  </section>;
}
