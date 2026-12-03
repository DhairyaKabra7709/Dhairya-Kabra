"use client";

import { useEffect, useRef, useState } from "react";
import type { Book } from "@/data/author";

interface BookCoverProps {
  book: Book;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BookCover({
  book,
  size = "md",
  className = "",
}: BookCoverProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const showOriginalImage = Boolean(book.coverImage) && !imageFailed;

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setImageFailed(true);
    }
  }, [book.coverImage]);

  const titleSizeClass = {
    sm: "text-2xl leading-[1.06]",
    md: "text-3xl leading-[1.05]",
    lg: "text-4xl sm:text-[2.6rem] leading-[1.03]",
  }[size];

  return (
    <div
      className={`book-jacket relative aspect-[2/3] w-full overflow-hidden rounded-r-md rounded-l-[2px] select-none ${className}`}
      style={{ backgroundColor: book.coverTheme.bg }}
    >
      {/* Original Author-Supplied Cover Image */}
      {showOriginalImage && (
        <img
          ref={imgRef}
          src={book.coverImage}
          alt={`${book.title} original cover`}
          onError={() => setImageFailed(true)}
          className="relative z-10 h-full w-full object-cover"
        />
      )}

      {/* Editorial Clothbound Jacket (displayed until original cover image is supplied) */}
      {!showOriginalImage && (
        <div
          className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-7"
          style={{
            background: `linear-gradient(155deg, ${book.coverTheme.bg} 0%, #17191D 100%)`,
          }}
        >
          <div
            className="pointer-events-none absolute inset-3 rounded-sm border opacity-35"
            style={{ borderColor: book.coverTheme.border }}
          />

          <div className="relative z-10 text-center">
            <p
              className="text-[10px] font-semibold uppercase tracking-[0.26em]"
              style={{ color: book.coverTheme.accentColor }}
            >
              {book.authorDisplayed.includes("Maheshwari")
                ? "Dhairya Kabra"
                : book.authorDisplayed}
            </p>
            <span
              className="mx-auto mt-2.5 block h-px w-8 opacity-60"
              style={{ backgroundColor: book.coverTheme.border }}
            />
          </div>

          <div className="relative z-10 my-auto text-center">
            {book.series &&
              book.series !== "Standalone" &&
              book.series !== "To be confirmed" && (
                <p
                  className="mb-2 text-[9px] uppercase tracking-[0.22em] opacity-80"
                  style={{ color: book.coverTheme.accentColor }}
                >
                  {book.series}
                </p>
              )}
            <h3
              className={`font-[family-name:var(--font-display)] font-semibold tracking-tight ${titleSizeClass}`}
              style={{ color: book.coverTheme.titleColor }}
            >
              {book.title}
            </h3>
            <p
              className="mt-2 font-[family-name:var(--font-serif)] text-xs italic opacity-85"
              style={{ color: book.coverTheme.accentColor }}
            >
              {book.genre}
            </p>
          </div>

          <div className="relative z-10 text-center">
            <span
              className="inline-block rounded-full border px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em]"
              style={{
                borderColor: book.coverTheme.border,
                color: book.coverTheme.titleColor,
              }}
            >
              {book.status === "Coming Soon / Work in Progress"
                ? "Coming Soon"
                : book.format}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
