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
  { label: "Destiny Universe", href: "/destiny-universe" },
  { label: "Currently Writing", href: "/coming-soon" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
      <div className="liquid-glass-nav mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3 lg:px-7">
        {/* Literary Brand Wordmark */}
        <Link href="/" className="group flex flex-col focus:outline-none">
          <span className="font-[family-name:var(--font-serif)] text-xl font-semibold tracking-tight text-[var(--text-main)] transition-colors group-hover:text-[var(--accent-primary)] sm:text-2xl">
            {authorProfile.name}
          </span>
          <span className="text-[9px] font-medium uppercase tracking-[0.22em] text-[var(--accent-brass)]">
            Author &amp; Writer
          </span>
        </Link>

        {/* Floating Glass Navigation + Theme Toggle */}
        <div className="hidden items-center gap-3 lg:flex">
          <nav className="flex items-center gap-1" aria-label="Primary">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.13em] transition-all ${
                    isActive
                      ? "bg-[#632D3A] text-[#F4EFE6] shadow-sm"
                      : "text-[var(--text-main)]/80 hover:bg-white/20 hover:text-[var(--accent-primary)]"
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
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="btn-pop-glass p-2"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Compact Floating Glass Mobile Drawer */}
      {mobileOpen && (
        <div className="liquid-glass-panel mx-auto mt-2 max-w-6xl rounded-2xl px-5 py-5 lg:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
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
                  className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] ${
                    isActive
                      ? "bg-[#632D3A] text-[#F4EFE6]"
                      : "text-[var(--text-main)] hover:bg-white/15"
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
