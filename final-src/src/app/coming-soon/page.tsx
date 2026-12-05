import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { authorProfile, books } from "@/data/author";
import { BookCover } from "@/components/BookCover";
import { BeyondBooksSection } from "@/components/BeyondBooksSection";

export const metadata: Metadata = {
  title: `Currently Writing — ${authorProfile.name}`,
  description: `Upcoming novels and creative works in progress by ${authorProfile.name}.`,
};

export default function ComingSoonPage() {
  const upcomingBook = books.find(
    (b) => b.status === "Coming Soon / Work in Progress"
  );

  return (
    <>
      <section className="relative -mt-[76px] overflow-hidden border-b border-[var(--obs-border-subtle)] bg-[var(--obs-bg)] pb-20 pt-[124px] text-[var(--obs-text)] sm:pb-24 sm:pt-[144px]">
        {/* Image 5: Written By Her — Subtle Evening Lamp Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <img
            src="/images/backgrounds/05-written-by-her.jpg"
            alt=""
            loading="eager"
            style={{ opacity: "var(--obs-photo-opacity)" }}
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{ background: "var(--obs-scrim-vert)" }}
          />
          <div className="absolute right-[16%] top-[44%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(200,174,130,0.16),transparent_70%)] blur-2xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="obs-glass mb-8 inline-block rounded-[20px] px-6 py-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--obs-accent)]">
              Currently Writing · Forthcoming
            </p>
            <h1 className="mt-1 font-[family-name:var(--font-serif)] text-4xl font-medium tracking-tight text-[var(--obs-text)] sm:text-5xl">
              Works in Progress
            </h1>
          </div>

          {upcomingBook && (
            <div className="obs-glass grid items-center gap-10 rounded-[22px] p-8 sm:p-11 lg:grid-cols-12">
              <div className="mx-auto w-52 lg:col-span-4 lg:w-full lg:max-w-[240px]">
                <BookCover book={upcomingBook} size="lg" />
              </div>

              <div className="lg:col-span-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--obs-accent)]">
                  {upcomingBook.genre} · {upcomingBook.series} · Coming Soon
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-serif)] text-4xl font-medium text-[var(--obs-text)] sm:text-5xl">
                  {upcomingBook.title}
                </h2>
                <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[var(--obs-muted)]">
                  Status: Currently Writing / Editing
                </p>

                <div className="mt-6 space-y-4 text-sm leading-[1.85] text-[var(--obs-muted)] sm:text-base">
                  {upcomingBook.description.map((p, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === 0
                          ? "font-[family-name:var(--font-serif)] text-xl italic text-[var(--obs-text)]"
                          : undefined
                      }
                    >
                      {p}
                    </p>
                  ))}
                </div>

                <div className="mt-8 grid gap-4 border-y border-[var(--obs-border-subtle)] py-5 text-xs sm:grid-cols-3">
                  {upcomingBook.identifiers.map((item) => (
                    <div key={item.label}>
                      <p className="uppercase tracking-[0.14em] text-[var(--obs-accent)]">
                        {item.label}
                      </p>
                      <p className="mt-1 font-medium text-[var(--obs-text)]">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href={`/books/${upcomingBook.slug}`}
                    className="obs-btn-primary px-6 py-3 text-xs uppercase tracking-[0.14em]"
                  >
                    <span>Edition Notes</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className="obs-btn-secondary px-6 py-3 text-xs uppercase tracking-[0.14em]"
                  >
                    <span>Correspondence</span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <BeyondBooksSection />
    </>
  );
}
