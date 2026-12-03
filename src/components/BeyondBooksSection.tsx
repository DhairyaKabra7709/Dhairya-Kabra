import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { creativeProjects } from "@/data/author";

export function BeyondBooksSection() {
  return (
    <section
      id="beyond-books"
      className="border-b border-[var(--border-line)] bg-[var(--surface-base)] py-20 text-[var(--text-main)]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-line)] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--accent-brass)]">
              Fictional Worlds &amp; Upcoming Concepts
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight text-[var(--text-main)]">
              Beyond the Published Books
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-[1.8] text-[var(--text-sub)]">
              Wider creative worlds and unpublished lineup titles within the
              Destiny Universe.
            </p>
          </div>

          <Link
            href="/destiny-universe"
            className="btn-pop-espresso w-fit px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.15em]"
          >
            <span>Explore Destiny Universe</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {creativeProjects.map((project) => (
            <div
              key={project.slug}
              className="border border-[var(--border-line)] bg-[var(--surface-card)] p-7"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
                {project.statusLabel}
              </p>
              <h3 className="mt-3 font-[family-name:var(--font-serif)] text-3xl font-semibold text-[var(--text-main)]">
                {project.title}
              </h3>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[var(--accent-brass)]">
                {project.category}
              </p>
              <p className="mt-4 text-sm leading-[1.8] text-[var(--text-sub)]">
                {project.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
