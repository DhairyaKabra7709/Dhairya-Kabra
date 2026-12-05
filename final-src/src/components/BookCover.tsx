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
    sm: "text-xl leading-[1.08]",
    md: "text-2xl leading-[1.06]",
    lg: "text-3xl leading-[1.04]",
  }[size];

  return (
    <div
      className={`book-jacket relative aspect-[2/3] w-full overflow-hidden rounded-xl bg-[var(--obs-cover-bg)] select-none ${className}`}
    >
      {showOriginalImage ? (
        <img
          ref={imgRef}
          src={book.coverImage}
          alt={`${book.title} cover artwork`}
          onError={() => setImageFailed(true)}
          className="relative z-10 h-full w-full object-cover"
        />
      ) : (
        <div className="relative z-10 flex h-full flex-col justify-between bg-[#29231F] p-6 text-center text-[#F4EFE6]">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#B49A72]">
            {authorProfileName(book)}
          </p>
          <h3 className={`font-[family-name:var(--font-serif)] italic ${titleSizeClass}`}>
            {book.title}
          </h3>
          <span className="text-[10px] uppercase tracking-[0.18em] text-[#D9D0C3]">
            {book.status}
          </span>
        </div>
      )}
    </div>
  );
}

function authorProfileName(book: Book) {
  return book.authorDisplayed.includes("Maheshwari")
    ? "Dhairya Kabra"
    : book.authorDisplayed;
}
