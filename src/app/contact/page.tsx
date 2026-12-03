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
    <section className="bg-[var(--bg-main)] py-14 text-[var(--text-primary)] sm:py-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--highlight)]">
              Get in Touch
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-display)] text-5xl font-semibold tracking-tight text-[var(--text-primary)]">
              Contact {authorProfile.name}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Whether you are a reader sharing thoughts on a story, need help
              finding a copy, or are reaching out for publicity or creative
              collaborations, feel free to write directly.
            </p>

            {/* Enquiry Categories */}
            <div className="editorial-card mt-7 rounded-2xl p-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
                Contact Purposes
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                {authorProfile.contact.purposes.map((purpose) => (
                  <li key={purpose} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--highlight)]" />
                    <span>{purpose}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Channels */}
            <dl className="mt-7 space-y-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 text-sm text-[var(--text-primary)]">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--highlight)]">
                  Public Author Email
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${authorProfile.contact.email}`}
                    className="inline-flex items-center gap-2 font-medium text-[var(--text-primary)] underline decoration-[var(--accent-primary)] underline-offset-4 hover:text-[var(--accent-primary)]"
                  >
                    <Mail className="h-4 w-4 text-[var(--accent-primary)]" />
                    <span>{authorProfile.contact.email}</span>
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--highlight)]">
                  Instagram
                </dt>
                <dd className="mt-1">
                  <a
                    href={authorProfile.contact.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--text-primary)] underline decoration-[var(--accent-primary)] underline-offset-4 hover:text-[var(--accent-primary)]"
                  >
                    <span>{authorProfile.contact.instagramHandle}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--highlight)]">
                  Linktree — All Social Links
                </dt>
                <dd className="mt-1">
                  <a
                    href={authorProfile.contact.linktreeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--text-primary)] underline decoration-[var(--accent-primary)] underline-offset-4 hover:text-[var(--accent-primary)]"
                  >
                    <span>linktr.ee/Kabrawrites</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </dd>
              </div>

              <div className="border-t border-[var(--border-color)] pt-3">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--highlight)]">
                  Literary Agent
                </dt>
                <dd className="mt-1 text-xs text-[var(--text-secondary)]">
                  {authorProfile.contact.literaryAgent}
                </dd>
              </div>
            </dl>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <ContactFormClient />
          </div>
        </div>
      </div>
    </section>
  );
}
