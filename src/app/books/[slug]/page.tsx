import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Clock, Info } from "lucide-react";
import { authorProfile, books } from "@/data/author";
import { BookCover } from "@/components/BookCover";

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
    <article className="bg-[var(--bg-main)] py-12 text-[var(--text-primary)] sm:py-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Link
          href="/books"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to All Books</span>
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Cover & Verified Identifiers */}
          <div className="lg:col-span-4">
            <div className="mx-auto max-w-[300px] lg:mx-0">
              <BookCover book={book} size="lg" />

              <dl className="editorial-card mt-6 space-y-2.5 rounded-xl p-5 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    Status
                  </dt>
                  <dd className="text-right font-semibold text-[var(--text-primary)]">
                    {book.status}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    Format
                  </dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">
                    {book.format}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    Series
                  </dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">
                    {book.series}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    Release Year
                  </dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">
                    {book.releaseYear}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    Publisher
                  </dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">
                    {book.publisher}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    Page Count
                  </dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">
                    {book.pageCount}
                  </dd>
                </div>

                {book.identifiers.map((id) => (
                  <div
                    key={id.label}
                    className="flex justify-between gap-4 border-t border-[var(--border-color)] pt-2"
                  >
                    <dt className="uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                      {id.label}
                    </dt>
                    <dd className="text-right font-mono text-[var(--text-primary)]">
                      {id.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Synopsis & Retailers */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] ${
                  isComingSoon
                    ? "bg-[var(--accent-primary)] text-[var(--on-accent)]"
                    : book.status === "Published"
                      ? "bg-[var(--accent-secondary)] text-[var(--on-secondary)]"
                      : "border border-[var(--highlight)] text-[var(--highlight)]"
                }`}
              >
                {isComingSoon && <Clock className="h-3.5 w-3.5" />}
                {book.statusBadge}
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                {book.genre}
              </span>
            </div>

            <h1 className="mt-4 font-[family-name:var(--font-display)] text-5xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-6xl">
              {book.title}
            </h1>

            <p className="mt-2 font-[family-name:var(--font-serif)] text-lg italic text-[var(--text-secondary)]">
              By {book.authorDisplayed}
            </p>

            {book.authorNote && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--highlight)]" />
                <span>{book.authorNote}</span>
              </div>
            )}

            <div className="mt-7 space-y-4 font-[family-name:var(--font-serif)] text-base leading-[1.82] text-[var(--text-primary)]">
              {book.description.map((para, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? "editorial-dropcap" : undefined}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Buy Links */}
            <div className="editorial-card mt-9 rounded-2xl p-6 sm:p-8">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--text-primary)]">
                {isComingSoon ? "Availability" : `Buy ${book.title}`}
              </h2>

              {book.purchaseLinks.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-3">
                  {book.purchaseLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                        link.primary
                          ? "bg-[var(--accent-primary)] text-[var(--on-accent)] hover:bg-[var(--accent-primary-hover)]"
                          : "border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  Currently writing / editing. Purchase links will be added once
                  the release date is announced.
                </p>
              )}

              {book.verificationNote && (
                <p className="mt-5 border-t border-[var(--border-color)] pt-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {book.verificationNote}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Other Books */}
        {otherBooks.length > 0 && (
          <div className="mt-16 border-t border-[var(--border-color)] pt-12">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--text-primary)]">
              More Books by {authorProfile.name}
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {otherBooks.map((item) => (
                <Link
                  key={item.slug}
                  href={`/books/${item.slug}`}
                  className="editorial-card group flex items-center gap-5 rounded-xl p-5"
                >
                  <div className="w-20 shrink-0">
                    <BookCover book={item} size="sm" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--highlight)]">
                      {item.status}
                    </p>
                    <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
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
