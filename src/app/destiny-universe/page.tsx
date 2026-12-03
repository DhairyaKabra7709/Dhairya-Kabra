import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Users, Layers } from "lucide-react";
import { authorProfile, books, destinyUniverse } from "@/data/author";
import { BookCover } from "@/components/BookCover";

export const metadata: Metadata = {
  title: `The Destiny Universe — ${authorProfile.name}`,
  description:
    "The Destiny Universe is an interconnected collection of 11 books created by Indian author Dhairya Kabra.",
};

export default function DestinyUniversePage() {
  const listedUniverseBooks = books.filter(
    (b) => b.series === "Destiny Universe"
  );

  return (
    <>
      {/* Hero Banner */}
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-main)] py-16 text-[var(--text-primary)] sm:py-22">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--highlight)]">
            {destinyUniverse.officialConcept}
          </p>

          <h1 className="mt-3 font-[family-name:var(--font-display)] text-5xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-6xl">
            {destinyUniverse.name}
          </h1>

          <p className="mt-4 font-[family-name:var(--font-serif)] text-xl italic text-[var(--accent-primary)]">
            &ldquo;{destinyUniverse.oneLiner}&rdquo;
          </p>

          <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
            {destinyUniverse.simpleSummary.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Core Themes */}
          <div className="mt-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--highlight)]">
              Core Themes Explored Across the 11 Books
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {destinyUniverse.themes.map((theme) => (
                <span
                  key={theme}
                  className="rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                >
                  {theme}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Characters & Storyline Transition */}
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)] py-16 text-[var(--text-primary)] sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
            <Users className="h-4 w-4" />
            <span>Central Characters &amp; Focus Transition</span>
          </div>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-semibold text-[var(--text-primary)]">
            Key Figures in the Universe
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            The Destiny Universe begins with Dev Singh Rajput and Avantika
            Sehrawat before transitioning its central character focus to AAR
            beginning in <em>A Letter to Her</em>.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {destinyUniverse.characters.map((char) => (
              <div key={char.name} className="editorial-card rounded-2xl p-6 sm:p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--accent-secondary)]">
                  {char.introducedIn}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--text-primary)]">
                  {char.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[var(--accent-primary)]">
                  {char.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {char.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete 11-Book Lineup */}
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-main)] py-16 text-[var(--text-primary)] sm:py-22">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-color)] pb-8 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--highlight)]">
                <Layers className="h-4 w-4" />
                <span>Established 11-Title Collection</span>
              </div>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-semibold text-[var(--text-primary)] sm:text-5xl">
                The 11 Books of the Destiny Universe
              </h2>
            </div>
          </div>

          <p className="mt-5 max-w-3xl text-xs leading-relaxed text-[var(--text-secondary)]">
            {destinyUniverse.timelineNote}
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {destinyUniverse.lineup.map((entry) => {
              const isAvailable =
                entry.status === "Published" ||
                entry.status === "Retail listings supplied";
              return (
                <div
                  key={entry.number}
                  className="editorial-card flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--highlight)]">
                        Book {entry.number}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                          entry.status === "Published"
                            ? "bg-[var(--accent-secondary)] text-[var(--on-secondary)]"
                            : entry.status === "Retail listings supplied"
                              ? "bg-[var(--accent-primary)] text-[var(--on-accent)]"
                              : "border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
                        }`}
                      >
                        {isAvailable ? entry.status : "Unpublished Lineup"}
                      </span>
                    </div>

                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--text-primary)]">
                      {entry.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {entry.description}
                    </p>
                  </div>

                  {entry.href && (
                    <div className="mt-5 border-t border-[var(--border-color)] pt-4">
                      <Link
                        href={entry.href}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)] underline decoration-[var(--accent-primary)] underline-offset-4 hover:text-[var(--accent-primary)]"
                      >
                        <span>View Book &amp; Retailers</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Currently Listed Destiny Universe Editions */}
      {listedUniverseBooks.length > 0 && (
        <section className="bg-[var(--bg-secondary)] py-16 text-[var(--text-primary)] sm:py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--highlight)]">
              <BookOpen className="h-4 w-4" />
              <span>Available Editions</span>
            </div>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
              Explore Listed Destiny Universe Titles
            </h2>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {listedUniverseBooks.map((book) => (
                <div
                  key={book.slug}
                  className="editorial-card flex flex-col gap-6 rounded-2xl p-6 sm:flex-row sm:items-center"
                >
                  <div className="mx-auto w-36 shrink-0 sm:mx-0">
                    <Link href={`/books/${book.slug}`}>
                      <BookCover book={book} size="sm" />
                    </Link>
                  </div>
                  <div>
                    <span className="inline-block rounded-full bg-[var(--accent-secondary)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--on-secondary)]">
                      {book.status}
                    </span>
                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--text-primary)]">
                      {book.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {book.description[0]}
                    </p>
                    <Link
                      href={`/books/${book.slug}`}
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-5 py-2 text-xs font-semibold uppercase tracking-[0.13em] text-[var(--on-accent)] hover:bg-[var(--accent-primary-hover)]"
                    >
                      <span>View Book Page</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
