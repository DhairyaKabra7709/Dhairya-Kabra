import Link from "next/link";
import { ArrowRight, Feather } from "lucide-react";
import { authorProfile } from "@/data/author";
import { AuthorPortrait } from "./AuthorPortrait";

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[var(--bg-secondary)] py-16 text-[var(--text-primary)] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Frame */}
          <div className="lg:col-span-5">
            <div className="editorial-card mx-auto max-w-sm rounded-2xl p-4">
              <AuthorPortrait />
              <div className="mt-3 flex items-center justify-between px-1 text-xs text-[var(--text-secondary)]">
                <span className="font-medium text-[var(--text-primary)]">
                  {authorProfile.name}
                </span>
                <span>{authorProfile.location}</span>
              </div>
            </div>
          </div>

          {/* Author Story & Ink Paradox */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--highlight)]">
              <Feather className="h-3.5 w-3.5" />
              <span>About the Author</span>
            </div>

            <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              {authorProfile.name}
            </h2>

            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--accent-secondary)]">
              {authorProfile.identity}
            </p>

            <div className="mt-6 space-y-4 font-[family-name:var(--font-serif)] text-base leading-[1.8] text-[var(--text-primary)]">
              <p className="editorial-dropcap">{authorProfile.fullBio[1]}</p>
              <p className="text-[var(--text-secondary)]">
                {authorProfile.fullBio[2]}
              </p>
            </div>

            {/* Ink Paradox Callout */}
            <div className="editorial-card mt-7 rounded-xl border-l-4 border-l-[var(--accent-secondary)] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--highlight)]">
                Creative Leadership · {authorProfile.writingClub.name}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {authorProfile.writingClub.description}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--on-accent)] transition-colors hover:bg-[var(--accent-primary-hover)]"
              >
                <span>Read Full Biography</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium text-[var(--accent-primary)] underline decoration-[var(--highlight)] underline-offset-4 hover:text-[var(--text-primary)]"
              >
                Contact Dhairya &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
