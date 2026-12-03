import type { Metadata } from "next";
import { BooksCatalog } from "@/components/BooksCatalog";
import { BeyondBooksSection } from "@/components/BeyondBooksSection";
import { authorProfile } from "@/data/author";

export const metadata: Metadata = {
  title: `Books — ${authorProfile.name}`,
  description: `Published novels and upcoming books by ${authorProfile.name}.`,
};

export default function BooksPage() {
  return (
    <>
      <section className="relative -mt-[76px] overflow-hidden border-b border-[var(--border-line)] bg-[var(--surface-base)] pb-14 pt-[124px] text-[var(--text-main)] sm:pb-16 sm:pt-[144px]">
        {/* Image 3: Books — A Literary Collection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <img
            src="/images/backgrounds/03-literary-collection.jpg"
            alt=""
            loading="eager"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, var(--scrim-photo-strong) 0%, var(--scrim-photo) 52%, transparent 100%)",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-12"
            style={{
              background:
                "linear-gradient(to top, var(--surface-card), transparent)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          <div className="liquid-glass-panel max-w-2xl rounded-2xl p-7 sm:p-9">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-brass)]">
              Complete Bibliography
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-serif)] text-5xl font-semibold tracking-tight text-[var(--text-main)] sm:text-6xl">
              Works by {authorProfile.name}
            </h1>
            <p className="mt-3 text-sm leading-[1.8] text-[var(--text-main)]/85 sm:text-base">
              Published editions, retail listings, and upcoming manuscripts in
              progress.
            </p>
          </div>
        </div>
      </section>

      <BooksCatalog showBannerImage={false} />
      <BeyondBooksSection />
    </>
  );
}
