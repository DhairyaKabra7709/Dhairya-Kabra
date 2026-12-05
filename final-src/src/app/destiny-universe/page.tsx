import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { authorProfile, books, destinyUniverse } from "@/data/author";
import { BookCover } from "@/components/BookCover";
import { DestinyUniverseTimeline } from "@/components/DestinyUniverseTimeline";

export const metadata: Metadata = {
  title: `The Destiny Universe — ${authorProfile.name}`,
  description:
    "The Destiny Universe is an interconnected collection of 11 books created by Indian author Dhairya Kabra.",
};

export default function DestinyUniversePage() {
  const listedUniverseBooks = books.filter(
    (b) => b.series === "Destiny Universe"
  );

  return (
    <>
      <section className="relative -mt-[76px] overflow-hidden border-b border-[var(--obs-border-subtle)] bg-[var(--obs-bg)] pb-20 pt-[124px] text-[var(--obs-text)] sm:pb-24 sm:pt-[144px]">
        {/* Image 4: Destiny Universe — Subtle Stories Connected Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <img
            src="/images/backgrounds/04-stories-connected.jpg"
            alt=""
            loading="eager"
            style={{ opacity: "var(--obs-photo-opacity)" }}
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{ background: "var(--obs-scrim-side)" }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-16"
            style={{ background: "var(--obs-scrim-fade)" }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="obs-glass max-w-3xl rounded-[22px] p-7 sm:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--obs-accent)]">
              {destinyUniverse.officialConcept}
            </p>

            <h1 className="mt-3 font-[family-name:var(--font-serif)] text-5xl font-medium tracking-tight text-[var(--obs-text)] sm:text-6xl">
              {destinyUniverse.name}
            </h1>

            <p className="mt-4 font-[family-name:var(--font-serif)] text-2xl italic text-[var(--obs-accent)]">
              &ldquo;{destinyUniverse.oneLiner}&rdquo;
            </p>

            <div className="mt-6 space-y-4 text-sm leading-[1.85] text-[var(--obs-muted)] sm:text-base">
              {destinyUniverse.simpleSummary.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-[var(--obs-border-subtle)] pt-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--obs-accent)]">
                Core Themes Across the Eleven Books
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--obs-text)]">
                {destinyUniverse.themes.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <DestinyUniverseTimeline showBackground={false} />

      {listedUniverseBooks.length > 0 && (
        <section className="bg-[var(--obs-bg)] py-16 text-[var(--obs-text)] sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--obs-accent)]">
              Published Editions
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl font-medium text-[var(--obs-text)] sm:text-4xl">
              Available Destiny Universe Titles
            </h2>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {listedUniverseBooks.map((book) => (
                <div
                  key={book.slug}
                  className="obs-glass-card flex flex-col gap-6 rounded-[20px] p-7 sm:flex-row sm:items-center"
                >
                  <div className="mx-auto w-36 shrink-0 sm:mx-0">
                    <Link href={`/books/${book.slug}`} className="block">
                      <BookCover book={book} size="sm" />
                    </Link>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--obs-accent)]">
                      {book.status}
                    </p>
                    <h3 className="mt-1 font-[family-name:var(--font-serif)] text-3xl font-medium text-[var(--obs-text)]">
                      {book.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--obs-muted)]">
                      {book.description[0]}
                    </p>
                    <Link
                      href={`/books/${book.slug}`}
                      className="obs-btn-primary mt-4 !min-h-[40px] px-5 py-2 text-xs uppercase tracking-[0.12em]"
                    >
                      <span>View Edition</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
