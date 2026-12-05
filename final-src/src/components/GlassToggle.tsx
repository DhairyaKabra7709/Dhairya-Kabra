"use client";

import { useEffect, useState } from "react";
import { Layers } from "lucide-react";

type GlassLevel = "balanced" | "clear" | "frosted";

const NEXT_LEVEL: Record<GlassLevel, GlassLevel> = {
  balanced: "clear",
  clear: "frosted",
  frosted: "balanced",
};

const LABELS: Record<GlassLevel, { short: string; nextHint: string }> = {
  balanced: {
    short: "Glass",
    nextHint: "Glass transparency: Balanced (click for Clear / more transparent)",
  },
  clear: {
    short: "Clear",
    nextHint: "Glass transparency: Clear (click for Frosted / less transparent)",
  },
  frosted: {
    short: "Frosted",
    nextHint: "Glass transparency: Frosted (click for Balanced iOS glass)",
  },
};

export function GlassToggle() {
  const [level, setLevel] = useState<GlassLevel>("balanced");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const attr = document.documentElement.getAttribute("data-glass");
    if (attr === "clear" || attr === "frosted") {
      setLevel(attr);
    }
  }, []);

  const cycleGlass = () => {
    const next = NEXT_LEVEL[level];
    setLevel(next);
    if (next === "balanced") {
      document.documentElement.removeAttribute("data-glass");
    } else {
      document.documentElement.setAttribute("data-glass", next);
    }
    try {
      localStorage.setItem("dk-glass", next);
    } catch {
      // Ignore storage restrictions
    }
  };

  const current = mounted ? level : "balanced";
  const info = LABELS[current];

  return (
    <button
      type="button"
      onClick={cycleGlass}
      aria-label={info.nextHint}
      title={info.nextHint}
      className="obs-btn-secondary !min-h-[38px] !w-[38px] !p-0 sm:!w-auto sm:!px-3 !text-[11px] uppercase tracking-[0.12em]"
    >
      <Layers className="h-3.5 w-3.5 text-[var(--obs-accent)] shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">{info.short}</span>
    </button>
  );
}
