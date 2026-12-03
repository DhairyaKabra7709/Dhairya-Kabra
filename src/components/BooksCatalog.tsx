"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { books as allBooks } from "@/data/author";
import { BookCover } from "./BookCover";
import { ScrollReveal } from "./ScrollReveal";

type FilterTab = "All" | "Available" | "Coming Soon" | "Destiny Universe";

const tabs: { key: FilterTab; label: string }[] = [
  { key: "All", label: "All Works" },
  { key: "Available", label: "Published" },
  { key: "Coming Soon", label: "Coming Soon" },
  { key: "Destiny Universe", label: "Destiny Universe" },
];

export function BooksCatalog({
  initialFilter = "All",
  showBannerImage = true,
}: {
  initialFilter?: FilterTab;
  showBannerImage?: boolean;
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
      className="border-b border-[var(--border-line)] bg-[var(--surface-card)] text-[var(--text-main)]"
    >
      {/* Image 3: Books — A Literary Collection Header Banner */}
      <div className="relative overflow-hidden border-b border-[var(--border-line)]">
        {showBannerImage && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
          >
            <img
              src="/images/backgrounds/03-literary-collection.jpg"
              alt=""
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, var(--scrim-photo-strong) 0%, var(--scrim-photo) 55%, transparent 100%)",
              }}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-12"
              style={{
                background:
                  "linear-gradient(to top, var(--surface-card), transparent)",
              }}
            />
          </div>
        )}

        <div className="relative z-10 mx-auto max-w-6xl px-6 py-12 sm:py-16 lg:px-8">
          <div className="liquid-glass-panel flex flex-col justify-between gap-6 rounded-2xl p-6 sm:p-8 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-brass)]">
                I · Catalogue of Works
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight text-[var(--text-main)] sm:text-5xl">
                Published &amp; Forthcoming Titles
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-2.5"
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
                    className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] ${
                      selected ? "btn-pop-burgundy" : "btn-pop-glass"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Rows */}
      <ScrollReveal className="mx-auto max-w-6xl px-6 py-8 lg:px-8">
        <div className="divide-y divide-[var(--border-line)]">
          {visibleBooks.map((book) => {
            const isComingSoon =
              book.status === "Coming Soon / Work in Progress";

            return (
              <article
                key={book.slug}
                className="grid items-start gap-8 py-12 lg:grid-cols-12 lg:gap-12"
              >
                <div className="mx-auto w-48 lg:col-span-3 lg:mx-0 lg:w-full lg:max-w-[220px]">
                  <Link
                    href={`/books/${book.slug}`}
                    aria-label={`View ${book.title}`}
                  >
                    <BookCover book={book} size="md" />
                  </Link>
                </div>

                <div className="lg:col-span-9">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.18em]">
                    <span
                      className={`rounded-full px-3 py-1 font-semibold ${
                        isComingSoon
                          ? "bg-[#632D3A] text-[#F4EFE6]"
                          : "border border-[var(--border-line)] bg-[var(--surface-base)] text-[var(--text-main)]"
                      }`}
                    >
                      {book.status}
                    </span>
                    <span className="text-[var(--accent-brass)]">·</span>
                    <span className="font-medium text-[var(--accent-brass)]">
                      {book.genre}
                    </span>
                    {book.series &&
                      book.series !== "Standalone" &&
                      book.series !== "To be confirmed" && (
                        <>
                          <span className="text-[var(--accent-brass)]">·</span>
                          <span className="text-[var(--text-sub)]">
                            {book.series}
                          </span>
                        </>
                      )}
                  </div>

                  <h3 className="mt-3 font-[family-name:var(--font-serif)] text-4xl font-semibold text-[var(--text-main)] sm:text-[2.6rem]">
                    <Link
                      href={`/books/${book.slug}`}
                      className="hover:text-[var(--accent-primary)]"
                    >
                      {book.title}
                    </Link>
                  </h3>

                  <p className="mt-1 text-xs text-[var(--text-sub)]">
                    By {book.authorDisplayed} · {book.format}
                  </p>

                  {book.authorNote && (
                    <p className="mt-3 border-l-2 border-[var(--accent-brass-line)] pl-3.5 text-xs leading-relaxed text-[var(--text-sub)]">
                      {book.authorNote}
                    </p>
                  )}

                  <div className="mt-5 max-w-2xl space-y-3 text-sm leading-[1.8] text-[var(--text-sub)] sm:text-base">
                    <p>{book.description[0]}</p>
                    {book.description[1] && <p>{book.description[1]}</p>}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[var(--border-line)] pt-5">
                    {book.purchaseLinks.length > 0 ? (
                      <div className="flex flex-wrap items-center gap-2.5">
                        {book.purchaseLinks.map((link) => (
                          <a
                            key={link.label}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            className={`px-4 py-2 text-xs font-semibold tracking-wide ${
                              link.primary
                                ? "btn-pop-espresso"
                                : "btn-pop-glass"
                            }`}
                          >
                            <span>{link.label}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ))}
                      </div>
                    ) : (
                      <span className="rounded-full border border-[var(--accent-primary)]/40 bg-[#632D3A]/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                        Currently Writing / Editing · Coming Soon
                      </span>
                    )}

                    <Link
                      href={`/books/${book.slug}`}
                      className="btn-pop-burgundy px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em]"
                    >
                      <span>Edition Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}
