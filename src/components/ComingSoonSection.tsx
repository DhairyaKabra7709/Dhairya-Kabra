import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { books } from "@/data/author";
import { BookCover } from "./BookCover";
import { ScrollReveal } from "./ScrollReveal";

export function ComingSoonSection() {
  const upcoming = books.find(
    (b) => b.status === "Coming Soon / Work in Progress"
  );

  if (!upcoming) return null;

  return (
    <section
      id="coming-soon"
      className="relative overflow-hidden border-b border-[#D9D0C3] bg-[#29231F] py-20 text-[#F4EFE6] sm:py-24"
    >
      {/* Image 5: Written By Her — Mystery and Romance (Clear evening lamp photo) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/backgrounds/05-written-by-her.jpg"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#29231F]/35 lg:bg-gradient-to-l lg:from-[#29231F]/48 lg:via-[#29231F]/28 lg:to-transparent" />
      </div>

      <ScrollReveal className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <div className="liquid-glass-dark grid items-center gap-10 rounded-2xl p-7 sm:p-11 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="mx-auto w-48 lg:mx-0 lg:w-full lg:max-w-[230px]">
              <Link href={`/books/${upcoming.slug}`}>
                <BookCover book={upcoming} size="lg" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D9C29C]">
              III · Currently Writing
            </p>

            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-4xl font-semibold text-[#F4EFE6] sm:text-5xl">
              {upcoming.title}
            </h2>

            <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#D9D0C3]">
              {upcoming.genre} · {upcoming.series} · Coming Soon
            </p>

            <blockquote className="mt-6 border-l-2 border-[#B49A72] pl-5 font-[family-name:var(--font-serif)] text-xl italic leading-relaxed text-[#F4EFE6]">
              &ldquo;{upcoming.description[0]}&rdquo;
            </blockquote>

            <div className="mt-5 max-w-2xl space-y-3 text-sm leading-[1.8] text-[#F4EFE6]/90 sm:text-base">
              <p>{upcoming.description[1]}</p>
              <p>{upcoming.description[2]}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href={`/books/${upcoming.slug}`}
                className="btn-pop-glass px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em]"
              >
                <span>Read Premise &amp; Notes</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <span className="text-xs uppercase tracking-[0.16em] text-[#D9D0C3]">
                Publication Date &amp; ISBN: Not announced
              </span>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
