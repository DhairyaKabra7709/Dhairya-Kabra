import type { Metadata } from "next";
import Link from "next/link";
import { Feather, ArrowRight } from "lucide-react";
import { authorProfile } from "@/data/author";
import { AuthorPortrait } from "@/components/AuthorPortrait";
import { PressKitClient } from "@/components/PressKitClient";

export const metadata: Metadata = {
  title: `About — ${authorProfile.name}`,
  description: authorProfile.bio50,
};

export default function AboutPage() {
  return (
    <section className="bg-[var(--bg-main)] py-14 text-[var(--text-primary)] sm:py-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Column */}
          <div className="lg:col-span-5">
            <div className="editorial-card mx-auto max-w-sm rounded-2xl p-4 lg:mx-0">
              <AuthorPortrait />
              <div className="mt-3 flex items-center justify-between px-1 text-xs text-[var(--text-secondary)]">
                <span className="font-medium text-[var(--text-primary)]">
                  {authorProfile.name}
                </span>
                <span>{authorProfile.location}</span>
              </div>
            </div>
          </div>

          {/* Biography Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--highlight)]">
              <Feather className="h-3.5 w-3.5" />
              <span>About the Author</span>
            </div>

            <h1 className="mt-3 font-[family-name:var(--font-display)] text-5xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-6xl">
              {authorProfile.name}
            </h1>

            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--accent-secondary)]">
              {authorProfile.identity}
            </p>
            <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-primary)]">
              Pen Name: {authorProfile.penName}
            </p>

            <p className="mt-4 font-[family-name:var(--font-serif)] text-lg italic text-[var(--text-secondary)]">
              &ldquo;{authorProfile.tagline}&rdquo;
            </p>

            <div className="mt-7 space-y-5 font-[family-name:var(--font-serif)] text-base leading-[1.82] text-[var(--text-primary)]">
              {authorProfile.fullBio.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? "editorial-dropcap" : undefined}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Ink Paradox Writing Club */}
            <div className="editorial-card mt-9 rounded-2xl border-l-4 border-l-[var(--accent-secondary)] p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--highlight)]">
                Community &amp; Creative Leadership
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--text-primary)]">
                {authorProfile.writingClub.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {authorProfile.writingClub.description}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/books"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--on-accent)] transition-colors hover:bg-[var(--accent-primary-hover)]"
              >
                <span>Explore Books</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)]"
              >
                <span>Contact &amp; Enquiries</span>
              </Link>
            </div>
          </div>
        </div>

        {/* 50-Word & 100-Word Press Biographies */}
        <div className="mt-16 border-t border-[var(--border-color)] pt-14">
          <div className="mb-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--highlight)]">
              Press &amp; Event Introductions
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
              Official Author Biographies
            </h2>
          </div>
          <PressKitClient />
        </div>
      </div>
    </section>
  );
}
