"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Clock } from "lucide-react";
import { books as allBooks } from "@/data/author";
import { BookCover } from "./BookCover";

type FilterTab = "All" | "Available" | "Coming Soon" | "Destiny Universe";

const tabs: { key: FilterTab; label: string }[] = [
  { key: "All", label: "All Works" },
  { key: "Available", label: "Published & Listed" },
  { key: "Coming Soon", label: "Coming Soon" },
  { key: "Destiny Universe", label: "Destiny Universe" },
];

export function BooksCatalog({
  initialFilter = "All",
}: {
  initialFilter?: FilterTab;
}) {
  const [activeTab, setActiveTab] = useState<FilterTab>(initialFilter);

  const visibleBooks = useMemo(() => {
    return allBooks.filter((book) => {
      if (activeTab === "All") return true;
      if (activeTab === "Available") {
        return (
          book.status === "Published" ||
          book.status === "Retail listings supplied"
        );
      }
      if (activeTab === "Coming Soon") {
        return book.status === "Coming Soon / Work in Progress";
      }
      return book.series === "Destiny Universe";
    });
  }, [activeTab]);

  return (
    <section
      id="books"
      className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)] py-16 text-[var(--text-primary)] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Header & Tabs */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-color)] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--highlight)]">
              Books &amp; Works
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Featured Books
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Published titles, retail editions, and upcoming stories crafted
              by Dhairya Kabra.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter books"
          >
            {tabs.map((tab) => {
              const selected = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.key)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                    selected
                      ? "bg-[var(--accent-secondary)] text-[var(--on-secondary)]"
                      : "border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Books Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {visibleBooks.map((book) => {
            const isComingSoon =
              book.status === "Coming Soon / Work in Progress";
            return (
              <article
                key={book.slug}
                className="editorial-card flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  {/* Cover Display */}
                  <div className="mx-auto w-48 sm:w-52">
                    <Link
                      href={`/books/${book.slug}`}
                      aria-label={`View ${book.title}`}
                    >
                      <BookCover book={book} size="md" />
                    </Link>
                  </div>

                  {/* Status Badge */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                        isComingSoon
                          ? "bg-[var(--accent-primary)] text-[var(--on-accent)]"
                          : book.status === "Published"
                            ? "bg-[var(--accent-secondary)] text-[var(--on-secondary)]"
                            : "border border-[var(--highlight)] text-[var(--highlight)]"
                      }`}
                    >
                      {isComingSoon && <Clock className="h-3 w-3" />}
                      {book.status}
                    </span>

                    <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                      {book.format}
                    </span>
                  </div>

                  {/* Title & Metadata */}
                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--text-primary)]">
                    <Link
                      href={`/books/${book.slug}`}
                      className="hover:text-[var(--accent-primary)]"
                    >
                      {book.title}
                    </Link>
                  </h3>

                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent-primary)]">
                    {book.genre}
                    {book.series &&
                    book.series !== "Standalone" &&
                    book.series !== "To be confirmed"
                      ? ` · ${book.series}`
                      : ""}
                  </p>

                  {book.authorNote && (
                    <p className="mt-2.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-2 text-[11px] leading-snug text-[var(--text-secondary)]">
                      {book.authorNote}
                    </p>
                  )}

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {book.description[0]}
                  </p>
                </div>

                {/* Retailer Links & Detail Page */}
                <div className="mt-6 border-t border-[var(--border-color)] pt-5">
                  {book.purchaseLinks.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {book.purchaseLinks.slice(0, 3).map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)] px-3 py-1.5 text-[11px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--on-accent)]"
                        >
                          <span>{link.label}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                      Purchase links: Coming soon
                    </p>
                  )}

                  <Link
                    href={`/books/${book.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)] underline decoration-[var(--highlight)] underline-offset-4 hover:text-[var(--accent-primary)]"
                  >
                    <span>
                      {isComingSoon
                        ? "Preview Premise & Details"
                        : "All Retailers & Details"}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
