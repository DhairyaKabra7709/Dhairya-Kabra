"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { authorProfile } from "@/data/author";

export function ContactFormClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [purpose, setPurpose] = useState(authorProfile.contact.purposes[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please enter your name, email address, and message.");
      return;
    }
    setError("");
    const subject = encodeURIComponent(`[${purpose}] Message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPurpose: ${purpose}\n\n${message}`
    );
    window.location.href = `mailto:${authorProfile.contact.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="liquid-glass-panel rounded-2xl p-8 text-center text-[var(--text-main)]">
        <CheckCircle2 className="mx-auto h-8 w-8 text-[var(--accent-primary)]" />
        <h3 className="mt-3 font-[family-name:var(--font-serif)] text-3xl font-semibold">
          Email Draft Opened
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-sub)]">
          Your mail application has been prompted to send your message to{" "}
          <span className="font-semibold text-[var(--text-main)]">
            {authorProfile.contact.email}
          </span>
          . If it did not open automatically, write directly to{" "}
          <a
            href={`mailto:${authorProfile.contact.email}`}
            className="font-semibold text-[var(--accent-primary)] underline underline-offset-4"
          >
            {authorProfile.contact.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="btn-pop-glass mt-6 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em]"
        >
          Send Another Note
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="liquid-glass-panel space-y-5 rounded-2xl p-7 text-[var(--text-main)] sm:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-sub)]"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="mt-2 w-full rounded-xl border border-[var(--border-line)] bg-[var(--surface-inset)] px-4 py-2.5 text-sm text-[var(--text-main)] placeholder:text-[var(--text-sub)]/60 focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-sub)]"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-2 w-full rounded-xl border border-[var(--border-line)] bg-[var(--surface-inset)] px-4 py-2.5 text-sm text-[var(--text-main)] placeholder:text-[var(--text-sub)]/60 focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-purpose"
          className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-sub)]"
        >
          Enquiry Type
        </label>
        <select
          id="contact-purpose"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          className="mt-2 w-full rounded-xl border border-[var(--border-line)] bg-[var(--surface-inset)] px-4 py-2.5 text-sm text-[var(--text-main)] focus:border-[var(--accent-primary)] focus:outline-none"
        >
          {authorProfile.contact.purposes.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-sub)]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message for Dhairya Kabra..."
          className="mt-2 w-full rounded-xl border border-[var(--border-line)] bg-[var(--surface-inset)] px-4 py-2.5 text-sm text-[var(--text-main)] placeholder:text-[var(--text-sub)]/60 focus:border-[var(--accent-primary)] focus:outline-none"
        />
      </div>

      {error && (
        <p className="text-sm font-semibold text-[var(--accent-primary)]" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="btn-pop-burgundy px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em]"
      >
        <Send className="h-3.5 w-3.5" />
        <span>Send Correspondence</span>
      </button>
    </form>
  );
}
