"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { authorProfile } from "@/data/author";
import { ThemeToggle } from "./ThemeToggle";
import { GlassToggle } from "./GlassToggle";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Books", href: "/books" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Destiny Universe", href: "/destiny-universe" },
  { label: "Currently Writing", href: "/coming-soon" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-3 z-50 px-3 sm:px-6 pointer-events-none">
      <div
        className={`pointer-events-auto obs-glass-header mx-auto flex max-w-6xl items-center justify-between gap-2 sm:gap-3 rounded-[20px] px-3 sm:px-6 ${
          scrolled ? "is-scrolled py-2.5" : "py-3"
        }`}
      >
        {/* Brand Wordmark: Official DK Logo + DK Monogram + Full Author Name */}
        <Link
          href="/"
          className="group flex items-center gap-2 sm:gap-3 min-w-0 lg:shrink-0 focus-visible:outline-[var(--obs-accent)]"
          aria-label={`${authorProfile.name} — Home`}
        >
          <span className="relative h-8 w-8 sm:h-9 sm:w-9 shrink-0 overflow-hidden rounded-full border border-[var(--obs-accent)]/45 bg-[#08090D] shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
            <img
              src="/logo.png"
              alt="DK monogram emblem"
              className="h-full w-full object-cover scale-[1.06]"
            />
          </span>
          <span className="font-[family-name:var(--font-serif)] text-xl sm:text-[23px] leading-none font-semibold tracking-tight text-[var(--obs-accent)]">
            {authorProfile.monogram}
          </span>
          <span
            className="h-4 w-px bg-[var(--obs-divider)] shrink-0"
            aria-hidden="true"
          />
          <span className="font-[family-name:var(--font-serif)] text-[13px] sm:text-[15px] font-medium uppercase tracking-[0.11em] sm:tracking-[0.15em] text-[var(--obs-text)] transition-colors group-hover:text-[var(--obs-accent)] truncate">
            {authorProfile.name}
          </span>
        </Link>

        {/* Floating Glass Navigation + Theme Toggle */}
        <div className="hidden items-center gap-3 lg:flex">
          <nav
            className="flex items-center gap-1 pr-2 border-r border-[var(--obs-border)]"
            aria-label="Primary"
          >
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : item.href.startsWith("/#")
                    ? false
                    : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative whitespace-nowrap rounded-xl px-2.5 xl:px-3 py-1.5 text-[11.5px] xl:text-[12px] font-medium tracking-[0.05em] transition-all ${
                    isActive
                      ? "bg-[var(--obs-surface-active)] text-[var(--obs-text)] border border-[var(--obs-border)] shadow-[inset_0_1px_0_var(--obs-highlight-soft)]"
                      : "border border-transparent text-[var(--obs-muted)] hover:bg-[var(--obs-surface-hover)] hover:text-[var(--obs-text)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-0.5 h-[1.5px] rounded-full bg-[var(--obs-accent)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <GlassToggle />
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-1.5 lg:hidden shrink-0">
          <GlassToggle />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="obsidian-mobile-drawer"
            aria-label="Toggle navigation menu"
            className="obs-btn-secondary !min-h-[38px] !w-[38px] !p-0"
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Compact Floating Glass Mobile Drawer */}
      {mobileOpen && (
        <div
          id="obsidian-mobile-drawer"
          className="pointer-events-auto obs-glass-menu obs-animate-panel mx-auto mt-2.5 max-w-6xl rounded-[22px] p-4 sm:p-5 lg:hidden"
        >
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : item.href.startsWith("/#")
                    ? false
                    : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 min-h-[44px] text-sm font-medium tracking-[0.06em] border transition-colors ${
                    isActive
                      ? "border-[var(--obs-accent)]/45 bg-[var(--obs-surface-active)] text-[var(--obs-accent)]"
                      : "border-transparent text-[var(--obs-text)] hover:bg-[var(--obs-surface-hover)] hover:text-[var(--obs-accent)]"
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
