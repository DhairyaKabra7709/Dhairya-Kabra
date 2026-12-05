import Link from "next/link";
import { authorProfile } from "@/data/author";

export function Footer() {
  return (
    <footer className="obs-footer text-[var(--obs-text)]">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Literary Colophon */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 text-[var(--obs-text)] hover:text-[var(--obs-accent)] transition-colors"
            >
              <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[var(--obs-accent)]/45 bg-[#08090D] shadow-[0_6px_16px_rgba(0,0,0,0.4)]">
                <img
                  src="/logo.png"
                  alt="DK monogram emblem"
                  className="h-full w-full object-cover scale-[1.06]"
                />
              </span>
              <span className="font-[family-name:var(--font-serif)] text-2xl font-semibold text-[var(--obs-accent)]">
                {authorProfile.monogram}
              </span>
              <span
                className="h-4 w-px bg-[var(--obs-divider)]"
                aria-hidden="true"
              />
              <span className="font-[family-name:var(--font-serif)] text-2xl font-medium tracking-tight">
                {authorProfile.name}
              </span>
            </Link>
            <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[var(--obs-accent)]">
              Author &amp; Writer · Pen Name: {authorProfile.penName}
            </p>
            <p className="mt-5 max-w-sm font-[family-name:var(--font-serif)] text-lg italic leading-relaxed text-[var(--obs-muted)]">
              &ldquo;{authorProfile.tagline}&rdquo;
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.16em] text-[var(--obs-muted)]">
              {authorProfile.location}
            </p>
          </div>

          {/* Index */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--obs-accent)]">
              Index
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-[var(--obs-muted)]">
              <li>
                <Link href="/" className="hover:text-[var(--obs-accent)] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[var(--obs-accent)] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/books" className="hover:text-[var(--obs-accent)] transition-colors">
                  Books
                </Link>
              </li>
              <li>
                <Link href="/#gallery" className="hover:text-[var(--obs-accent)] transition-colors">
                  Book Gallery
                </Link>
              </li>
              <li>
                <Link href="/destiny-universe" className="hover:text-[var(--obs-accent)] transition-colors">
                  Destiny Universe
                </Link>
              </li>
              <li>
                <Link href="/coming-soon" className="hover:text-[var(--obs-accent)] transition-colors">
                  Currently Writing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--obs-accent)] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Correspondence & Links */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--obs-accent)]">
              Correspondence
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[var(--obs-muted)]">
              <li>
                <span className="text-xs uppercase tracking-[0.14em] text-[var(--obs-accent)]">
                  Email —{" "}
                </span>
                <a
                  href={`mailto:${authorProfile.contact.email}`}
                  className="text-[var(--obs-text)] underline decoration-[var(--obs-border)] underline-offset-4 hover:decoration-[var(--obs-accent)] hover:text-[var(--obs-accent)] transition-colors"
                >
                  {authorProfile.contact.email}
                </a>
              </li>
              <li>
                <span className="text-xs uppercase tracking-[0.14em] text-[var(--obs-accent)]">
                  Instagram —{" "}
                </span>
                <a
                  href={authorProfile.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--obs-text)] underline decoration-[var(--obs-border)] underline-offset-4 hover:decoration-[var(--obs-accent)] hover:text-[var(--obs-accent)] transition-colors"
                >
                  {authorProfile.contact.instagramHandle}
                </a>
              </li>
              <li>
                <span className="text-xs uppercase tracking-[0.14em] text-[var(--obs-accent)]">
                  Linktree —{" "}
                </span>
                <a
                  href={authorProfile.contact.linktreeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--obs-text)] underline decoration-[var(--obs-border)] underline-offset-4 hover:decoration-[var(--obs-accent)] hover:text-[var(--obs-accent)] transition-colors"
                >
                  linktr.ee/Kabrawrites
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[var(--obs-border-subtle)] pt-6 text-xs text-[var(--obs-muted)] sm:flex-row sm:items-center">
          <p>&copy; {authorProfile.name}. All Rights Reserved.</p>
          <p>{authorProfile.location}</p>
        </div>
      </div>
    </footer>
  );
}
