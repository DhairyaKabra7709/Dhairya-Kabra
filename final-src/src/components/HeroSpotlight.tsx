import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { authorProfile, featuredBook } from "@/data/author";
import { BookCover } from "./BookCover";
import { ScrollReveal } from "./ScrollReveal";
import { ScrollParallax } from "./ScrollParallax";

export function HeroSpotlight() {
  return (
    <section className="relative -mt-[76px] overflow-hidden border-b border-[var(--obs-border-subtle)] bg-[var(--obs-bg)] pt-[96px] text-[var(--obs-text)]">
      {/* Image 1: Homepage — Subtle Atmospheric Writer's World Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <ScrollParallax speed={28} scale={1.08} className="h-full w-full">
          <img
            src="/images/backgrounds/01-writers-world.jpg"
            alt=""
            loading="eager"
            style={{ opacity: "var(--obs-photo-opacity)" }}
            className="h-full w-full object-cover object-right"
          />
        </ScrollParallax>
        <div
          className="absolute inset-0"
          style={{ background: "var(--obs-scrim-side)" }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{ background: "var(--obs-scrim-fade)" }}
        />
        {/* Restrained violet & warm champagne ambient glow behind glass cards */}
        <div className="absolute left-[10%] top-[24%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(124,117,152,0.20),transparent_70%)] blur-2xl" />
        <div className="absolute right-[14%] top-[28%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(200,174,130,0.16),transparent_70%)] blur-2xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 py-16 sm:py-22 lg:px-8 lg:py-26">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 Columns: Crystal Glass Editorial Intro Panel */}
          <ScrollReveal variant="fade-up" delay={40} className="lg:col-span-7 min-w-0">
            <div className="obs-glass rounded-[22px] p-7 sm:p-11">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--obs-accent)]">
                {authorProfile.name} · {authorProfile.location}
              </p>

              <h1 className="mt-5 font-[family-name:var(--font-serif)] text-4xl font-medium leading-[1.04] tracking-[-0.015em] text-[var(--obs-text)] sm:text-5xl lg:text-[3.85rem]">
                Every story has{" "}
                <em className="italic text-[var(--obs-accent)]">a world.</em>{" "}
                Every world has{" "}
                <em className="italic text-[var(--obs-accent)]">a story.</em>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.78] text-[var(--obs-muted)]">
                {authorProfile.shortDescription}{" "}
                <span className="text-[var(--obs-text)]">
                  Creator of the eleven-book{" "}
                  <Link
                    href="/destiny-universe"
                    className="font-semibold text-[var(--obs-accent)] underline decoration-[var(--obs-accent)]/45 underline-offset-4 hover:text-[var(--obs-accent-hover)] transition-colors"
                  >
                    Destiny Universe
                  </Link>{" "}
                  and founder of Ink Paradox.
                </span>
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-[470px]">
                <Link
                  href="/books"
                  className="obs-btn-primary whitespace-nowrap px-5 py-3.5 text-xs uppercase tracking-[0.13em]"
                >
                  <span>Explore the Works</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </Link>

                <Link
                  href="/about"
                  className="obs-btn-secondary whitespace-nowrap px-5 py-3.5 text-xs uppercase tracking-[0.13em]"
                >
                  <span>About the Author</span>
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Right 5 Columns: Crystal Glass Featured Book Panel — My Idiot */}
          <ScrollReveal variant="scale-in" delay={160} className="lg:col-span-5 min-w-0">
            <div className="obs-glass rounded-[22px] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--obs-border-subtle)] pb-3 text-[10px] uppercase tracking-[0.16em]">
                <span className="font-semibold text-[var(--obs-accent)]">
                  Featured Work · {featuredBook.status}
                </span>
                <span className="obs-glass-pill rounded-full px-2.5 py-0.5 font-medium text-[var(--obs-muted)]">
                  {featuredBook.series}
                </span>
              </div>

              <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
                <div className="w-40 shrink-0">
                  <Link href={`/books/${featuredBook.slug}`} className="block">
                    <BookCover book={featuredBook} size="md" />
                  </Link>
                </div>

                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--obs-accent)]">
                    {featuredBook.genre}
                  </p>
                  <h2 className="mt-1 font-[family-name:var(--font-serif)] text-3xl font-medium text-[var(--obs-text)]">
                    <Link
                      href={`/books/${featuredBook.slug}`}
                      className="hover:text-[var(--obs-accent)] transition-colors"
                    >
                      {featuredBook.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--obs-muted)]">
                    {featuredBook.description[0]}
                  </p>

                  <div className="mt-5 border-t border-[var(--obs-border-subtle)] pt-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--obs-accent)]">
                      Available At
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {featuredBook.purchaseLinks.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className={`!min-h-[36px] px-3.5 py-1.5 text-[11px] ${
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
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
