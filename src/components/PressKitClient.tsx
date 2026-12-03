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
    <div className="border border-[var(--border-line)] bg-[var(--surface-card)] p-7">
      <div className="flex items-start justify-between gap-4 border-b border-[var(--border-line)] pb-4">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
            {wordCount}
          </span>
          <h3 className="mt-1 font-[family-name:var(--font-serif)] text-2xl font-semibold text-[var(--text-main)]">
            {label}
          </h3>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="btn-pop-glass px-4 py-1.5 text-xs font-semibold"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <div className="mt-5 space-y-3 whitespace-pre-line text-sm leading-[1.85] text-[var(--text-sub)]">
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
