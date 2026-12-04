"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Camera,
  ImagePlus,
  Lock,
  Maximize2,
  Quote,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { books } from "@/data/author";
import type { PublicSessionUser } from "@/lib/auth";
import type { GalleryCategory, GalleryPhoto } from "@/lib/gallery";
import { AuthBox } from "./AuthBox";
import { ScrollReveal } from "./ScrollReveal";

interface QueuedFile {
  id: string;
  file: File;
  previewUrl: string;
}

const BOOK_TITLE_OPTIONS = [
  ...books.map((b) => b.title),
  "The Destiny Universe",
  "Custom Title",
];

export function BookGallerySection() {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<"all" | "quotes" | "photos">("all");
  const [activeFilter, setActiveFilter] = useState("All");

  const [sessionUser, setSessionUser] = useState<PublicSessionUser | null>(null);
  const [emailConfigured, setEmailConfigured] = useState(false);
  const [ownerEmailHint, setOwnerEmailHint] = useState("");
  const [showOwnerAuth, setShowOwnerAuth] = useState(false);

  const [queuedFiles, setQueuedFiles] = useState<QueuedFile[]>([]);
  const [uploadCategory, setUploadCategory] = useState<GalleryCategory>("photo");
  const [bookChoice, setBookChoice] = useState(
    BOOK_TITLE_OPTIONS[0] ?? "My Idiot"
  );
  const [customBookTitle, setCustomBookTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "idle" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isOwner = sessionUser?.role === "owner";

  const loadSession = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/session", { cache: "no-store" });
      if (!res.ok) return;
      const json = await res.json();
      setSessionUser(json?.user ?? null);
      setEmailConfigured(Boolean(json?.emailConfigured));
      setOwnerEmailHint(String(json?.ownerEmail ?? ""));
    } catch {
      // Ignore transient hiccup
    }
  }, []);

  const loadGallery = useCallback(async () => {
    try {
      const res = await fetch("/api/gallery", { cache: "no-store" });
      if (!res.ok) return;
      const json = await res.json();
      if (Array.isArray(json?.items)) {
        setPhotos(json.items);
      }
    } catch {
      // Ignore transient network read errors
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSession();
    loadGallery();
    const onAuthChanged = () => loadSession();
    window.addEventListener("dk-auth-changed", onAuthChanged);
    return () => window.removeEventListener("dk-auth-changed", onAuthChanged);
  }, [loadSession, loadGallery]);

  useEffect(() => {
    return () => {
      for (const q of queuedFiles) {
        URL.revokeObjectURL(q.previewUrl);
      }
    };
  }, [queuedFiles]);

  useEffect(() => {
    if (!lightboxPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxPhoto(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxPhoto]);

  const queueFiles = (fileList: FileList | File[]) => {
    const incoming = Array.from(fileList).filter((f) =>
      f.type.startsWith("image/")
    );
    if (incoming.length === 0) {
      setFeedback({
        type: "error",
        text: "Please select image files (JPEG, PNG, WebP, or AVIF).",
      });
      return;
    }

    setFeedback({ type: "idle", text: "" });
    setQueuedFiles((prev) => {
      const merged = [...prev];
      for (const file of incoming) {
        if (merged.length >= 10) break;
        merged.push({
          id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2)}`,
          file,
          previewUrl: URL.createObjectURL(file),
        });
      }
      return merged;
    });
  };

  const removeQueuedFile = (id: string) => {
    setQueuedFiles((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((item) => item.id !== id);
    });
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOwner) {
      setFeedback({
        type: "error",
        text: "Only the site owner can upload gallery photographs.",
      });
      return;
    }

    if (queuedFiles.length === 0) {
      setFeedback({
        type: "error",
        text: "Select or drop at least one book photograph before uploading.",
      });
      return;
    }

    const resolvedTitle =
      bookChoice === "Custom Title"
        ? customBookTitle.trim() || "Book Photograph"
        : bookChoice;

    setUploading(true);
    setFeedback({ type: "idle", text: "" });

    try {
      const formData = new FormData();
      for (const q of queuedFiles) {
        formData.append("files", q.file);
      }
      formData.append("bookTitle", resolvedTitle);
      formData.append("caption", caption.trim());
      formData.append("category", uploadCategory);

      const res = await fetch("/api/gallery", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();

      if (!res.ok) {
        setFeedback({
          type: "error",
          text: json?.error || "Unable to upload photograph.",
        });
        return;
      }

      if (Array.isArray(json?.items)) {
        setPhotos(json.items);
      }

      for (const q of queuedFiles) {
        URL.revokeObjectURL(q.previewUrl);
      }
      setQueuedFiles([]);
      setCaption("");
      if (fileInputRef.current) fileInputRef.current.value = "";

      setFeedback({
        type: "success",
        text: `Uploaded ${json?.added?.length ?? 1} book photograph${
          (json?.added?.length ?? 1) > 1 ? "s" : ""
        } to the gallery.`,
      });
    } catch {
      setFeedback({
        type: "error",
        text: "Network error while uploading photograph.",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (photo: GalleryPhoto) => {
    if (!isOwner) return;
    setDeletingId(photo.id);
    try {
      const res = await fetch(
        `/api/gallery?id=${encodeURIComponent(photo.id)}`,
        { method: "DELETE" }
      );
      const json = await res.json();
      if (res.ok && Array.isArray(json?.items)) {
        setPhotos(json.items);
        if (lightboxPhoto?.id === photo.id) {
          setLightboxPhoto(null);
        }
      }
    } finally {
      setDeletingId(null);
    }
  };

  const filterTitles = useMemo(() => {
    const titles = Array.from(new Set(photos.map((p) => p.bookTitle)));
    return ["All", ...titles];
  }, [photos]);

  const visiblePhotos = useMemo(() => {
    if (activeFilter === "All") return photos;
    return photos.filter((p) => p.bookTitle === activeFilter);
  }, [photos, activeFilter]);

  const quoteItems = useMemo(
    () => visiblePhotos.filter((p) => p.category === "quote"),
    [visiblePhotos]
  );

  const photoItems = useMemo(
    () => visiblePhotos.filter((p) => p.category !== "quote"),
    [visiblePhotos]
  );

  const renderGalleryCard = (item: GalleryPhoto, idx: number) => {
    const isQuote = item.category === "quote";
    return (
      <ScrollReveal
        key={item.id}
        variant="scale-in"
        delay={Math.min((idx % 3) * 85, 220)}
        className="h-full"
      >
        <article className="group obs-glass-card h-full flex flex-col overflow-hidden rounded-[20px] p-3.5">
          <div
            className={`relative w-full overflow-hidden rounded-xl border border-[var(--obs-border)] bg-[var(--obs-cover-bg)] ${
              isQuote ? "aspect-[3/4]" : "aspect-[4/3]"
            }`}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(item)}
              onContextMenu={(event) => event.preventDefault()}
              onDragStart={(event) => event.preventDefault()}
              style={{ WebkitTouchCallout: "none", userSelect: "none" }}
              aria-label={`Inspect ${isQuote ? "quote" : "photograph"}: ${
                item.caption || item.bookTitle
              }`}
              className="block h-full w-full cursor-pointer text-left"
            >
              <img
                draggable={false}
                style={{ pointerEvents: "none", userSelect: "none" }}
                src={item.url}
                alt={
                  item.caption
                    ? `${item.bookTitle} — ${item.caption}`
                    : `${item.bookTitle} ${isQuote ? "quote" : "book photograph"}`
                }
                loading="lazy"
                className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                  isQuote ? "object-contain" : "object-cover"
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => setLightboxPhoto(item)}
              aria-label={isQuote ? "View full quote card" : "View full photograph"}
              className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-black/60 text-white opacity-90 hover:bg-black/80 transition cursor-pointer"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="pt-3.5 pb-1 px-1 flex-1 flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="obs-glass-pill rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--obs-accent)] truncate">
                    {item.bookTitle}
                  </span>
                  {isQuote && (
                    <span className="obs-glass-pill inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--obs-muted)] shrink-0">
                      <Quote className="h-2.5 w-2.5 text-[var(--obs-accent)]" aria-hidden="true" />
                      Quote
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-[var(--obs-muted)] shrink-0">
                  {new Date(item.createdAt).toLocaleDateString()}
                </span>
              </div>
              {item.caption && (
                <p className="mt-2 text-sm leading-relaxed text-[var(--obs-text)]">
                  {item.caption}
                </p>
              )}
            </div>

            {isOwner && (
              <div className="flex justify-end pt-1 border-t border-[var(--obs-border-subtle)]">
                <button
                  type="button"
                  onClick={() => handleDelete(item)}
                  disabled={deletingId === item.id}
                  aria-label={`Remove ${item.bookTitle} ${isQuote ? "quote" : "photograph"}`}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs text-[var(--obs-muted)] hover:text-rose-400 hover:bg-[var(--obs-surface-hover)] disabled:opacity-45 transition cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{deletingId === item.id ? "Removing..." : "Remove"}</span>
                </button>
              </div>
            )}
          </div>
        </article>
      </ScrollReveal>
    );
  };

  return (
    <section
      id="gallery"
      className="relative overflow-hidden border-b border-[var(--obs-border-subtle)] bg-[var(--obs-bg)] py-20 text-[var(--obs-text)] sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-24 bottom-16 -z-0 rounded-full bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgba(124,117,152,0.12),rgba(200,174,130,0.08)_55%,transparent_75%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Gallery Header */}
        <ScrollReveal variant="blur-up">
          <div className="obs-glass flex flex-col justify-between gap-6 rounded-[22px] p-6 sm:p-9 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--obs-accent)]">
              Book Photography · Curated by the Author
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-4xl font-medium tracking-tight text-[var(--obs-text)] sm:text-5xl">
              Book Gallery
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-[1.8] text-[var(--obs-muted)]">
              Published edition photographs, physical copies, and behind-the-pages
              moments shared by {ownerEmailHint ? "the site owner" : "Dhairya Kabra"}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter gallery by section"
            >
              {(
                [
                  { key: "all", label: `All (${visiblePhotos.length})` },
                  { key: "quotes", label: `Quotes (${quoteItems.length})` },
                  { key: "photos", label: `Photos (${photoItems.length})` },
                ] as const
              ).map((sec) => {
                const selected = activeSection === sec.key;
                return (
                  <button
                    key={sec.key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveSection(sec.key)}
                    className={`whitespace-nowrap !min-h-[38px] px-3.5 py-1.5 text-xs uppercase tracking-[0.1em] ${
                      selected ? "obs-btn-primary" : "obs-btn-secondary"
                    }`}
                  >
                    {sec.label}
                  </button>
                );
              })}
            </div>

            {filterTitles.length > 1 && (
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Filter gallery by book"
              >
                {filterTitles.map((title) => {
                  const selected = activeFilter === title;
                  return (
                    <button
                      key={title}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveFilter(title)}
                      className={`whitespace-nowrap !min-h-[38px] px-3.5 py-1.5 text-xs uppercase tracking-[0.1em] ${
                        selected ? "obs-btn-primary" : "obs-btn-secondary"
                      }`}
                    >
                      {title}
                    </button>
                  );
                })}
              </div>
            )}

            {!isOwner && (
              <button
                type="button"
                onClick={() => setShowOwnerAuth((prev) => !prev)}
                className="obs-btn-secondary !min-h-[38px] px-3.5 py-1.5 text-xs"
              >
                <Lock className="h-3.5 w-3.5 text-[var(--obs-accent)]" aria-hidden="true" />
                <span>{showOwnerAuth ? "Close Owner Login" : "Site Owner Upload"}</span>
              </button>
            )}
          </div>
        </div>
        </ScrollReveal>

        {/* Owner-Only Sign-In Drawer */}
        {!isOwner && showOwnerAuth && (
          <div className="obs-glass mt-6 rounded-[22px] p-5 sm:p-7 obs-animate-panel">
            <AuthBox
              user={sessionUser}
              emailConfigured={emailConfigured}
              ownerEmailHint={ownerEmailHint}
              mode="owner"
              onAuthChange={(u) => {
                setSessionUser(u);
                if (u?.role === "owner") setShowOwnerAuth(false);
              }}
            />
          </div>
        )}

        {/* Owner-Only Upload Studio Panel */}
        {isOwner && (
          <form
            onSubmit={handleUpload}
            className="obs-glass mt-8 rounded-[22px] p-6 sm:p-8 space-y-5"
            noValidate
          >
            <AuthBox
              user={sessionUser}
              emailConfigured={emailConfigured}
              ownerEmailHint={ownerEmailHint}
              mode="owner"
              onAuthChange={(u) => setSessionUser(u)}
            />

            <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
              {/* Dropzone */}
              <div className="lg:col-span-6">
                <label
                  htmlFor="gallery-file-input"
                  className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--obs-label)] mb-2"
                >
                  Select Book Photographs (Owner Only)
                </label>

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragActive(true);
                  }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragActive(false);
                    if (e.dataTransfer.files?.length) {
                      queueFiles(e.dataTransfer.files);
                    }
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  className={`obs-raised flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-8 text-center transition-all cursor-pointer ${
                    dragActive
                      ? "border-[var(--obs-accent)] bg-[var(--obs-surface-active)]"
                      : "border-[var(--obs-border)] hover:border-[var(--obs-accent)]/65 hover:bg-[var(--obs-surface-hover)]"
                  }`}
                >
                  <div className="obs-glass-pill mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl text-[var(--obs-accent)]">
                    <ImagePlus className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-medium text-[var(--obs-text)]">
                    Drag &amp; drop book photos here, or{" "}
                    <span className="text-[var(--obs-accent)] underline underline-offset-4">
                      browse files
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-[var(--obs-muted)]">
                    Supports JPEG, PNG, WebP, AVIF · Up to 10 MB per photo
                  </p>

                  <input
                    ref={fileInputRef}
                    id="gallery-file-input"
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    onChange={(e) => {
                      if (e.target.files?.length) {
                        queueFiles(e.target.files);
                      }
                    }}
                    className="sr-only"
                  />
                </div>

                {queuedFiles.length > 0 && (
                  <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 gap-3">
                    {queuedFiles.map((item) => (
                      <div
                        key={item.id}
                        className="group relative aspect-square overflow-hidden rounded-xl border border-[var(--obs-border)] bg-[var(--obs-cover-bg)]"
                      >
                        <img
                          src={item.previewUrl}
                          alt={item.file.name}
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeQueuedFile(item.id);
                          }}
                          aria-label={`Remove ${item.file.name}`}
                          className="absolute top-1.5 right-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-black/75 text-white hover:bg-black cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Metadata + Upload Action */}
              <div className="lg:col-span-6 space-y-4">
                <div>
                  <label
                    htmlFor="gallery-category"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--obs-label)] mb-2"
                  >
                    Gallery Section
                  </label>
                  <select
                    id="gallery-category"
                    value={uploadCategory}
                    onChange={(e) =>
                      setUploadCategory(e.target.value as GalleryCategory)
                    }
                    className="obs-input px-4 py-2.5 cursor-pointer"
                  >
                    <option value="photo">Book Photograph</option>
                    <option value="quote">Book Quote Card</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="gallery-book-title"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--obs-label)] mb-2"
                  >
                    Book Edition
                  </label>
                  <select
                    id="gallery-book-title"
                    value={bookChoice}
                    onChange={(e) => setBookChoice(e.target.value)}
                    className="obs-input px-4 py-2.5 cursor-pointer"
                  >
                    {BOOK_TITLE_OPTIONS.map((title) => (
                      <option key={title} value={title}>
                        {title}
                      </option>
                    ))}
                  </select>
                </div>

                {bookChoice === "Custom Title" && (
                  <div>
                    <label
                      htmlFor="gallery-custom-title"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--obs-label)] mb-2"
                    >
                      Custom Book Title
                    </label>
                    <input
                      id="gallery-custom-title"
                      type="text"
                      value={customBookTitle}
                      onChange={(e) => setCustomBookTitle(e.target.value)}
                      placeholder="Enter book title..."
                      className="obs-input px-4 py-2.5"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="gallery-caption"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--obs-label)] mb-2"
                  >
                    Caption (Optional)
                  </label>
                  <input
                    id="gallery-caption"
                    type="text"
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="e.g. First paperback copy on the reading desk"
                    maxLength={240}
                    className="obs-input px-4 py-2.5"
                  />
                </div>

                {feedback.text && (
                  <p
                    role={feedback.type === "error" ? "alert" : "status"}
                    aria-live="polite"
                    style={
                      feedback.type === "error"
                        ? {
                            backgroundColor: "var(--obs-error-bg)",
                            borderColor: "var(--obs-error-border)",
                            color: "var(--obs-error-text)",
                          }
                        : undefined
                    }
                    className={`rounded-xl border px-4 py-2.5 text-sm font-medium ${
                      feedback.type === "success"
                        ? "border-[var(--obs-accent)]/45 bg-[var(--obs-badge-accent-bg)] text-[var(--obs-text)]"
                        : ""
                    }`}
                  >
                    {feedback.text}
                  </p>
                )}

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={uploading || queuedFiles.length === 0}
                    className="obs-btn-primary px-6 py-3 text-xs uppercase tracking-[0.14em]"
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {uploading
                        ? "Uploading..."
                        : queuedFiles.length > 1
                          ? `Upload ${queuedFiles.length} Photographs`
                          : "Upload Photograph"}
                    </span>
                  </button>

                  {queuedFiles.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        for (const q of queuedFiles) {
                          URL.revokeObjectURL(q.previewUrl);
                        }
                        setQueuedFiles([]);
                        if (fileInputRef.current) fileInputRef.current.value = "";
                      }}
                      className="obs-btn-secondary !min-h-[44px] px-4 py-2.5 text-xs uppercase tracking-[0.12em]"
                    >
                      Clear Selection
                    </button>
                  )}
                </div>
              </div>
            </div>
          </form>
        )}

        {/* Uploaded Gallery Sections */}
        <div className="mt-10 space-y-12">
          {loading ? (
            <div className="obs-glass rounded-[20px] p-8 text-center text-sm text-[var(--obs-muted)]">
              Loading book gallery...
            </div>
          ) : (
            <>
              {(activeSection === "all" || activeSection === "quotes") && (
                <div id="gallery-quotes" className="space-y-6">
                  <div className="obs-glass flex flex-wrap items-center justify-between gap-3 rounded-[18px] px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="obs-glass-pill inline-flex h-9 w-9 items-center justify-center rounded-xl text-[var(--obs-accent)]">
                        <Quote className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--obs-accent)]">
                          Highlighted Lines · My Idiot
                        </p>
                        <h3 className="font-[family-name:var(--font-serif)] text-2xl font-medium text-[var(--obs-text)]">
                          Deep Quotes Collection
                        </h3>
                      </div>
                    </div>
                    <span className="obs-glass-pill rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--obs-muted)]">
                      {quoteItems.length} Quotes
                    </span>
                  </div>

                  {quoteItems.length === 0 ? (
                    <div className="obs-glass rounded-[20px] p-8 text-center text-sm text-[var(--obs-muted)]">
                      No quote cards match this filter yet.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {quoteItems.map((item, idx) => renderGalleryCard(item, idx))}
                    </div>
                  )}
                </div>
              )}

              {(activeSection === "all" || activeSection === "photos") && (
                <div id="gallery-photos" className="space-y-6">
                  <div className="obs-glass flex flex-wrap items-center justify-between gap-3 rounded-[18px] px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="obs-glass-pill inline-flex h-9 w-9 items-center justify-center rounded-xl text-[var(--obs-accent)]">
                        <Camera className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--obs-accent)]">
                          Physical Copies &amp; Desk Moments
                        </p>
                        <h3 className="font-[family-name:var(--font-serif)] text-2xl font-medium text-[var(--obs-text)]">
                          Book Photographs
                        </h3>
                      </div>
                    </div>
                    <span className="obs-glass-pill rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--obs-muted)]">
                      {photoItems.length} Photos
                    </span>
                  </div>

                  {photoItems.length === 0 ? (
                    <div className="obs-glass rounded-[20px] p-10 text-center">
                      <div className="obs-glass-pill mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl text-[var(--obs-accent)]">
                        <Camera className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h4 className="font-[family-name:var(--font-serif)] text-2xl font-medium text-[var(--obs-text)]">
                        No book photographs uploaded yet
                      </h4>
                      <p className="mt-2 mx-auto max-w-md text-sm text-[var(--obs-muted)]">
                        {isOwner
                          ? "Use the owner upload panel above to add book photographs."
                          : "Book photographs uploaded by the site owner will appear here."}
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {photoItems.map((item, idx) => renderGalleryCard(item, idx))}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Crystal Glass Lightbox Modal */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxPhoto(null);
          }}
        >
          <div className="obs-glass-menu obs-animate-panel w-full max-w-3xl overflow-hidden rounded-[22px] p-4 sm:p-6">
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-[var(--obs-border-subtle)]">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--obs-accent)]">
                  Book Photography
                </p>
                <h3
                  id="gallery-lightbox-title"
                  className="font-[family-name:var(--font-serif)] text-2xl font-medium text-[var(--obs-text)] truncate"
                >
                  {lightboxPhoto.bookTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close photograph preview"
                className="obs-btn-secondary !min-h-[38px] !w-[38px] !p-0 shrink-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div
              className="mt-4 relative flex items-center justify-center overflow-hidden rounded-xl border border-[var(--obs-border)] bg-[var(--obs-cover-bg)] max-h-[68vh]"
              onContextMenu={(event) => event.preventDefault()}
              onDragStart={(event) => event.preventDefault()}
              style={{ WebkitTouchCallout: "none", userSelect: "none" }}
            >
              <img
                draggable={false}
                style={{ pointerEvents: "none", userSelect: "none" }}
                src={lightboxPhoto.url}
                alt={
                  lightboxPhoto.caption
                    ? `${lightboxPhoto.bookTitle} — ${lightboxPhoto.caption}`
                    : lightboxPhoto.bookTitle
                }
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
              <p className="text-[var(--obs-text)]">
                {lightboxPhoto.caption || "Book photograph"}
              </p>
              <span className="text-xs text-[var(--obs-muted)]">
                {new Date(lightboxPhoto.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
