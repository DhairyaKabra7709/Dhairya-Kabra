"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { books, destinyUniverse } from "@/data/author";
import { BookCover } from "./BookCover";
import { ScrollReveal } from "./ScrollReveal";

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
      className="relative overflow-hidden border-b border-[var(--border-line)] bg-[var(--surface-base)] py-20 text-[var(--text-main)] sm:py-24"
    >
      {/* Image 4: Destiny Universe — Stories Connected */}
      {showBackground && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <img
            src="/images/backgrounds/04-stories-connected.jpg"
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "var(--scrim-photo)" }}
          />
        </div>
      )}

      <ScrollReveal className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        {/* Liquid Glass Section Header Card */}
        <div className="liquid-glass-panel flex flex-col justify-between gap-6 rounded-2xl p-6 sm:p-9 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-brass)]">
              II · Interconnected Fiction Collection
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight text-[var(--text-main)] sm:text-5xl">
              The Destiny Universe
            </h2>
            <p className="mt-2 font-[family-name:var(--font-serif)] text-lg italic text-[var(--accent-primary)]">
              11 Books. One Universe. Countless Stories.
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-[1.8] text-[var(--text-main)]/85">
              {destinyUniverse.simpleSummary[0]}
            </p>
          </div>

          <Link
            href="/destiny-universe"
            className="btn-pop-espresso shrink-0 px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em]"
          >
            <span>Universe Archive</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* 2-Column Universe Map */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 Columns: Floating Glass 11-Title Selector */}
          <div className="lg:col-span-7">
            <div className="liquid-glass-panel divide-y divide-[var(--border-line)] rounded-2xl">
              {destinyUniverse.lineup.map((entry) => {
                const isActive = entry.number === selectedEntry.number;
                const isPublished = entry.status === "Published";

                return (
                  <button
                    key={entry.number}
                    type="button"
                    onClick={() => setSelectedBookNum(entry.number)}
                    aria-pressed={isActive}
                    className={`flex w-full items-center justify-between gap-4 border-l-4 px-5 py-3.5 text-left transition-all ${
                      isActive
                        ? "border-l-[var(--accent-primary)] bg-[var(--surface-inset)]"
                        : "border-l-transparent hover:bg-white/15"
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--accent-brass)]">
                        {entry.number}
                      </span>
                      <p
                        className={`font-[family-name:var(--font-serif)] text-xl font-semibold ${
                          isActive
                            ? "text-[var(--accent-primary)]"
                            : "text-[var(--text-main)]"
                        }`}
                      >
                        {entry.title}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                        isPublished
                          ? "bg-[#632D3A] text-[#F4EFE6]"
                          : "bg-[var(--text-main)]/10 text-[var(--text-sub)]"
                      }`}
                    >
                      {isPublished ? "Published" : "Lineup"}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="liquid-glass-panel mt-4 rounded-xl px-4 py-3 text-xs leading-relaxed text-[var(--text-sub)]">
              {destinyUniverse.timelineNote}
            </div>
          </div>

          {/* Right 5 Columns: Glass Dossier & Character Continuity */}
          <div className="space-y-6 lg:col-span-5">
            <div className="liquid-glass-panel rounded-2xl p-7">
              <div className="flex items-center justify-between border-b border-[var(--border-line)] pb-3 text-[11px] uppercase tracking-[0.16em]">
                <span className="font-semibold text-[var(--accent-primary)]">
                  Book {selectedEntry.number} of 11
                </span>
                <span className="font-medium text-[var(--accent-brass)]">
                  {selectedEntry.status}
                </span>
              </div>

              {matchedBook && (
                <div className="mx-auto mt-6 w-36">
                  <BookCover book={matchedBook} size="sm" />
                </div>
              )}

              <h3 className="mt-5 font-[family-name:var(--font-serif)] text-3xl font-semibold text-[var(--text-main)]">
                {selectedEntry.title}
              </h3>

              <p className="mt-3 text-sm leading-[1.8] text-[var(--text-sub)]">
                {selectedEntry.description}
              </p>

              {selectedEntry.href && (
                <Link
                  href={selectedEntry.href}
                  className="btn-pop-burgundy mt-6 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  <span>View Edition</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>

            {/* Character Continuity Glass Panel */}
            <div className="liquid-glass-panel rounded-2xl p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-brass)]">
                Character Continuity
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {destinyUniverse.characters.map((char, idx) => (
                  <button
                    key={char.name}
                    type="button"
                    onClick={() => setSelectedCharIdx(idx)}
                    className={`px-3.5 py-1.5 text-xs font-semibold ${
                      selectedCharIdx === idx
                        ? "btn-pop-burgundy"
                        : "btn-pop-glass"
                    }`}
                  >
                    {char.name}
                  </button>
                ))}
              </div>

              <div className="mt-4 border-t border-[var(--border-line)] pt-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-brass)]">
                  {selectedChar.introducedIn}
                </p>
                <p className="mt-1 font-[family-name:var(--font-serif)] text-2xl font-semibold text-[var(--text-main)]">
                  {selectedChar.name}
                </p>
                <p className="mt-2 text-xs leading-[1.75] text-[var(--text-sub)]">
                  {selectedChar.summary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
