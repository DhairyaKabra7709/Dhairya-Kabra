import type { Metadata } from "next";
import { BooksCatalog } from "@/components/BooksCatalog";
import { BookReviewsSection } from "@/components/BookReviewsSection";
import { BookGallerySection } from "@/components/BookGallerySection";
import { BeyondBooksSection } from "@/components/BeyondBooksSection";
import { authorProfile } from "@/data/author";

export const metadata: Metadata = {
  title: `Books — ${authorProfile.name}`,
  description: `Published novels and upcoming books by ${authorProfile.name}.`,
};

export default function BooksPage() {
  return (
    <>
      <section className="relative -mt-[76px] overflow-hidden border-b border-[var(--obs-border-subtle)] bg-[var(--obs-bg)] pb-14 pt-[124px] text-[var(--obs-text)] sm:pb-16 sm:pt-[144px]">
        {/* Image 3: Books — Subtle Literary Collection Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <img
            src="/images/backgrounds/03-literary-collection.jpg"
            alt=""
            loading="eager"
            style={{ opacity: "var(--obs-photo-opacity)" }}
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{ background: "var(--obs-scrim-side)" }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-16"
            style={{ background: "var(--obs-scrim-fade)" }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="obs-glass max-w-2xl rounded-[22px] p-7 sm:p-9">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--obs-accent)]">
              Complete Bibliography
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-serif)] text-5xl font-medium tracking-tight text-[var(--obs-text)] sm:text-6xl">
              Works by {authorProfile.name}
            </h1>
            <p className="mt-3 text-sm leading-[1.8] text-[var(--obs-muted)] sm:text-base">
              Published editions, retail listings, and upcoming manuscripts in
              progress.
            </p>
          </div>
        </div>
      </section>

      <BooksCatalog showBannerImage={false} />
      <BookReviewsSection />
      <BookGallerySection />
      <BeyondBooksSection />
    </>
  );
}
