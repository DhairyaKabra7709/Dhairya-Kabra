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
    <div className="obs-glass-card rounded-[20px] p-7">
      <div className="flex items-start justify-between gap-4 border-b border-[var(--obs-border-subtle)] pb-4">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--obs-accent)]">
            {wordCount}
          </span>
          <h3 className="mt-1 font-[family-name:var(--font-serif)] text-2xl font-medium text-[var(--obs-text)]">
            {label}
          </h3>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="obs-btn-secondary !min-h-[36px] px-4 py-1.5 text-xs"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--obs-accent)]" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <div className="mt-5 space-y-3 whitespace-pre-line text-sm leading-[1.85] text-[var(--obs-muted)]">
        {text}
      </div>
    </div>
  );
}

export function PressKitClient() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <CopyBioCard
        label="50-Word Author Bio"
        wordCount="Short Introduction"
        text={authorProfile.bio50}
      />
      <CopyBioCard
        label="100-Word Author Bio"
        wordCount="Standard Biography"
        text={authorProfile.bio100}
      />
    </div>
  );
}
