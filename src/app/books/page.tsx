import type { Metadata } from "next";
import { BooksCatalog } from "@/components/BooksCatalog";
import { BeyondBooksSection } from "@/components/BeyondBooksSection";
import { authorProfile } from "@/data/author";

export const metadata: Metadata = {
  title: `Books — ${authorProfile.name}`,
  description: `Published novels, retail listings, and upcoming books by ${authorProfile.name}.`,
};

export default function BooksPage() {
  return (
    <>
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-main)] py-14 text-[var(--text-primary)] sm:py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--highlight)]">
            Bibliography
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Books by {authorProfile.name}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
            Explore published novels, supplied retail listings, and upcoming
            works currently in progress.
          </p>
        </div>
      </section>

      <BooksCatalog />
      <BeyondBooksSection />
    </>
  );
}
