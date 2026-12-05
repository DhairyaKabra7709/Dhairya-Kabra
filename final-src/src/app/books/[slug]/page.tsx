import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { authorProfile, books } from "@/data/author";
import { BookCover } from "@/components/BookCover";
import { BookReviewsSection } from "@/components/BookReviewsSection";

export function generateStaticParams() {
  return books.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = books.find((b) => b.slug === slug);
  if (!book) return { title: `Book Not Found — ${authorProfile.name}` };
  return {
    title: `${book.title} — ${authorProfile.name}`,
    description: book.description[0],
  };
}

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = books.find((b) => b.slug === slug);
  if (!book) notFound();

  const otherBooks = books.filter((b) => b.slug !== book.slug);
  const isComingSoon = book.status === "Coming Soon / Work in Progress";

  return (
    <article className="relative bg-[var(--obs-bg)] py-14 text-[var(--obs-text)] sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/3 top-28 h-80 w-96 -z-0 rounded-full bg-[radial-gradient(circle,rgba(124,117,152,0.14),rgba(200,174,130,0.08)_55%,transparent_75%)] blur-2xl"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Link
          href="/books"
          className="obs-btn-secondary !min-h-[40px] px-4 py-2 text-xs uppercase tracking-[0.14em]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Return to Works</span>
        </Link>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Cover & Verified Edition Specifications */}
          <div className="lg:col-span-4">
            <div className="mx-auto max-w-[290px] lg:mx-0">
              <BookCover book={book} size="lg" />

              <dl className="obs-glass mt-8 space-y-3 rounded-[20px] p-6 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.14em] text-[var(--obs-accent)]">
                    Status
                  </dt>
                  <dd className="text-right font-semibold text-[var(--obs-text)]">
                    {book.status}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.14em] text-[var(--obs-accent)]">
                    Format
                  </dt>
                  <dd className="text-right text-[var(--obs-muted)]">
                    {book.format}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.14em] text-[var(--obs-accent)]">
                    Series
                  </dt>
                  <dd className="text-right text-[var(--obs-muted)]">
                    {book.series}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.14em] text-[var(--obs-accent)]">
                    Release Year
                  </dt>
                  <dd className="text-right text-[var(--obs-muted)]">
                    {book.releaseYear}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.14em] text-[var(--obs-accent)]">
                    Publisher
                  </dt>
                  <dd className="text-right text-[var(--obs-muted)]">
                    {book.publisher}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.14em] text-[var(--obs-accent)]">
                    Page Count
                  </dt>
                  <dd className="text-right text-[var(--obs-muted)]">
                    {book.pageCount}
                  </dd>
                </div>

                {book.identifiers.map((id) => (
                  <div
                    key={id.label}
                    className="flex justify-between gap-4 border-t border-[var(--obs-border-subtle)] pt-2.5"
                  >
                    <dt className="uppercase tracking-[0.12em] text-[var(--obs-accent)]">
                      {id.label}
                    </dt>
                    <dd className="text-right font-mono text-[var(--obs-text)]">
                      {id.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Synopsis & Editions */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.18em]">
              <span className="obs-glass-pill rounded-full border-[var(--obs-accent)]/45 px-3 py-1 font-semibold text-[var(--obs-accent)]">
                {book.statusBadge}
              </span>
              <span className="text-[var(--obs-accent)]">·</span>
              <span className="font-medium text-[var(--obs-accent)]">
                {book.genre}
              </span>
            </div>

            <h1 className="mt-3 font-[family-name:var(--font-serif)] text-5xl font-medium tracking-tight text-[var(--obs-text)] sm:text-6xl">
              {book.title}
            </h1>

            <p className="mt-2 font-[family-name:var(--font-serif)] text-lg italic text-[var(--obs-muted)]">
              By {book.authorDisplayed}
            </p>

            {book.authorNote && (
              <p className="mt-5 border-l-2 border-[var(--obs-accent)]/55 pl-4 text-xs leading-relaxed text-[var(--obs-muted)]">
                {book.authorNote}
              </p>
            )}

            <div className="mt-8 space-y-5 text-sm leading-[1.88] text-[var(--obs-muted)] sm:text-base">
              {book.description.map((para, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? "editorial-dropcap text-[var(--obs-text)]"
                      : undefined
                  }
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Retailer Editions */}
            <div className="obs-glass mt-10 rounded-[22px] p-7 sm:p-9">
              <h2 className="font-[family-name:var(--font-serif)] text-2xl font-medium text-[var(--obs-text)]">
                {isComingSoon ? "Publication Status" : `Acquire ${book.title}`}
              </h2>

              {book.purchaseLinks.length > 0 ? (
                <div className="mt-5 flex flex-wrap gap-3">
                  {book.purchaseLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`!min-h-[42px] px-5 py-2.5 text-xs uppercase tracking-[0.12em] ${
                        link.primary ? "obs-btn-primary" : "obs-btn-secondary"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-sm text-[var(--obs-muted)]">
                  Currently writing / editing. Purchase links will be added once
                  the release date is announced.
                </p>
              )}

              {book.verificationNote && (
                <p className="mt-6 border-t border-[var(--obs-border-subtle)] pt-4 text-xs leading-relaxed text-[var(--obs-muted)]">
                  {book.verificationNote}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Website Reader Reviews & External Sharing */}
        <div className="mt-16">
          <BookReviewsSection defaultBookSlug={book.slug} />
        </div>

        {/* Further Works */}
        {otherBooks.length > 0 && (
          <div className="mt-20 border-t border-[var(--obs-border-subtle)] pt-12">
            <h2 className="font-[family-name:var(--font-serif)] text-3xl font-medium text-[var(--obs-text)]">
              Further Works by {authorProfile.name}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {otherBooks.map((item) => (
                <Link
                  key={item.slug}
                  href={`/books/${item.slug}`}
                  className="group obs-glass-card flex items-center gap-6 rounded-[20px] p-5"
                >
                  <div className="w-20 shrink-0">
                    <BookCover book={item} size="sm" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--obs-accent)]">
                      {item.status}
                    </p>
                    <h3 className="mt-1 font-[family-name:var(--font-serif)] text-2xl font-medium text-[var(--obs-text)] group-hover:text-[var(--obs-accent)] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--obs-muted)]">
                      {item.genre}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
