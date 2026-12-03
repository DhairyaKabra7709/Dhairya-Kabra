"use client";

import { useEffect, useRef, useState } from "react";
import { authorProfile } from "@/data/author";

export function AuthorPortrait({ className = "" }: { className?: string }) {
  const [imageFailed, setImageFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const showRealPhoto = Boolean(authorProfile.portraitImage) && !imageFailed;

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setImageFailed(true);
    }
  }, []);

  return (
    <div
      className={`relative aspect-square overflow-hidden rounded-xl border border-[var(--border-color)] bg-[#1B1E1A] ${className}`}
    >
      {showRealPhoto ? (
        <img
          ref={imgRef}
          src={authorProfile.portraitImage}
          alt={`Portrait of ${authorProfile.name}`}
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-between bg-[var(--bg-secondary)] p-8 text-center text-[var(--text-primary)]">
          <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--text-secondary)]">
            Author Portrait
          </span>

          <div className="flex flex-col items-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[var(--highlight)] bg-[var(--bg-card)] font-[family-name:var(--font-display)] text-4xl font-semibold tracking-wider text-[var(--accent-primary)]">
              {authorProfile.monogram}
            </div>
            <p className="mt-5 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-wide">
              {authorProfile.name}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              {authorProfile.location}
            </p>
          </div>

          <p className="max-w-[24ch] text-[11px] leading-relaxed text-[var(--text-secondary)]">
            Original author photograph
          </p>
        </div>
      )}
    </div>
  );
}
