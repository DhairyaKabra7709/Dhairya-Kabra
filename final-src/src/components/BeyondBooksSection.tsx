import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { creativeProjects } from "@/data/author";

export function BeyondBooksSection() {
  return (
    <section
      id="beyond-books"
      className="relative border-b border-[var(--obs-border-subtle)] bg-[var(--obs-bg)] py-20 text-[var(--obs-text)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 bottom-10 h-60 -z-0 rounded-full bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(124,117,152,0.10),transparent_74%)] blur-2xl"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--obs-border-subtle)] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--obs-accent)]">
              Fictional Worlds &amp; Upcoming Concepts
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-4xl font-medium tracking-tight text-[var(--obs-text)]">
              Beyond the Published Books
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-[1.8] text-[var(--obs-muted)]">
              Wider creative worlds and unpublished lineup titles within the
              Destiny Universe.
            </p>
          </div>

          <Link
            href="/destiny-universe"
            className="obs-btn-primary w-fit px-6 py-2.5 text-xs uppercase tracking-[0.14em]"
          >
            <span>Explore Destiny Universe</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {creativeProjects.map((project) => (
            <div
              key={project.slug}
              className="obs-glass-card rounded-[20px] p-7"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--obs-accent)]">
                {project.statusLabel}
              </p>
              <h3 className="mt-3 font-[family-name:var(--font-serif)] text-3xl font-medium text-[var(--obs-text)]">
                {project.title}
              </h3>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[var(--obs-muted)]">
                {project.category}
              </p>
              <p className="mt-4 text-sm leading-[1.8] text-[var(--obs-muted)]">
                {project.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
