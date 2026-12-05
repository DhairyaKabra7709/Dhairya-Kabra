import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { authorProfile } from "@/data/author";
import { AuthorPortrait } from "@/components/AuthorPortrait";
import { PressKitClient } from "@/components/PressKitClient";

export const metadata: Metadata = {
  title: `About — ${authorProfile.name}`,
  description: authorProfile.bio50,
};

export default function AboutPage() {
  return (
    <section className="relative -mt-[76px] overflow-hidden bg-[var(--obs-bg)] text-[var(--obs-text)]">
      {/* Image 2: About — Subtle Author's Space Backdrop */}
      <div className="relative border-b border-[var(--obs-border-subtle)] pb-20 pt-[124px] sm:pb-24 sm:pt-[144px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <img
            src="/images/backgrounds/02-authors-space.jpg"
            alt=""
            loading="eager"
            style={{ opacity: "var(--obs-photo-opacity)" }}
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{ background: "var(--obs-scrim-vert)" }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Portrait Column — Clean Circular Medallion */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-[340px] sm:max-w-[380px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_46%,rgba(200,174,130,0.18),rgba(124,117,152,0.12)_52%,transparent_74%)] blur-2xl"
                />
                <AuthorPortrait />
                <div className="mt-5 flex items-center justify-center gap-3 text-xs text-[var(--obs-muted)]">
                  <span className="font-medium text-[var(--obs-text)]">
                    {authorProfile.name}
                  </span>
                  <span className="text-[var(--obs-accent)]" aria-hidden="true">
                    ·
                  </span>
                  <span>{authorProfile.location}</span>
                </div>
              </div>
            </div>

            {/* Biography Column inside Crystal Glass Panel */}
            <div className="lg:col-span-7">
              <div className="obs-glass rounded-[22px] p-7 sm:p-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--obs-accent)]">
                  About the Author
                </p>

                <h1 className="mt-2 font-[family-name:var(--font-serif)] text-5xl font-medium tracking-tight text-[var(--obs-text)] sm:text-6xl">
                  {authorProfile.name}
                </h1>

                <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-[var(--obs-accent)]">
                  {authorProfile.identity} · Pen Name: {authorProfile.penName}
                </p>

                <p className="mt-5 font-[family-name:var(--font-serif)] text-xl italic text-[var(--obs-text)]">
                  &ldquo;{authorProfile.tagline}&rdquo;
                </p>

                <div className="mt-7 space-y-5 text-sm leading-[1.85] text-[var(--obs-muted)] sm:text-base">
                  {authorProfile.fullBio.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === 0
                          ? "editorial-dropcap text-[var(--obs-text)]"
                          : undefined
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Ink Paradox Writing Club */}
                <div className="mt-8 obs-raised rounded-2xl border-l-2 border-l-[var(--obs-accent)] p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--obs-accent)]">
                    Community &amp; Creative Leadership
                  </p>
                  <h2 className="mt-1 font-[family-name:var(--font-serif)] text-3xl font-medium text-[var(--obs-text)]">
                    {authorProfile.writingClub.name}
                  </h2>
                  <p className="mt-2 text-sm leading-[1.8] text-[var(--obs-muted)]">
                    {authorProfile.writingClub.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/books"
                    className="obs-btn-primary px-6 py-3 text-xs uppercase tracking-[0.14em]"
                  >
                    <span>Explore Books</span>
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
          </div>
        </div>
      </div>

      {/* 50-Word & 100-Word Official Biographies */}
      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-16 lg:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--obs-accent)]">
          Editorial Introductions
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl font-medium text-[var(--obs-text)] sm:text-4xl">
          Approved Author Biographies
        </h2>
        <div className="mt-7">
          <PressKitClient />
        </div>
      </div>
    </section>
  );
}
