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
    <section className="relative -mt-[76px] overflow-hidden bg-[var(--surface-base)] text-[var(--text-main)]">
      {/* Image 2: About — The Author's Space */}
      <div className="relative border-b border-[var(--border-line)] pb-20 pt-[124px] sm:pb-24 sm:pt-[144px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <img
            src="/images/backgrounds/02-authors-space.jpg"
            alt=""
            loading="eager"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "var(--scrim-photo)" }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-16"
            style={{
              background:
                "linear-gradient(to top, var(--surface-base), transparent)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Portrait Column */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-sm border border-[var(--border-line)] bg-[var(--surface-card)] p-4 shadow-lg lg:mx-0">
                <AuthorPortrait />
                <div className="mt-3 flex items-center justify-between text-xs text-[var(--text-sub)]">
                  <span className="font-medium text-[var(--text-main)]">
                    {authorProfile.name}
                  </span>
                  <span>{authorProfile.location}</span>
                </div>
              </div>
            </div>

            {/* Biography Column inside Liquid Glass Panel */}
            <div className="lg:col-span-7">
              <div className="liquid-glass-panel rounded-2xl p-7 sm:p-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-brass)]">
                  About the Author
                </p>

                <h1 className="mt-2 font-[family-name:var(--font-serif)] text-5xl font-semibold tracking-tight text-[var(--text-main)] sm:text-6xl">
                  {authorProfile.name}
                </h1>

                <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                  {authorProfile.identity} · Pen Name: {authorProfile.penName}
                </p>

                <p className="mt-5 font-[family-name:var(--font-serif)] text-xl italic text-[var(--text-main)]/85">
                  &ldquo;{authorProfile.tagline}&rdquo;
                </p>

                <div className="mt-7 space-y-5 text-sm leading-[1.85] text-[var(--text-main)]/90 sm:text-base">
                  {authorProfile.fullBio.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === 0
                          ? "editorial-dropcap text-[var(--text-main)]"
                          : undefined
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Ink Paradox Writing Club */}
                <div className="mt-8 border-l-2 border-[var(--accent-primary)] bg-[var(--surface-inset)] p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
                    Community &amp; Creative Leadership
                  </p>
                  <h2 className="mt-1 font-[family-name:var(--font-serif)] text-3xl font-semibold text-[var(--text-main)]">
                    {authorProfile.writingClub.name}
                  </h2>
                  <p className="mt-2 text-sm leading-[1.8] text-[var(--text-sub)]">
                    {authorProfile.writingClub.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/books"
                    className="btn-pop-espresso px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em]"
                  >
                    <span>Explore Books</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/contact"
                    className="btn-pop-glass px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em]"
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
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-brass)]">
          Editorial Introductions
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl font-semibold text-[var(--text-main)] sm:text-4xl">
          Approved Author Biographies
        </h2>
        <div className="mt-7">
          <PressKitClient />
        </div>
      </div>
    </section>
  );
}
