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
    <section className="relative -mt-[76px] overflow-hidden bg-[var(--surface-base)] pb-20 pt-[124px] text-[var(--text-main)] sm:pb-24 sm:pt-[144px]">
      {/* Image 6: Contact — A Personal Note */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src="/images/backgrounds/06-personal-note.jpg"
          alt=""
          loading="eager"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, var(--scrim-photo-strong) 0%, var(--scrim-photo) 52%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-16"
          style={{
            background:
              "linear-gradient(to top, var(--surface-wash), transparent)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="liquid-glass-panel rounded-2xl p-7 sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-brass)]">
                Correspondence
              </p>
              <h1 className="mt-2 font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight text-[var(--text-main)] sm:text-5xl">
                Contact {authorProfile.name}
              </h1>
              <p className="mt-4 text-sm leading-[1.85] text-[var(--text-main)]/85 sm:text-base">
                For reader letters, book purchase assistance, publicity
                requests, or literary collaborations, write directly below.
              </p>

              <div className="mt-6 border-t border-[var(--border-line)] pt-5">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
                  Enquiry Areas
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-[var(--text-main)]/90">
                  {authorProfile.contact.purposes.map((purpose) => (
                    <li key={purpose} className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                      <span>{purpose}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <dl className="mt-7 space-y-4 border-t border-[var(--border-line)] pt-5 text-sm">
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-brass)]">
                    Public Author Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${authorProfile.contact.email}`}
                      className="inline-flex items-center gap-2 font-semibold text-[var(--text-main)] underline decoration-[var(--accent-brass-line)] underline-offset-4 hover:text-[var(--accent-primary)]"
                    >
                      <Mail className="h-4 w-4 text-[var(--accent-primary)]" />
                      <span>{authorProfile.contact.email}</span>
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-brass)]">
                    Instagram
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={authorProfile.contact.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-pop-glass px-4 py-1.5 text-xs font-semibold"
                    >
                      <span>{authorProfile.contact.instagramHandle}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-brass)]">
                    Linktree — All Social Links
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={authorProfile.contact.linktreeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-pop-glass px-4 py-1.5 text-xs font-semibold"
                    >
                      <span>linktr.ee/Kabrawrites</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </dd>
                </div>

                <div className="border-t border-[var(--border-line)] pt-3">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-brass)]">
                    Literary Representation
                  </dt>
                  <dd className="mt-1 text-xs text-[var(--text-sub)]">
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
