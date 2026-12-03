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
      <section className="relative -mt-[76px] overflow-hidden border-b border-[var(--border-line)] bg-[var(--surface-base)] pb-20 pt-[124px] text-[var(--text-main)] sm:pb-24 sm:pt-[144px]">
        {/* Image 4: Destiny Universe — Stories Connected */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <img
            src="/images/backgrounds/04-stories-connected.jpg"
            alt=""
            loading="eager"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, var(--scrim-photo-strong) 0%, var(--scrim-photo) 52%, transparent 100%)",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-14"
            style={{
              background:
                "linear-gradient(to top, var(--surface-base), transparent)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          <div className="liquid-glass-panel max-w-3xl rounded-2xl p-7 sm:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-brass)]">
              {destinyUniverse.officialConcept}
            </p>

            <h1 className="mt-3 font-[family-name:var(--font-serif)] text-5xl font-semibold tracking-tight text-[var(--text-main)] sm:text-6xl">
              {destinyUniverse.name}
            </h1>

            <p className="mt-4 font-[family-name:var(--font-serif)] text-2xl italic text-[var(--accent-primary)]">
              &ldquo;{destinyUniverse.oneLiner}&rdquo;
            </p>

            <div className="mt-6 space-y-4 text-sm leading-[1.85] text-[var(--text-main)]/90 sm:text-base">
              {destinyUniverse.simpleSummary.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-[var(--border-line)] pt-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
                Core Themes Across the Eleven Books
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-main)]">
                {destinyUniverse.themes.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <DestinyUniverseTimeline showBackground={false} />

      {listedUniverseBooks.length > 0 && (
        <section className="bg-[var(--surface-wash)] py-16 text-[var(--text-main)] sm:py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-brass)]">
              Published Editions
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl font-semibold text-[var(--text-main)] sm:text-4xl">
              Available Destiny Universe Titles
            </h2>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {listedUniverseBooks.map((book) => (
                <div
                  key={book.slug}
                  className="flex flex-col gap-6 border border-[var(--border-line)] bg-[var(--surface-card)] p-7 sm:flex-row sm:items-center"
                >
                  <div className="mx-auto w-36 shrink-0 sm:mx-0">
                    <Link href={`/books/${book.slug}`}>
                      <BookCover book={book} size="sm" />
                    </Link>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
                      {book.status}
                    </p>
                    <h3 className="mt-1 font-[family-name:var(--font-serif)] text-3xl font-semibold text-[var(--text-main)]">
                      {book.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-sub)]">
                      {book.description[0]}
                    </p>
                    <Link
                      href={`/books/${book.slug}`}
                      className="btn-pop-espresso mt-4 px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em]"
                    >
                      <span>View Edition</span>
                      <ArrowRight className="h-3.5 w-3.5" />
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
