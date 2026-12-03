import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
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
    <article className="bg-[var(--surface-base)] py-14 text-[var(--text-main)] sm:py-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Link
          href="/books"
          className="btn-pop-glass px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Return to Works</span>
        </Link>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Cover & Verified Edition Specifications */}
          <div className="lg:col-span-4">
            <div className="mx-auto max-w-[290px] lg:mx-0">
              <BookCover book={book} size="lg" />

              <dl className="mt-8 space-y-3 border border-[var(--border-line)] bg-[var(--surface-card)] p-6 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.14em] text-[var(--accent-brass)]">
                    Status
                  </dt>
                  <dd className="text-right font-semibold text-[var(--text-main)]">
                    {book.status}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.14em] text-[var(--accent-brass)]">
                    Format
                  </dt>
                  <dd className="text-right text-[var(--text-main)]">
                    {book.format}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.14em] text-[var(--accent-brass)]">
                    Series
                  </dt>
                  <dd className="text-right text-[var(--text-main)]">
                    {book.series}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.14em] text-[var(--accent-brass)]">
                    Release Year
                  </dt>
                  <dd className="text-right text-[var(--text-main)]">
                    {book.releaseYear}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.14em] text-[var(--accent-brass)]">
                    Publisher
                  </dt>
                  <dd className="text-right text-[var(--text-main)]">
                    {book.publisher}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.14em] text-[var(--accent-brass)]">
                    Page Count
                  </dt>
                  <dd className="text-right text-[var(--text-main)]">
                    {book.pageCount}
                  </dd>
                </div>

                {book.identifiers.map((id) => (
                  <div
                    key={id.label}
                    className="flex justify-between gap-4 border-t border-[var(--border-line)] pt-2.5"
                  >
                    <dt className="uppercase tracking-[0.12em] text-[var(--accent-brass)]">
                      {id.label}
                    </dt>
                    <dd className="text-right font-mono text-[var(--text-main)]">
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
              <span className="rounded-full bg-[#632D3A] px-3 py-1 font-semibold text-[#F4EFE6]">
                {book.statusBadge}
              </span>
              <span className="text-[var(--accent-brass)]">·</span>
              <span className="font-medium text-[var(--accent-brass)]">
                {book.genre}
              </span>
            </div>

            <h1 className="mt-3 font-[family-name:var(--font-serif)] text-5xl font-semibold tracking-tight text-[var(--text-main)] sm:text-6xl">
              {book.title}
            </h1>

            <p className="mt-2 font-[family-name:var(--font-serif)] text-lg italic text-[var(--text-sub)]">
              By {book.authorDisplayed}
            </p>

            {book.authorNote && (
              <p className="mt-5 border-l-2 border-[var(--accent-brass-line)] pl-4 text-xs leading-relaxed text-[var(--text-sub)]">
                {book.authorNote}
              </p>
            )}

            <div className="mt-8 space-y-5 text-sm leading-[1.88] text-[var(--text-sub)] sm:text-base">
              {book.description.map((para, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? "editorial-dropcap text-[var(--text-main)]"
                      : undefined
                  }
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Retailer Editions */}
            <div className="mt-10 border border-[var(--border-line)] bg-[var(--surface-card)] p-7 sm:p-9">
              <h2 className="font-[family-name:var(--font-serif)] text-2xl font-semibold text-[var(--text-main)]">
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
                      className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] ${
                        link.primary ? "btn-pop-burgundy" : "btn-pop-glass"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-sm text-[var(--text-sub)]">
                  Currently writing / editing. Purchase links will be added once
                  the release date is announced.
                </p>
              )}

              {book.verificationNote && (
                <p className="mt-6 border-t border-[var(--border-line)] pt-4 text-xs leading-relaxed text-[var(--text-sub)]">
                  {book.verificationNote}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Further Works */}
        {otherBooks.length > 0 && (
          <div className="mt-20 border-t border-[var(--border-line)] pt-12">
            <h2 className="font-[family-name:var(--font-serif)] text-3xl font-semibold text-[var(--text-main)]">
              Further Works by {authorProfile.name}
            </h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {otherBooks.map((item) => (
                <Link
                  key={item.slug}
                  href={`/books/${item.slug}`}
                  className="group flex items-center gap-6 border border-[var(--border-line)] bg-[var(--surface-card)] p-5 transition-colors hover:border-[var(--accent-primary)]"
                >
                  <div className="w-20 shrink-0">
                    <BookCover book={item} size="sm" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
                      {item.status}
                    </p>
                    <h3 className="mt-1 font-[family-name:var(--font-serif)] text-2xl font-semibold text-[var(--text-main)] group-hover:text-[var(--accent-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--text-sub)]">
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
