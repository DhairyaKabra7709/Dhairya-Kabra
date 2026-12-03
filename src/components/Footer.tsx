import Link from "next/link";
import { authorProfile } from "@/data/author";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Author Identity */}
          <div className="md:col-span-5">
            <p className="font-[family-name:var(--font-display)] text-2xl font-semibold uppercase tracking-[0.08em] text-[var(--text-primary)]">
              {authorProfile.name}
            </p>
            <p className="mt-2 text-sm tracking-wide text-[var(--text-secondary)]">
              Author | Novelist | Storyteller
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[var(--highlight)]">
              {authorProfile.location}
            </p>
            <p className="mt-4 max-w-sm font-[family-name:var(--font-serif)] text-sm italic text-[var(--text-secondary)]">
              &ldquo;{authorProfile.tagline}&rdquo;
            </p>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--highlight)]">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href="/" className="hover:text-[var(--text-primary)]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[var(--text-primary)]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/books" className="hover:text-[var(--text-primary)]">
                  Books
                </Link>
              </li>
              <li>
                <Link
                  href="/coming-soon"
                  className="hover:text-[var(--text-primary)]"
                >
                  Coming Soon
                </Link>
              </li>
              <li>
                <Link
                  href="/destiny-universe"
                  className="hover:text-[var(--text-primary)]"
                >
                  Destiny Universe
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[var(--text-primary)]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Socials */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--highlight)]">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[var(--text-secondary)]">
              <li>
                <span className="text-xs uppercase tracking-[0.12em]">
                  Instagram:{" "}
                </span>
                <a
                  href={authorProfile.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--text-primary)] underline decoration-[var(--accent-primary)] underline-offset-4 hover:text-[var(--accent-primary)]"
                >
                  {authorProfile.contact.instagramHandle}
                </a>
              </li>
              <li>
                <span className="text-xs uppercase tracking-[0.12em]">
                  All Links:{" "}
                </span>
                <a
                  href={authorProfile.contact.linktreeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--text-primary)] underline decoration-[var(--accent-primary)] underline-offset-4 hover:text-[var(--accent-primary)]"
                >
                  linktr.ee/Kabrawrites
                </a>
              </li>
              <li>
                <span className="text-xs uppercase tracking-[0.12em]">
                  Email:{" "}
                </span>
                <a
                  href={`mailto:${authorProfile.contact.email}`}
                  className="text-[var(--text-primary)] underline decoration-[var(--accent-primary)] underline-offset-4 hover:text-[var(--accent-primary)]"
                >
                  {authorProfile.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-color)] pt-6 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center">
          <p>&copy; {authorProfile.name}. All Rights Reserved.</p>
          <p>{authorProfile.location}</p>
        </div>
      </div>
    </footer>
  );
}
