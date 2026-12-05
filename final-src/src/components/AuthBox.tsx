"use client";

import { useEffect, useState } from "react";
import { KeyRound, LogOut, Mail, ShieldCheck, UserCheck } from "lucide-react";
import type { PublicSessionUser } from "@/lib/auth";

export function AuthBox({
  user,
  emailConfigured,
  ownerEmailHint,
  mode = "reader",
  onAuthChange,
}: {
  user: PublicSessionUser | null;
  emailConfigured: boolean;
  ownerEmailHint: string;
  mode?: "reader" | "owner";
  onAuthChange: (nextUser: PublicSessionUser | null) => void;
}) {
  const [tab, setTab] = useState<"reader" | "owner">(mode);
  const [email, setEmail] = useState(
    mode === "owner" ? ownerEmailHint : ""
  );
  const [displayName, setDisplayName] = useState("");
  const [code, setCode] = useState("");
  const [passcode, setPasscode] = useState("");
  const [codeRequested, setCodeRequested] = useState(false);
  const [localDemoCode, setLocalDemoCode] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{
    type: "idle" | "info" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  const activeTab = mode === "owner" ? "owner" : tab;

  useEffect(() => {
    if (activeTab === "owner" && ownerEmailHint) {
      setEmail((prev) => (prev.trim() ? prev : ownerEmailHint));
    }
  }, [activeTab, ownerEmailHint]);

  async function handleRequestCode(e: React.FormEvent) {
    e.preventDefault();
    const cleanName = displayName.trim();
    const cleanEmail = email.trim();

    if (cleanName.length < 2 || cleanName.length > 60) {
      setNotice({
        type: "error",
        text: "Please enter a public display name (2 to 60 characters).",
      });
      return;
    }

    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setNotice({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    setBusy(true);
    setNotice({ type: "idle", text: "" });
    setLocalDemoCode(null);

    try {
      const res = await fetch("/api/auth/request-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleanEmail, displayName: cleanName }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        setNotice({
          type: "error",
          text: json?.error || `Unable to request verification code (${res.status}).`,
        });
        return;
      }
      setCodeRequested(true);
      if (json?.localVerificationCode) {
        setLocalDemoCode(json.localVerificationCode);
      }
      setNotice({
        type: "info",
        text: json?.message || "Verification code ready.",
      });
    } catch {
      setNotice({
        type: "error",
        text: "Network error requesting verification code.",
      });
    } finally {
      setBusy(false);
    }
  }

  async function handleVerifyCode(e: React.FormEvent) {
    e.preventDefault();
    const cleanEmail = email.trim();
    const cleanCode = code.replace(/\s+/g, "").trim();
    const cleanName = displayName.trim();

    if (!/^\d{6}$/.test(cleanCode)) {
      setNotice({
        type: "error",
        text: "Please enter the 6-digit verification code.",
      });
      return;
    }

    setBusy(true);
    setNotice({ type: "idle", text: "" });

    try {
      const res = await fetch("/api/auth/verify-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: cleanEmail,
          code: cleanCode,
          displayName: cleanName,
        }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.user) {
        setNotice({
          type: "error",
          text: json?.error || `Verification failed (${res.status}).`,
        });
        return;
      }
      setCode("");
      setCodeRequested(false);
      setLocalDemoCode(null);
      onAuthChange(json.user);
      window.dispatchEvent(new Event("dk-auth-changed"));
    } catch {
      setNotice({
        type: "error",
        text: "Network error verifying code.",
      });
    } finally {
      setBusy(false);
    }
  }

  async function handleOwnerLogin(e: React.FormEvent) {
    e.preventDefault();
    const cleanEmail = (email.trim() || ownerEmailHint).trim();
    const cleanPasscode = passcode.trim();

    if (!cleanEmail || !cleanPasscode) {
      setNotice({
        type: "error",
        text: "Please enter the site owner email and passcode.",
      });
      return;
    }

    if (!email.trim() && cleanEmail) {
      setEmail(cleanEmail);
    }

    setBusy(true);
    setNotice({ type: "idle", text: "" });

    try {
      const res = await fetch("/api/auth/owner-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleanEmail, passcode: cleanPasscode }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.user) {
        setNotice({
          type: "error",
          text: json?.error || `Owner sign-in failed (${res.status}).`,
        });
        return;
      }
      setPasscode("");
      onAuthChange(json.user);
      window.dispatchEvent(new Event("dk-auth-changed"));
    } catch {
      setNotice({
        type: "error",
        text: "Network error during owner sign-in.",
      });
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    setBusy(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      onAuthChange(null);
      window.dispatchEvent(new Event("dk-auth-changed"));
    } finally {
      setBusy(false);
    }
  }

  if (user) {
    return (
      <div className="obs-raised rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="obs-glass-pill inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[var(--obs-accent)]">
            {user.role === "owner" ? (
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            ) : (
              <UserCheck className="h-4 w-4" aria-hidden="true" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-xs text-[var(--obs-muted)]">
              Signed in as{" "}
              <strong className="text-[var(--obs-text)]">
                {user.displayName}
              </strong>
              {user.role === "owner" ? " (Site Owner)" : " (Verified Reader)"}
            </p>
            <p className="text-[11px] text-[var(--obs-muted)] truncate">
              Private account email: {user.email} (never shown publicly)
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          disabled={busy}
          className="obs-btn-secondary !min-h-[36px] px-3.5 py-1.5 text-xs"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>
    );
  }

  return (
    <div className="obs-raised rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--obs-border-subtle)] pb-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--obs-accent)]">
            Website Authentication
          </p>
          <h3 className="font-[family-name:var(--font-serif)] text-2xl font-medium text-[var(--obs-text)]">
            {activeTab === "owner"
              ? "Site Owner Sign-In"
              : "Sign In with Verified Email"}
          </h3>
        </div>

        {mode !== "owner" && (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setTab("reader");
                if (
                  ownerEmailHint &&
                  email.trim().toLowerCase() === ownerEmailHint.trim().toLowerCase()
                ) {
                  setEmail("");
                }
                setCode("");
                setCodeRequested(false);
                setLocalDemoCode(null);
                setNotice({ type: "idle", text: "" });
              }}
              className={`!min-h-[34px] px-3 py-1 text-xs ${
                activeTab === "reader" ? "obs-btn-primary" : "obs-btn-secondary"
              }`}
            >
              Reader
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("owner");
                setEmail(ownerEmailHint);
                setCode("");
                setCodeRequested(false);
                setLocalDemoCode(null);
                setNotice({ type: "idle", text: "" });
              }}
              className={`!min-h-[34px] px-3 py-1 text-xs ${
                activeTab === "owner" ? "obs-btn-primary" : "obs-btn-secondary"
              }`}
            >
              Site Owner
            </button>
          </div>
        )}
      </div>

      {activeTab === "reader" ? (
        !codeRequested ? (
          <form onSubmit={handleRequestCode} className="space-y-3" noValidate>
            {!emailConfigured && (
              <p className="text-xs text-[var(--obs-muted)]">
                Email sign-in is temporarily unavailable. Please try again later.
              </p>
            )}
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="auth-display-name"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--obs-label)] mb-1.5"
                >
                  Public Display Name *
                </label>
                <input
                  id="auth-display-name"
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="e.g. Ananya Verma"
                  className="obs-input px-3.5"
                />
              </div>
              <div>
                <label
                  htmlFor="auth-reader-email"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--obs-label)] mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="auth-reader-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="reader@example.com"
                  className="obs-input px-3.5"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={busy}
              className="obs-btn-primary !min-h-[42px] px-5 text-xs uppercase tracking-[0.12em]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{busy ? "Sending..." : "Send Verification Code"}</span>
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyCode} className="space-y-3" noValidate>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="auth-verify-code"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--obs-label)] mb-1.5"
                >
                  6-Digit Verification Code *
                </label>
                <input
                  id="auth-verify-code"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="123456"
                  className="obs-input px-3.5 tracking-[0.2em] font-mono"
                />
              </div>
              <div className="flex items-end gap-2">
                <button
                  type="submit"
                  disabled={busy}
                  className="obs-btn-primary !min-h-[46px] px-5 text-xs uppercase tracking-[0.12em]"
                >
                  {busy ? "Verifying..." : "Verify & Sign In"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCodeRequested(false);
                    setCode("");
                    setLocalDemoCode(null);
                  }}
                  className="obs-btn-secondary !min-h-[46px] px-4 text-xs"
                >
                  Back
                </button>
              </div>
            </div>
            {localDemoCode && (
              <div className="obs-glass-pill rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--obs-text)] border border-[var(--obs-accent)]/40">
                <div>
                  <span className="text-[var(--obs-muted)]">
                    Local verification code (no email sent — email provider not configured):{" "}
                  </span>
                  <strong className="font-mono text-base tracking-[0.16em] text-[var(--obs-accent)]">
                    {localDemoCode}
                  </strong>
                </div>
                <button
                  type="button"
                  onClick={() => setCode(localDemoCode)}
                  className="obs-btn-secondary !min-h-[30px] px-2.5 py-1 text-[11px]"
                >
                  Use Code
                </button>
              </div>
            )}
          </form>
        )
      ) : (
        <form onSubmit={handleOwnerLogin} className="space-y-3" noValidate>
          <p className="text-xs text-[var(--obs-muted)]">
            Site Owner access is required to upload or remove Book Gallery photographs and moderate pending reviews.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="auth-owner-email"
                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--obs-label)] mb-1.5"
              >
                Owner Email
              </label>
              <input
                id="auth-owner-email"
                type="email"
                required
                autoComplete="username"
                placeholder="Enter site owner email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="obs-input px-3.5"
              />
            </div>
            <div>
              <label
                htmlFor="auth-owner-passcode"
                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--obs-label)] mb-1.5"
              >
                Owner Passcode
              </label>
              <input
                id="auth-owner-passcode"
                type="password"
                required
                autoComplete="current-password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter site owner passcode"
                className="obs-input px-3.5"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={busy}
            className="obs-btn-primary !min-h-[42px] px-5 text-xs uppercase tracking-[0.12em]"
          >
            <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{busy ? "Signing In..." : "Sign In as Site Owner"}</span>
          </button>
        </form>
      )}

      {notice.text && (
        <p
          role={notice.type === "error" ? "alert" : "status"}
          style={
            notice.type === "error"
              ? {
                  backgroundColor: "var(--obs-error-bg)",
                  borderColor: "var(--obs-error-border)",
                  color: "var(--obs-error-text)",
                }
              : undefined
          }
          className={`rounded-xl border px-3.5 py-2 text-xs font-medium ${
            notice.type === "info"
              ? "border-[var(--obs-accent)]/40 bg-[var(--obs-badge-accent-bg)] text-[var(--obs-text)]"
              : ""
          }`}
        >
          {notice.text}
        </p>
      )}
    </div>
  );
}
