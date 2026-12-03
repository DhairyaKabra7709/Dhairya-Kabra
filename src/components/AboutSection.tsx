import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { authorProfile } from "@/data/author";
import { AuthorPortrait } from "./AuthorPortrait";
import { ScrollReveal } from "./ScrollReveal";

const creativeJourney = [
  {
    label: "Creative Leadership",
    heading: "Ink Paradox",
    text: "Founded a school writing club designed to give aspiring young writers a platform to express themselves.",
  },
  {
    label: "Published Novel",
    heading: "My Idiot",
    text: "Introduced Dev Singh Rajput and Avantika Sehrawat, forming the starting point of the Destiny Universe.",
  },
  {
    label: "Published Novel",
    heading: "Destiny: The True Friendship",
    text: "The third title in the established 11-book Destiny Universe lineup.",
  },
  {
    label: "Currently Writing",
    heading: "Written By Her",
    text: "A standalone romantic mystery exploring Kabir and Vrindha Bansal.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[var(--surface-base)] py-20 text-[var(--text-main)] sm:py-24"
    >
      {/* Image 2: About — The Author's Space */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/backgrounds/02-authors-space.jpg"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: "var(--scrim-photo)" }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-16"
          style={{
            background:
              "linear-gradient(to top, var(--surface-wash), transparent)",
          }}
        />
      </div>

      <ScrollReveal className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait Column */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm border border-[var(--border-line)] bg-[var(--surface-card)] p-4 shadow-lg lg:mx-0">
              <AuthorPortrait />
              <div className="mt-3 flex items-center justify-between text-xs text-[var(--text-sub)]">
                <span className="font-medium text-[var(--text-main)]">
                  {authorProfile.name}
                </span>
                <span>{authorProfile.location}</span>
              </div>
            </div>
          </div>

          {/* Personal Biography & Writing Journey inside Liquid Glass Panel */}
          <div className="lg:col-span-7">
            <div className="liquid-glass-panel rounded-2xl p-7 sm:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-brass)]">
                IV · About the Author
              </p>

              <h2 className="mt-2 font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight text-[var(--text-main)] sm:text-5xl">
                {authorProfile.name}
              </h2>

              <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                {authorProfile.identity} · Pen Name: {authorProfile.penName}
              </p>

              <div className="mt-6 space-y-4 text-sm leading-[1.85] text-[var(--text-main)]/90 sm:text-base">
                <p className="editorial-dropcap text-[var(--text-main)]">
                  {authorProfile.fullBio[1]}
                </p>
                <p>{authorProfile.fullBio[3]}</p>
              </div>

              {/* Writing Journey Highlights */}
              <div className="mt-8 border-t border-[var(--border-line)] pt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
                  Writing Journey
                </p>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  {creativeJourney.map((step) => (
                    <div
                      key={step.heading}
                      className="border-l-2 border-[var(--accent-primary)]/50 bg-[var(--surface-inset)] py-2.5 pl-4 pr-3"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                        {step.label}
                      </p>
                      <h3 className="mt-1 font-[family-name:var(--font-serif)] text-xl font-semibold text-[var(--text-main)]">
                        {step.heading}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-sub)]">
                        {step.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="btn-pop-espresso px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em]"
                >
                  <span>Full Biography</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/contact"
                  className="btn-pop-glass px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em]"
                >
                  <span>Correspondence</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
