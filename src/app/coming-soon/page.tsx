import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { authorProfile, books } from "@/data/author";
import { BookCover } from "@/components/BookCover";
import { BeyondBooksSection } from "@/components/BeyondBooksSection";

export const metadata: Metadata = {
  title: `Currently Writing — ${authorProfile.name}`,
  description: `Upcoming novels and creative works in progress by ${authorProfile.name}.`,
};

export default function ComingSoonPage() {
  const upcomingBook = books.find(
    (b) => b.status === "Coming Soon / Work in Progress"
  );

  return (
    <>
      <section className="relative -mt-[76px] overflow-hidden border-b border-[#D9D0C3] bg-[#29231F] pb-20 pt-[124px] text-[#F4EFE6] sm:pb-24 sm:pt-[144px]">
        {/* Image 5: Written By Her — Mystery and Romance (Clear evening lamp photo) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <img
            src="/images/backgrounds/05-written-by-her.jpg"
            alt=""
            loading="eager"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#29231F]/35 lg:bg-gradient-to-l lg:from-[#29231F]/48 lg:via-[#29231F]/28 lg:to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-8 inline-block rounded-2xl bg-[#29231F]/65 px-6 py-4 backdrop-blur-md border border-[#F4EFE6]/20">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D9C29C]">
              Currently Writing · Forthcoming
            </p>
            <h1 className="mt-1 font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight text-[#F4EFE6] sm:text-5xl">
              Works in Progress
            </h1>
          </div>

          {upcomingBook && (
            <div className="liquid-glass-dark grid items-center gap-10 rounded-2xl p-8 sm:p-11 lg:grid-cols-12">
              <div className="mx-auto w-52 lg:col-span-4 lg:w-full lg:max-w-[240px]">
                <BookCover book={upcomingBook} size="lg" />
              </div>

              <div className="lg:col-span-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D9C29C]">
                  {upcomingBook.genre} · {upcomingBook.series} · Coming Soon
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-serif)] text-4xl font-semibold text-[#F4EFE6] sm:text-5xl">
                  {upcomingBook.title}
                </h2>
                <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#D9D0C3]">
                  Status: Currently Writing / Editing
                </p>

                <div className="mt-6 space-y-4 text-sm leading-[1.85] text-[#F4EFE6]/90 sm:text-base">
                  {upcomingBook.description.map((p, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === 0
                          ? "font-[family-name:var(--font-serif)] text-xl italic text-[#F4EFE6]"
                          : undefined
                      }
                    >
                      {p}
                    </p>
                  ))}
                </div>

                <div className="mt-8 grid gap-4 border-y border-[#D9D0C3]/30 py-5 text-xs sm:grid-cols-3">
                  {upcomingBook.identifiers.map((item) => (
                    <div key={item.label}>
                      <p className="uppercase tracking-[0.14em] text-[#D9C29C]">
                        {item.label}
                      </p>
                      <p className="mt-1 font-medium text-[#F4EFE6]">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href={`/books/${upcomingBook.slug}`}
                    className="btn-pop-glass px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em]"
                  >
                    <span>Edition Notes</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/contact"
                    className="btn-pop-burgundy px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em]"
                  >
                    <span>Correspondence</span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <BeyondBooksSection />
    </>
  );
}
