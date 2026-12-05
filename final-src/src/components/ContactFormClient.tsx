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
      <div className="obs-glass obs-animate-panel rounded-[22px] p-8 text-center text-[var(--obs-text)]">
        <CheckCircle2
          className="mx-auto h-8 w-8 text-[var(--obs-accent)]"
          aria-hidden="true"
        />
        <h3 className="mt-3 font-[family-name:var(--font-serif)] text-3xl font-medium">
          Email Draft Opened
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--obs-muted)]">
          Your mail application has been prompted to send your message to{" "}
          <span className="font-semibold text-[var(--obs-text)]">
            {authorProfile.contact.email}
          </span>
          . If it did not open automatically, write directly to{" "}
          <a
            href={`mailto:${authorProfile.contact.email}`}
            className="font-semibold text-[var(--obs-accent)] underline decoration-[var(--obs-accent)]/50 underline-offset-4 hover:text-[var(--obs-accent-hover)]"
          >
            {authorProfile.contact.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="obs-btn-secondary mt-6 px-6 py-2.5 text-xs uppercase tracking-[0.14em]"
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
      className="obs-glass space-y-5 rounded-[22px] p-7 text-[var(--obs-text)] sm:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--obs-label)] mb-2"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="obs-input px-4 py-2.5"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--obs-label)] mb-2"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="obs-input px-4 py-2.5"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-purpose"
          className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--obs-label)] mb-2"
        >
          Enquiry Type
        </label>
        <select
          id="contact-purpose"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          className="obs-input px-4 py-2.5 cursor-pointer"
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
          className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--obs-label)] mb-2"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message for Dhairya Kabra..."
          className="obs-input min-h-[132px] px-4 py-3"
        />
      </div>

      {error && (
        <p
          role="alert"
          style={{
            backgroundColor: "var(--obs-error-bg)",
            borderColor: "var(--obs-error-border)",
            color: "var(--obs-error-text)",
          }}
          className="rounded-xl border px-4 py-2.5 text-sm font-medium"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        className="obs-btn-primary px-7 py-3.5 text-xs uppercase tracking-[0.14em]"
      >
        <Send className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Send Correspondence</span>
      </button>
    </form>
  );
}
