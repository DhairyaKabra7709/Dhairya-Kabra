"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("dk-theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage restrictions
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      className="btn-pop-glass px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em]"
    >
      {mounted && isDark ? (
        <>
          <Sun className="h-3.5 w-3.5 text-[#CDB287]" />
          <span>Light</span>
        </>
      ) : (
        <>
          <Moon className="h-3.5 w-3.5 text-[#632D3A]" />
          <span>Dark</span>
        </>
      )}
    </button>
  );
}
