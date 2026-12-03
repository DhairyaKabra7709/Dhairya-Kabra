"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { authorProfile } from "@/data/author";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Books", href: "/books" },
  { label: "Coming Soon", href: "/coming-soon" },
  { label: "Destiny Universe", href: "/destiny-universe" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-color)] bg-[var(--bg-main)]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Brand Monogram & Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-3 text-[var(--text-primary)] focus:outline-none"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--highlight)] bg-[var(--bg-card)] font-[family-name:var(--font-display)] text-sm font-semibold tracking-wider text-[var(--accent-primary)] transition-colors group-hover:bg-[var(--accent-primary)] group-hover:text-[var(--on-accent)]">
            {authorProfile.monogram}
          </span>
          <span className="font-[family-name:var(--font-display)] text-xl font-semibold uppercase tracking-[0.08em] sm:text-2xl">
            {authorProfile.name}
          </span>
        </Link>

        {/* Desktop Navigation + Theme Toggle */}
        <div className="hidden items-center gap-6 lg:flex">
          <nav className="flex items-center gap-5" aria-label="Primary">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? "text-[var(--text-primary)] underline decoration-[var(--accent-primary)] decoration-2 underline-offset-8"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <ThemeToggle />
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-md border border-[var(--border-color)] bg-[var(--bg-card)] p-2 text-[var(--text-primary)]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-color)] bg-[var(--bg-main)] px-6 py-5 lg:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`text-sm font-medium uppercase tracking-[0.14em] ${
                    isActive
                      ? "text-[var(--text-primary)] underline decoration-[var(--accent-primary)] underline-offset-4"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
