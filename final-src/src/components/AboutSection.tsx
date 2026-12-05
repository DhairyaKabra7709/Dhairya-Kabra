import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { authorProfile } from "@/data/author";
import { AuthorPortrait } from "./AuthorPortrait";
import { ScrollReveal } from "./ScrollReveal";
import { ScrollParallax } from "./ScrollParallax";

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
      className="relative overflow-hidden bg-[var(--obs-bg)] py-20 text-[var(--obs-text)] sm:py-24"
    >
      {/* Image 2: Subtle Author's Space Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <ScrollParallax speed={22} scale={1.06} className="h-full w-full">
          <img
            src="/images/backgrounds/02-authors-space.jpg"
            alt=""
            loading="lazy"
            style={{ opacity: "var(--obs-photo-opacity)" }}
            className="h-full w-full object-cover object-center"
          />
        </ScrollParallax>
        <div
          className="absolute inset-0"
          style={{ background: "var(--obs-scrim-vert)" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait Column — Clean Circular Medallion with Subtle Ambient Glow */}
          <ScrollReveal variant="scale-in" delay={50} className="lg:col-span-5 min-w-0">
            <ScrollParallax speed={-14} scale={1}>
              <div className="relative mx-auto max-w-[340px] sm:max-w-[380px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_46%,rgba(200,174,130,0.18),rgba(124,117,152,0.12)_52%,transparent_74%)] blur-2xl"
                />
                <AuthorPortrait />
                <div className="mt-5 flex items-center justify-center gap-3 text-xs text-[var(--obs-muted)]">
                  <span className="font-medium text-[var(--obs-text)]">
                    {authorProfile.name}
                  </span>
                  <span className="text-[var(--obs-accent)]" aria-hidden="true">
                    ·
                  </span>
                  <span>{authorProfile.location}</span>
                </div>
              </div>
            </ScrollParallax>
          </ScrollReveal>

          {/* Personal Biography & Writing Journey inside Crystal Glass Panel */}
          <ScrollReveal variant="fade-right" delay={120} className="lg:col-span-7 min-w-0">
            <div className="obs-glass rounded-[22px] p-7 sm:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--obs-accent)]">
                IV · About the Author
              </p>

              <h2 className="mt-2 font-[family-name:var(--font-serif)] text-4xl font-medium tracking-tight text-[var(--obs-text)] sm:text-5xl">
                {authorProfile.name}
              </h2>

              <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[var(--obs-accent)]">
                {authorProfile.identity} · Pen Name: {authorProfile.penName}
              </p>

              <div className="mt-6 space-y-4 text-sm leading-[1.85] text-[var(--obs-muted)] sm:text-base">
                <p className="editorial-dropcap text-[var(--obs-text)]">
                  {authorProfile.fullBio[1]}
                </p>
                <p>{authorProfile.fullBio[3]}</p>
              </div>

              {/* Writing Journey Highlights */}
              <div className="mt-8 border-t border-[var(--obs-border-subtle)] pt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--obs-accent)]">
                  Writing Journey
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {creativeJourney.map((step, idx) => (
                    <ScrollReveal
                      key={step.heading}
                      variant="fade-up"
                      delay={idx * 90}
                      className="h-full"
                    >
                      <div className="obs-glass-card h-full rounded-2xl p-4">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--obs-accent)]">
                          {step.label}
                        </p>
                        <h3 className="mt-1 font-[family-name:var(--font-serif)] text-xl font-medium text-[var(--obs-text)]">
                          {step.heading}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--obs-muted)]">
                          {step.text}
                        </p>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="obs-btn-primary px-6 py-3 text-xs uppercase tracking-[0.14em]"
                >
                  <span>Full Biography</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="obs-btn-secondary px-6 py-3 text-xs uppercase tracking-[0.14em]"
                >
                  <span>Correspondence</span>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
