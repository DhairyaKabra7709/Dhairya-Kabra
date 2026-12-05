import { mkdir, readFile, writeFile, unlink } from "node:fs/promises";
import path from "node:path";
import publishedGallery from "./gallery.json";

export type GalleryCategory = "photo" | "quote";

export interface GalleryPhoto {
  id: string;
  filename: string;
  url: string;
  bookTitle: string;
  caption: string;
  category?: GalleryCategory;
  createdAt: string;
}

const STORAGE_ROOT = path.join(process.cwd(), "storage", "gallery");
const FILES_DIR = path.join(STORAGE_ROOT, "files");
const INDEX_PATH = path.join(STORAGE_ROOT, "index.json");

export const MAX_GALLERY_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

export const SAFE_FILENAME_RE = /^[a-zA-Z0-9._-]+$/;

const MIME_BY_EXT: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
};

export function getGalleryFilesDir() {
  return FILES_DIR;
}

export function mimeForFilename(filename: string): string | null {
  const ext = filename.split(".").pop()?.toLowerCase() ?? "";
  return MIME_BY_EXT[ext] ?? null;
}

export function detectImageExtension(
  bytes: Uint8Array,
  declaredType: string
): string | null {
  if (bytes.length < 12) return null;

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "jpg";
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return "png";
  }

  // WebP: RIFF....WEBP
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return "webp";
  }

  // AVIF: ....ftypavif / ....ftypavis
  if (
    bytes[4] === 0x66 &&
    bytes[5] === 0x74 &&
    bytes[6] === 0x79 &&
    bytes[7] === 0x70 &&
    (declaredType === "image/avif" ||
      (bytes[8] === 0x61 && bytes[9] === 0x76 && bytes[10] === 0x69))
  ) {
    return "avif";
  }

  return null;
}

async function ensureGalleryDirs() {
  await mkdir(FILES_DIR, { recursive: true });
}

export async function readGalleryIndex(): Promise<GalleryPhoto[]> {
  // Published artwork ships with the site; reading it must not require writes
  // to the deployment filesystem. Local uploads can extend this collection.
  const published = publishedGallery as GalleryPhoto[];
  try {
    const raw = await readFile(INDEX_PATH, "utf8");
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return published;
    const ids = new Set(parsed.map((item: GalleryPhoto) => item.id));
    return [...parsed, ...published.filter((item) => !ids.has(item.id))];
  } catch {
    return published;
  }
}

export async function writeGalleryIndex(items: GalleryPhoto[]): Promise<void> {
  await ensureGalleryDirs();
  await writeFile(INDEX_PATH, JSON.stringify(items, null, 2), "utf8");
}

export async function saveGalleryFile(
  filename: string,
  buffer: Buffer
): Promise<void> {
  await ensureGalleryDirs();
  const safeName = path.basename(filename);
  if (!SAFE_FILENAME_RE.test(safeName)) {
    throw new Error("Invalid filename");
  }
  await writeFile(path.join(FILES_DIR, safeName), buffer);
}

export async function deleteGalleryFile(filename: string): Promise<void> {
  const safeName = path.basename(filename);
  if (!SAFE_FILENAME_RE.test(safeName)) return;
  try {
    await unlink(path.join(FILES_DIR, safeName));
  } catch {
    // File may already be removed
  }
}

