"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsLight(document.documentElement.classList.contains("light"));
  }, []);

  const toggleTheme = () => {
    const nextLight = !isLight;
    setIsLight(nextLight);
    document.documentElement.classList.toggle("light", nextLight);
    document.documentElement.style.colorScheme = nextLight ? "light" : "dark";
    try {
      localStorage.setItem("dk-theme", nextLight ? "light" : "dark");
    } catch {
      // Ignore storage restrictions
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to Obsidian Dark Mode" : "Switch to Light Mode"}
      title={isLight ? "Switch to Obsidian Dark Mode" : "Switch to Light Mode"}
      className="obs-btn-secondary !min-h-[38px] !w-[38px] !p-0 sm:!w-auto sm:!px-3 !text-[11px] uppercase tracking-[0.12em]"
    >
      {mounted && isLight ? (
        <>
          <Moon className="h-3.5 w-3.5 text-[var(--obs-accent)]" aria-hidden="true" />
          <span className="hidden sm:inline">Obsidian</span>
        </>
      ) : (
        <>
          <Sun className="h-3.5 w-3.5 text-[var(--obs-accent)]" aria-hidden="true" />
          <span className="hidden sm:inline">Light</span>
        </>
      )}
    </button>
  );
}
