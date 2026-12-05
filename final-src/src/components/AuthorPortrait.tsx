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
      className={`relative aspect-square overflow-hidden rounded-full border border-[var(--obs-border)] ring-1 ring-[var(--obs-accent)]/35 bg-[var(--obs-portrait-bg)] shadow-[var(--obs-shadow-panel)] ${className}`}
    >
      {showRealPhoto ? (
        <img
          ref={imgRef}
          src={authorProfile.portraitImage}
          alt={`Portrait of ${authorProfile.name}`}
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover object-center scale-[1.048]"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center bg-[var(--obs-portrait-bg)] p-8 text-center text-[var(--obs-text)]">
          <span className="font-[family-name:var(--font-serif)] text-4xl font-medium text-[var(--obs-accent)]">
            {authorProfile.monogram}
          </span>
          <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[var(--obs-muted)]">
            {authorProfile.name}
          </p>
        </div>
      )}
    </div>
  );
}
