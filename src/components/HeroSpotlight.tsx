import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { authorProfile, featuredBook } from "@/data/author";
import { BookCover } from "./BookCover";

export function HeroSpotlight() {
  return (
    <section className="relative -mt-[76px] overflow-hidden border-b border-[var(--border-line)] bg-[var(--surface-base)] pt-[76px] text-[var(--text-main)]">
      {/* Image 1: Homepage — The Writer's World */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/backgrounds/01-writers-world.jpg"
          alt=""
          loading="eager"
          className="h-full w-full object-cover object-right"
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
              "linear-gradient(to top, var(--surface-card), transparent)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-16 sm:py-22 lg:px-8 lg:py-26">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 Columns: Liquid Glass Editorial Intro Panel */}
          <div className="lg:col-span-7">
            <div className="liquid-glass-panel rounded-2xl p-8 sm:p-11">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--accent-brass)]">
                {authorProfile.name} · {authorProfile.location}
              </p>

              <h1 className="mt-5 font-[family-name:var(--font-serif)] text-4xl font-semibold leading-[1.04] tracking-tight text-[var(--text-main)] sm:text-5xl lg:text-[3.85rem]">
                Every story has{" "}
                <em className="italic text-[var(--accent-primary)]">a world.</em>{" "}
                Every world has{" "}
                <em className="italic text-[var(--accent-primary)]">a story.</em>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.8] text-[var(--text-main)]/90">
                {authorProfile.shortDescription} Creator of the eleven-book{" "}
                <Link
                  href="/destiny-universe"
                  className="font-semibold text-[var(--accent-primary)] underline decoration-[var(--accent-brass-line)] underline-offset-4 hover:text-[var(--text-main)]"
                >
                  Destiny Universe
                </Link>{" "}
                and founder of Ink Paradox.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/books"
                  className="btn-pop-espresso px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em]"
                >
                  <span>Explore the Works</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <Link
                  href="/about"
                  className="btn-pop-glass px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em]"
                >
                  <span>About the Author</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Liquid Glass Featured Book Panel — My Idiot */}
          <div className="lg:col-span-5">
            <div className="liquid-glass-panel rounded-2xl p-7 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-line)] pb-3 text-[10px] uppercase tracking-[0.15em]">
                <span className="font-semibold text-[var(--accent-primary)]">
                  Featured Work · {featuredBook.status}
                </span>
                <span className="font-medium text-[var(--accent-brass)]">
                  {featuredBook.series}
                </span>
              </div>

              <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
                <div className="w-40 shrink-0">
                  <Link href={`/books/${featuredBook.slug}`}>
                    <BookCover book={featuredBook} size="md" />
                  </Link>
                </div>

                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--accent-brass)]">
                    {featuredBook.genre}
                  </p>
                  <h2 className="mt-1 font-[family-name:var(--font-serif)] text-3xl font-semibold text-[var(--text-main)]">
                    <Link
                      href={`/books/${featuredBook.slug}`}
                      className="hover:text-[var(--accent-primary)]"
                    >
                      {featuredBook.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-sub)]">
                    {featuredBook.description[0]}
                  </p>

                  <div className="mt-5 border-t border-[var(--border-line)] pt-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
                      Available At
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {featuredBook.purchaseLinks.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className={`px-3.5 py-1.5 text-[11px] font-semibold ${
                            link.primary ? "btn-pop-burgundy" : "btn-pop-glass"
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
