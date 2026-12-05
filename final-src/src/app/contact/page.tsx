import type { Metadata } from "next";
import { Mail, ExternalLink } from "lucide-react";
import { authorProfile } from "@/data/author";
import { ContactFormClient } from "@/components/ContactFormClient";

export const metadata: Metadata = {
  title: `Contact — ${authorProfile.name}`,
  description: `Reach ${authorProfile.name} for reader enquiries, book purchase assistance, media, publicity, and literary collaborations.`,
};

export default function ContactPage() {
  return (
    <section className="relative -mt-[76px] overflow-hidden bg-[var(--obs-bg)] pb-20 pt-[124px] text-[var(--obs-text)] sm:pb-24 sm:pt-[144px]">
      {/* Image 6: Contact — Subtle Personal Note Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src="/images/backgrounds/06-personal-note.jpg"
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
          className="absolute inset-x-0 bottom-0 h-20"
          style={{ background: "var(--obs-scrim-fade)" }}
        />
        <div className="absolute right-[18%] top-[34%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(124,117,152,0.16),rgba(200,174,130,0.08)_55%,transparent_75%)] blur-2xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="obs-glass rounded-[22px] p-7 sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--obs-accent)]">
                Correspondence
              </p>
              <h1 className="mt-2 font-[family-name:var(--font-serif)] text-4xl font-medium tracking-tight text-[var(--obs-text)] sm:text-5xl">
                Contact {authorProfile.name}
              </h1>
              <p className="mt-4 text-sm leading-[1.85] text-[var(--obs-muted)] sm:text-base">
                For reader letters, book purchase assistance, publicity
                requests, or literary collaborations, write directly below.
              </p>

              <div className="mt-6 border-t border-[var(--obs-border-subtle)] pt-5">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--obs-accent)]">
                  Enquiry Areas
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-[var(--obs-text)]">
                  {authorProfile.contact.purposes.map((purpose) => (
                    <li key={purpose} className="flex items-center gap-3">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[var(--obs-accent)]"
                        aria-hidden="true"
                      />
                      <span>{purpose}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <dl className="mt-7 space-y-4 border-t border-[var(--obs-border-subtle)] pt-5 text-sm">
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--obs-accent)]">
                    Public Author Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${authorProfile.contact.email}`}
                      className="inline-flex items-center gap-2 font-semibold text-[var(--obs-text)] underline decoration-[var(--obs-accent)]/45 underline-offset-4 hover:text-[var(--obs-accent)] transition-colors"
                    >
                      <Mail className="h-4 w-4 text-[var(--obs-accent)]" aria-hidden="true" />
                      <span>{authorProfile.contact.email}</span>
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--obs-accent)]">
                    Instagram
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={authorProfile.contact.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="obs-btn-secondary !min-h-[38px] px-4 py-1.5 text-xs"
                    >
                      <span>{authorProfile.contact.instagramHandle}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--obs-accent)]">
                    Linktree — All Social Links
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={authorProfile.contact.linktreeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="obs-btn-secondary !min-h-[38px] px-4 py-1.5 text-xs"
                    >
                      <span>linktr.ee/Kabrawrites</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>

                <div className="border-t border-[var(--obs-border-subtle)] pt-3">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--obs-accent)]">
                    Literary Representation
                  </dt>
                  <dd className="mt-1 text-xs text-[var(--obs-muted)]">
                    {authorProfile.contact.literaryAgent}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactFormClient />
          </div>
        </div>
      </div>
    </section>
  );
}
