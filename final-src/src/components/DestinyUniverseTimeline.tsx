"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { books, destinyUniverse } from "@/data/author";
import { BookCover } from "./BookCover";
import { ScrollReveal } from "./ScrollReveal";
import { ScrollParallax } from "./ScrollParallax";

export function DestinyUniverseTimeline({
  showBackground = true,
}: {
  showBackground?: boolean;
}) {
  const [selectedBookNum, setSelectedBookNum] = useState("01");
  const [selectedCharIdx, setSelectedCharIdx] = useState(0);

  const selectedEntry =
    destinyUniverse.lineup.find((b) => b.number === selectedBookNum) ??
    destinyUniverse.lineup[0];

  const matchedBook =
    selectedEntry.number === "01"
      ? books.find((b) => b.slug === "my-idiot")
      : selectedEntry.number === "03"
        ? books.find((b) => b.slug === "destiny")
        : undefined;

  const selectedChar =
    destinyUniverse.characters[selectedCharIdx] ??
    destinyUniverse.characters[0];

  return (
    <section
      id="destiny-universe"
      className="relative overflow-hidden border-b border-[var(--obs-border-subtle)] bg-[var(--obs-bg)] py-20 text-[var(--obs-text)] sm:py-24"
    >
      {/* Subtle Atmospheric Literary World Backdrop */}
      {showBackground && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <ScrollParallax speed={26} scale={1.06} className="h-full w-full">
            <img
              src="/images/backgrounds/04-stories-connected.jpg"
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
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-36 -z-0 h-80 w-2/3 -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_60%_55%_at_50%_50%,rgba(124,117,152,0.14),rgba(200,174,130,0.08)_55%,transparent_75%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Crystal Glass Section Header Card */}
        <ScrollReveal variant="blur-up">
          <div className="obs-glass flex flex-col justify-between gap-6 rounded-[22px] p-6 sm:p-9 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--obs-accent)]">
              II · Interconnected Fiction Collection
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-4xl font-medium tracking-tight text-[var(--obs-text)] sm:text-5xl">
              The Destiny Universe
            </h2>
            <p className="mt-2 font-[family-name:var(--font-serif)] text-lg italic text-[var(--obs-accent)]">
              11 Books. One Universe. Countless Stories.
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-[1.8] text-[var(--obs-muted)]">
              {destinyUniverse.simpleSummary[0]}
            </p>
          </div>

          <Link
            href="/destiny-universe"
            className="obs-btn-primary shrink-0 px-6 py-3 text-xs uppercase tracking-[0.14em]"
          >
            <span>Universe Archive</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
        </ScrollReveal>

        {/* 2-Column Universe Map */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 Columns: Floating Glass 11-Title Selector */}
          <ScrollReveal variant="fade-left" delay={80} className="lg:col-span-7 min-w-0">
            <div className="obs-glass divide-y divide-[var(--obs-border-subtle)] overflow-hidden rounded-[22px]">
              {destinyUniverse.lineup.map((entry) => {
                const isActive = entry.number === selectedEntry.number;
                const isPublished = entry.status === "Published";

                return (
                  <button
                    key={entry.number}
                    type="button"
                    onClick={() => setSelectedBookNum(entry.number)}
                    aria-pressed={isActive}
                    className={`flex w-full items-center justify-between gap-4 border-l-3 px-5 py-3.5 text-left transition-all cursor-pointer ${
                      isActive
                        ? "border-l-[var(--obs-accent)] bg-[var(--obs-surface-active)]"
                        : "border-l-transparent hover:bg-[var(--obs-surface-hover)]"
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--obs-accent)] shrink-0">
                        {entry.number}
                      </span>
                      <p
                        className={`font-[family-name:var(--font-serif)] text-xl font-medium truncate ${
                          isActive
                            ? "text-[var(--obs-accent)]"
                            : "text-[var(--obs-text)]"
                        }`}
                      >
                        {entry.title}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] border ${
                        isPublished
                          ? "border-[var(--obs-accent)]/45 bg-[var(--obs-badge-accent-bg)] text-[var(--obs-accent)]"
                          : "border-[var(--obs-border-subtle)] bg-[var(--obs-pill-bg)] text-[var(--obs-muted)]"
                      }`}
                    >
                      {isPublished ? "Published" : "Lineup"}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="obs-raised mt-4 rounded-xl px-4 py-3 text-xs leading-relaxed text-[var(--obs-muted)]">
              {destinyUniverse.timelineNote}
            </div>
          </ScrollReveal>

          {/* Right 5 Columns: Glass Dossier & Character Continuity */}
          <ScrollReveal variant="fade-right" delay={160} className="space-y-6 lg:col-span-5 min-w-0">
            <div className="obs-glass rounded-[22px] p-7">
              <div className="flex items-center justify-between border-b border-[var(--obs-border-subtle)] pb-3 text-[11px] uppercase tracking-[0.16em]">
                <span className="font-semibold text-[var(--obs-accent)]">
                  Book {selectedEntry.number} of 11
                </span>
                <span className="font-medium text-[var(--obs-muted)]">
                  {selectedEntry.status}
                </span>
              </div>

              {matchedBook && (
                <div className="mx-auto mt-6 w-36">
                  <Link href={`/books/${matchedBook.slug}`} className="block">
                    <BookCover book={matchedBook} size="sm" />
                  </Link>
                </div>
              )}

              <h3 className="mt-5 font-[family-name:var(--font-serif)] text-3xl font-medium text-[var(--obs-text)]">
                {selectedEntry.title}
              </h3>

              <p className="mt-3 text-sm leading-[1.8] text-[var(--obs-muted)]">
                {selectedEntry.description}
              </p>

              {selectedEntry.href && (
                <Link
                  href={selectedEntry.href}
                  className="obs-btn-primary mt-6 !min-h-[42px] px-6 py-2.5 text-xs uppercase tracking-[0.14em]"
                >
                  <span>View Edition</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>

            {/* Character Continuity Glass Panel */}
            <div className="obs-glass rounded-[22px] p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--obs-accent)]">
                Character Continuity
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {destinyUniverse.characters.map((char, idx) => (
                  <button
                    key={char.name}
                    type="button"
                    onClick={() => setSelectedCharIdx(idx)}
                    aria-pressed={selectedCharIdx === idx}
                    className={`!min-h-[36px] px-3.5 py-1.5 text-xs ${
                      selectedCharIdx === idx
                        ? "obs-btn-primary"
                        : "obs-btn-secondary"
                    }`}
                  >
                    {char.name}
                  </button>
                ))}
              </div>

              <div className="mt-4 border-t border-[var(--obs-border-subtle)] pt-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--obs-accent)]">
                  {selectedChar.introducedIn}
                </p>
                <p className="mt-1 font-[family-name:var(--font-serif)] text-2xl font-medium text-[var(--obs-text)]">
                  {selectedChar.name}
                </p>
                <p className="mt-2 text-xs leading-[1.75] text-[var(--obs-muted)]">
                  {selectedChar.summary}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
