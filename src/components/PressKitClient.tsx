"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { authorProfile } from "@/data/author";

function CopyBioCard({
  label,
  wordCount,
  text,
}: {
  label: string;
  wordCount: string;
  text: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="editorial-card rounded-2xl p-6 sm:p-7">
      <div className="flex items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--highlight)]">
            {wordCount}
          </span>
          <h3 className="mt-0.5 font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--text-primary)]">
            {label}
          </h3>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--on-accent)]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy Bio</span>
            </>
          )}
        </button>
      </div>
      <div className="mt-4 space-y-3 whitespace-pre-line text-sm leading-relaxed text-[var(--text-secondary)]">
        {text}
      </div>
    </div>
  );
}

export function PressKitClient() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <CopyBioCard
        label="50-Word Author Bio"
        wordCount="Short Introduction"
        text={authorProfile.bio50}
      />
      <CopyBioCard
        label="100-Word Author Bio"
        wordCount="Standard Bio"
        text={authorProfile.bio100}
      />
    </div>
  );
}
