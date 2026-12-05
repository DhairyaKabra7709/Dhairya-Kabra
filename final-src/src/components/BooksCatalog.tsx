"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { books as allBooks } from "@/data/author";
import { BookCover } from "./BookCover";
import { ScrollReveal } from "./ScrollReveal";
import { ScrollParallax } from "./ScrollParallax";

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
      className="relative border-b border-[var(--obs-border-subtle)] bg-[var(--obs-bg)] text-[var(--obs-text)]"
    >
      {/* Header Banner */}
      <div className="relative overflow-hidden border-b border-[var(--obs-border-subtle)]">
        {showBannerImage && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
          >
            <ScrollParallax speed={24} scale={1.06} className="h-full w-full">
              <img
                src="/images/backgrounds/03-literary-collection.jpg"
                alt=""
                loading="lazy"
                style={{ opacity: "var(--obs-photo-opacity)" }}
                className="h-full w-full object-cover object-center"
              />
            </ScrollParallax>
            <div
              className="absolute inset-0"
              style={{ background: "var(--obs-scrim-side)" }}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-16"
              style={{ background: "var(--obs-scrim-fade)" }}
            />
          </div>
        )}

        <ScrollReveal variant="blur-up" className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 py-12 sm:py-16 lg:px-8">
          <div className="obs-glass flex flex-col justify-between gap-6 rounded-[22px] p-6 sm:p-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--obs-accent)]">
                I · Catalogue of Works
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-serif)] text-4xl font-medium tracking-tight text-[var(--obs-text)] sm:text-5xl">
                Published &amp; Forthcoming Titles
              </h2>
            </div>

            <div
              className="flex flex-wrap lg:flex-nowrap shrink-0 gap-2"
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
                    className={`whitespace-nowrap !min-h-[40px] px-3.5 py-2 text-xs uppercase tracking-[0.11em] ${
                      selected ? "obs-btn-primary" : "obs-btn-secondary"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Crystal Glass Book Cards */}
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 py-10 sm:py-14 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-16 bottom-16 -z-10 rounded-full bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgba(124,117,152,0.12),rgba(200,174,130,0.08)_55%,transparent_75%)] blur-2xl"
        />

        <div className="space-y-6">
          {visibleBooks.map((book, idx) => {
            const isComingSoon =
              book.status === "Coming Soon / Work in Progress";

            return (
              <ScrollReveal
                key={book.slug}
                variant="fade-up"
                delay={Math.min(idx * 90, 270)}
              >
                <article
                  className="obs-glass-card grid items-start gap-8 rounded-[20px] p-6 sm:p-8 lg:grid-cols-12 lg:gap-10"
                >
                <div className="mx-auto w-48 lg:col-span-3 lg:mx-0 lg:w-full lg:max-w-[220px]">
                  <Link
                    href={`/books/${book.slug}`}
                    aria-label={`View ${book.title}`}
                    className="block"
                  >
                    <BookCover book={book} size="md" />
                  </Link>
                </div>

                <div className="lg:col-span-9">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.18em]">
                    <span
                      className={`rounded-full px-3 py-1 font-semibold border ${
                        isComingSoon
                          ? "border-[var(--obs-accent)]/45 bg-[var(--obs-badge-accent-bg)] text-[var(--obs-accent)]"
                          : "obs-glass-pill text-[var(--obs-text)]"
                      }`}
                    >
                      {book.status}
                    </span>
                    <span className="text-[var(--obs-accent)]">·</span>
                    <span className="font-medium text-[var(--obs-accent)]">
                      {book.genre}
                    </span>
                    {book.series &&
                      book.series !== "Standalone" &&
                      book.series !== "To be confirmed" && (
                        <>
                          <span className="text-[var(--obs-accent)]">·</span>
                          <span className="text-[var(--obs-muted)]">
                            {book.series}
                          </span>
                        </>
                      )}
                  </div>

                  <h3 className="mt-3 font-[family-name:var(--font-serif)] text-4xl font-medium text-[var(--obs-text)] sm:text-[2.6rem]">
                    <Link
                      href={`/books/${book.slug}`}
                      className="hover:text-[var(--obs-accent)] transition-colors"
                    >
                      {book.title}
                    </Link>
                  </h3>

                  <p className="mt-1 text-xs text-[var(--obs-muted)]">
                    By {book.authorDisplayed} · {book.format}
                  </p>

                  {book.authorNote && (
                    <p className="mt-3 border-l-2 border-[var(--obs-accent)]/50 pl-3.5 text-xs leading-relaxed text-[var(--obs-muted)]">
                      {book.authorNote}
                    </p>
                  )}

                  <div className="mt-5 max-w-2xl space-y-3 text-sm leading-[1.8] text-[var(--obs-muted)] sm:text-base">
                    <p>{book.description[0]}</p>
                    {book.description[1] && <p>{book.description[1]}</p>}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-[var(--obs-border-subtle)] pt-5">
                    {book.purchaseLinks.length > 0 ? (
                      <div className="flex flex-wrap items-center gap-2.5">
                        {book.purchaseLinks.map((link) => (
                          <a
                            key={link.label}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            className={`!min-h-[40px] px-4 py-2 text-xs tracking-wide ${
                              link.primary
                                ? "obs-btn-primary"
                                : "obs-btn-secondary"
                            }`}
                          >
                            <span>{link.label}</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    ) : (
                      <span className="obs-glass-pill rounded-full border-[var(--obs-accent)]/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--obs-accent)]">
                        Currently Writing / Editing · Coming Soon
                      </span>
                    )}

                    <Link
                      href={`/books/${book.slug}`}
                      className="obs-btn-secondary !min-h-[40px] px-5 py-2 text-xs uppercase tracking-[0.12em]"
                    >
                      <span>Edition Details</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
