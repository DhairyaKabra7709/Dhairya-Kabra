import Link from "next/link";
import { authorProfile } from "@/data/author";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-line)] bg-[var(--surface-wash)] text-[var(--text-main)]">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Literary Colophon */}
          <div className="md:col-span-5">
            <p className="font-[family-name:var(--font-serif)] text-3xl font-medium tracking-tight text-[var(--text-main)]">
              {authorProfile.name}
            </p>
            <p className="mt-1.5 text-xs uppercase tracking-[0.18em] text-[var(--accent-brass)]">
              Author &amp; Writer · Pen Name: {authorProfile.penName}
            </p>
            <p className="mt-5 max-w-sm font-[family-name:var(--font-serif)] text-lg italic leading-relaxed text-[var(--text-sub)]">
              &ldquo;{authorProfile.tagline}&rdquo;
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.16em] text-[var(--text-sub)]">
              {authorProfile.location}
            </p>
          </div>

          {/* Index */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--accent-brass)]">
              Index
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-[var(--text-sub)]">
              <li>
                <Link href="/" className="hover:text-[var(--accent-primary)]">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[var(--accent-primary)]"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/books"
                  className="hover:text-[var(--accent-primary)]"
                >
                  Books
                </Link>
              </li>
              <li>
                <Link
                  href="/destiny-universe"
                  className="hover:text-[var(--accent-primary)]"
                >
                  Destiny Universe
                </Link>
              </li>
              <li>
                <Link
                  href="/coming-soon"
                  className="hover:text-[var(--accent-primary)]"
                >
                  Currently Writing
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[var(--accent-primary)]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Correspondence & Links */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--accent-brass)]">
              Correspondence
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[var(--text-sub)]">
              <li>
                <span className="text-xs uppercase tracking-[0.14em] text-[var(--accent-brass)]">
                  Email —{" "}
                </span>
                <a
                  href={`mailto:${authorProfile.contact.email}`}
                  className="text-[var(--text-main)] underline decoration-[var(--border-line)] underline-offset-4 hover:decoration-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  {authorProfile.contact.email}
                </a>
              </li>
              <li>
                <span className="text-xs uppercase tracking-[0.14em] text-[var(--accent-brass)]">
                  Instagram —{" "}
                </span>
                <a
                  href={authorProfile.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--text-main)] underline decoration-[var(--border-line)] underline-offset-4 hover:decoration-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  {authorProfile.contact.instagramHandle}
                </a>
              </li>
              <li>
                <span className="text-xs uppercase tracking-[0.14em] text-[var(--accent-brass)]">
                  Linktree —{" "}
                </span>
                <a
                  href={authorProfile.contact.linktreeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--text-main)] underline decoration-[var(--border-line)] underline-offset-4 hover:decoration-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  linktr.ee/Kabrawrites
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-line)] pt-6 text-xs text-[var(--text-sub)] sm:flex-row sm:items-center">
          <p>&copy; {authorProfile.name}. All Rights Reserved.</p>
          <p>{authorProfile.location}</p>
        </div>
      </div>
    </footer>
  );
}
