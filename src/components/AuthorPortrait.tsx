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
      className={`relative aspect-square overflow-hidden border border-[#D9D0C3] bg-[#29231F] ${className}`}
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
        <div className="flex h-full flex-col items-center justify-center bg-[#EBE3D5] p-8 text-center text-[#29231F]">
          <span className="font-[family-name:var(--font-serif)] text-4xl font-medium">
            {authorProfile.monogram}
          </span>
          <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#5C534C]">
            {authorProfile.name}
          </p>
        </div>
      )}
    </div>
  );
}
