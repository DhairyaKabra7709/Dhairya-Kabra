import Link from "next/link";
import { Compass, ArrowRight } from "lucide-react";
import { creativeProjects } from "@/data/author";

export function BeyondBooksSection() {
  return (
    <section
      id="beyond-books"
      className="border-b border-[var(--border-color)] bg-[var(--bg-main)] py-16 text-[var(--text-primary)] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-color)] pb-8 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--highlight)]">
              <Compass className="h-4 w-4" />
              <span>Fictional Worlds &amp; Upcoming Concepts</span>
            </div>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Beyond the Published Books
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              An introduction to Dhairya Kabra&apos;s wider creative worlds and
              in-development fiction projects. These concepts are not currently
              published retail releases.
            </p>
          </div>

          <Link
            href="/destiny-universe"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-secondary)] hover:bg-[var(--accent-secondary)] hover:text-[var(--on-secondary)]"
          >
            <span>Explore Destiny Universe</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {creativeProjects.map((project) => (
            <div
              key={project.slug}
              className="editorial-card flex flex-col justify-between rounded-2xl p-7"
            >
              <div>
                <span className="inline-block rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--accent-secondary)]">
                  {project.statusLabel}
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--text-primary)]">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[var(--highlight)]">
                  {project.category}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
