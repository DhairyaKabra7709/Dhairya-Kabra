import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { books } from "@/data/author";
import { BookCover } from "./BookCover";
import { ScrollReveal } from "./ScrollReveal";
import { ScrollParallax } from "./ScrollParallax";

export function ComingSoonSection() {
  const upcoming = books.find(
    (b) => b.status === "Coming Soon / Work in Progress"
  );

  if (!upcoming) return null;

  return (
    <section
      id="coming-soon"
      className="relative overflow-hidden border-b border-[var(--obs-border-subtle)] bg-[var(--obs-bg)] py-20 text-[var(--obs-text)] sm:py-24"
    >
      {/* Image 5: Written By Her — Subtle Evening Lamp Atmospheric Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <ScrollParallax speed={26} scale={1.06} className="h-full w-full">
          <img
            src="/images/backgrounds/05-written-by-her.jpg"
            alt=""
            loading="lazy"
            style={{ opacity: "var(--obs-photo-opacity)" }}
            className="h-full w-full object-cover object-center"
          />
        </ScrollParallax>
        <div
          className="absolute inset-0"
          style={{ background: "var(--obs-scrim-vert)" }}
        />
        <div className="absolute right-[18%] top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,174,130,0.16),transparent_70%)] blur-2xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="obs-glass grid items-center gap-10 rounded-[22px] p-7 sm:p-11 lg:grid-cols-12">
          <ScrollReveal variant="fade-left" delay={60} className="lg:col-span-4 min-w-0">
            <ScrollParallax speed={-10} scale={1}>
              <div className="mx-auto w-48 lg:mx-0 lg:w-full lg:max-w-[230px]">
                <Link href={`/books/${upcoming.slug}`} className="block">
                  <BookCover book={upcoming} size="lg" />
                </Link>
              </div>
            </ScrollParallax>
          </ScrollReveal>

          <ScrollReveal variant="fade-right" delay={140} className="lg:col-span-8 min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--obs-accent)]">
              III · Currently Writing
            </p>

            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-4xl font-medium text-[var(--obs-text)] sm:text-5xl">
              {upcoming.title}
            </h2>

            <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[var(--obs-muted)]">
              {upcoming.genre} · {upcoming.series} · Coming Soon
            </p>

            <blockquote className="mt-6 border-l-2 border-[var(--obs-accent)]/60 pl-5 font-[family-name:var(--font-serif)] text-xl italic leading-relaxed text-[var(--obs-text)]">
              &ldquo;{upcoming.description[0]}&rdquo;
            </blockquote>

            <div className="mt-5 max-w-2xl space-y-3 text-sm leading-[1.8] text-[var(--obs-muted)] sm:text-base">
              <p>{upcoming.description[1]}</p>
              <p>{upcoming.description[2]}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href={`/books/${upcoming.slug}`}
                className="obs-btn-secondary px-6 py-3 text-xs uppercase tracking-[0.14em]"
              >
                <span>Read Premise &amp; Notes</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <span className="text-xs uppercase tracking-[0.16em] text-[var(--obs-muted)]">
                Publication Date &amp; ISBN: Not announced
              </span>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
