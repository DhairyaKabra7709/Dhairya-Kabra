import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { authorProfile, books } from "@/data/author";
import { BookCover } from "@/components/BookCover";
import { BeyondBooksSection } from "@/components/BeyondBooksSection";

export const metadata: Metadata = {
  title: `Coming Soon — ${authorProfile.name}`,
  description: `Upcoming novels and creative works in progress by ${authorProfile.name}.`,
};

export default function ComingSoonPage() {
  const upcomingBook = books.find(
    (b) => b.status === "Coming Soon / Work in Progress"
  );

  return (
    <>
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)] py-16 text-[var(--text-primary)] sm:py-22">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--on-accent)]">
            <Clock className="h-3.5 w-3.5" />
            <span>Coming Soon / Work in Progress</span>
          </div>

          <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Upcoming Releases
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
            Stories currently being written and edited by {authorProfile.name}.
          </p>

          {upcomingBook && (
            <div className="editorial-card mt-12 grid items-center gap-10 rounded-2xl p-7 sm:p-10 lg:grid-cols-12">
              <div className="mx-auto w-56 lg:col-span-4 lg:w-full lg:max-w-[260px]">
                <BookCover book={upcomingBook} size="lg" />
              </div>

              <div className="lg:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--highlight)]">
                  {upcomingBook.genre} · {upcomingBook.series}
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-semibold text-[var(--text-primary)] sm:text-5xl">
                  {upcomingBook.title}
                </h2>
                <p className="mt-2 text-xs uppercase tracking-[0.15em] text-[var(--accent-secondary)]">
                  Status: Currently Writing / Editing · Release: Coming Soon
                </p>

                <div className="mt-6 space-y-4 font-[family-name:var(--font-serif)] text-base leading-[1.8] text-[var(--text-primary)]">
                  {upcomingBook.description.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div className="mt-7 grid gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-5 text-xs sm:grid-cols-3">
                  {upcomingBook.identifiers.map((item) => (
                    <div key={item.label}>
                      <p className="uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                        {item.label}
                      </p>
                      <p className="mt-1 font-medium text-[var(--text-primary)]">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-4">
                  <Link
                    href={`/books/${upcomingBook.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--on-accent)] hover:bg-[var(--accent-primary-hover)]"
                  >
                    <span>View Book Page</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)] hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)]"
                  >
                    <span>Reader &amp; Press Enquiries</span>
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
