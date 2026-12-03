import Link from "next/link";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import { authorProfile, featuredBook } from "@/data/author";
import { BookCover } from "./BookCover";

export function HeroSpotlight() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border-color)] bg-[var(--bg-main)] text-[var(--text-primary)]">
      {/* Subtle Muted Gold & Sage Atmospheric Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full opacity-15 blur-3xl"
        style={{ backgroundColor: "var(--highlight)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-[340px] w-[340px] rounded-full opacity-10 blur-3xl"
        style={{ backgroundColor: "var(--accent-secondary)" }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-16 sm:py-22 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Author Identity & Tagline */}
          <div className="animate-fade-up lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--highlight)]">
              {authorProfile.heroRoleLine}
            </p>

            <h1 className="mt-4 font-[family-name:var(--font-display)] text-5xl font-semibold uppercase leading-[0.98] tracking-[0.04em] text-[var(--text-primary)] sm:text-6xl lg:text-[4.4rem]">
              {authorProfile.name}
            </h1>

            <blockquote className="mt-6 border-l-2 border-[var(--accent-primary)] pl-5">
              <p className="font-[family-name:var(--font-serif)] text-xl italic leading-relaxed text-[var(--text-primary)] sm:text-2xl">
                &ldquo;{authorProfile.tagline}&rdquo;
              </p>
            </blockquote>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-[var(--text-secondary)]">
              {authorProfile.heroIntro}
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)]">
              {authorProfile.shortDescription}
            </p>

            {/* Primary & Secondary Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/books"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--on-accent)] shadow-sm transition-colors hover:bg-[var(--accent-primary-hover)]"
              >
                <span>Explore My Books</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)]"
              >
                <span>About the Author</span>
              </Link>
            </div>
          </div>

          {/* Right: Primary Featured Book — My Idiot */}
          <div className="animate-fade-up lg:col-span-6">
            <div className="editorial-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-secondary)] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--on-secondary)]">
                  <Sparkles className="h-3 w-3" />
                  {featuredBook.statusBadge}
                </span>
                <span className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--highlight)]">
                  {featuredBook.series}
                </span>
              </div>

              <div className="mt-6 grid items-center gap-6 sm:grid-cols-12">
                <div className="mx-auto w-44 sm:col-span-5 sm:w-full">
                  <Link href={`/books/${featuredBook.slug}`}>
                    <BookCover book={featuredBook} size="md" />
                  </Link>
                </div>

                <div className="sm:col-span-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                    {featuredBook.genre}
                  </p>
                  <h2 className="mt-1.5 font-[family-name:var(--font-display)] text-4xl font-semibold text-[var(--text-primary)]">
                    <Link
                      href={`/books/${featuredBook.slug}`}
                      className="hover:text-[var(--accent-primary)]"
                    >
                      {featuredBook.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {featuredBook.description[0]}{" "}
                    {featuredBook.description[1]}
                  </p>

                  <div className="mt-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--highlight)]">
                      Buy {featuredBook.title}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {featuredBook.purchaseLinks.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-wide transition-colors ${
                            link.primary
                              ? "bg-[var(--accent-primary)] text-[var(--on-accent)] hover:bg-[var(--accent-primary-hover)]"
                              : "border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                          }`}
                        >
                          <span>{link.label}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
