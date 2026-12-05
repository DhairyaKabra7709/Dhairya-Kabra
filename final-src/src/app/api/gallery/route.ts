import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { getSessionUser } from "@/lib/auth";
import {
  MAX_GALLERY_FILE_BYTES,
  deleteGalleryFile,
  detectImageExtension,
  readGalleryIndex,
  saveGalleryFile,
  writeGalleryIndex,
  type GalleryPhoto,
} from "@/lib/gallery";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const items = await readGalleryIndex();
  return NextResponse.json(
    { items },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function POST(request: NextRequest) {
  try {
    const sessionUser = await getSessionUser(request);
    if (!sessionUser || sessionUser.role !== "owner") {
      return NextResponse.json(
        { error: "Only the site owner can upload gallery photographs." },
        { status: sessionUser ? 403 : 401 }
      );
    }

    const formData = await request.formData();
    const rawFiles = formData.getAll("files");
    const bookTitleRaw = String(formData.get("bookTitle") ?? "").trim();
    const captionRaw = String(formData.get("caption") ?? "").trim();
    const categoryRaw = String(formData.get("category") ?? "").trim().toLowerCase();
    const category = categoryRaw === "quote" ? "quote" : "photo";

    const files = rawFiles.filter((f): f is File => f instanceof File && f.size > 0);
    if (files.length === 0) {
      return NextResponse.json(
        { error: "Please select at least one image file to upload." },
        { status: 400 }
      );
    }

    if (files.length > 10) {
      return NextResponse.json(
        { error: "You can upload up to 10 photographs at a time." },
        { status: 400 }
      );
    }

    const bookTitle = (bookTitleRaw || "Book Photograph").slice(0, 100);
    const caption = captionRaw.slice(0, 240);

    const added: GalleryPhoto[] = [];

    for (const file of files) {
      if (file.size > MAX_GALLERY_FILE_BYTES) {
        return NextResponse.json(
          { error: `"${file.name}" exceeds the 10 MB limit.` },
          { status: 400 }
        );
      }

      const arrayBuf = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuf);
      const ext = detectImageExtension(buffer, file.type);

      if (!ext) {
        return NextResponse.json(
          {
            error: `"${file.name}" is not a supported image (JPEG, PNG, WebP, or AVIF).`,
          },
          { status: 400 }
        );
      }

      const id = `gp-${Date.now()}-${randomUUID().slice(0, 8)}`;
      const filename = `${id}.${ext}`;
      await saveGalleryFile(filename, buffer);

      added.push({
        id,
        filename,
        url: `/api/gallery/${encodeURIComponent(filename)}`,
        bookTitle,
        caption,
        category,
        createdAt: new Date().toISOString(),
      });
    }

    const existing = await readGalleryIndex();
    const updated = [...added.reverse(), ...existing];
    await writeGalleryIndex(updated);

    return NextResponse.json(
      { items: updated, added },
      { status: 201 }
    );
  } catch (err) {
    console.error("Gallery upload error:", err);
    return NextResponse.json(
      { error: "Failed to save uploaded photograph." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const sessionUser = await getSessionUser(request);
    if (!sessionUser || sessionUser.role !== "owner") {
      return NextResponse.json(
        { error: "Only the site owner can remove gallery photographs." },
        { status: sessionUser ? 403 : 401 }
      );
    }

    const id = request.nextUrl.searchParams.get("id")?.trim();
    if (!id) {
      return NextResponse.json(
        { error: "Missing photograph ID." },
        { status: 400 }
      );
    }

    const existing = await readGalleryIndex();
    const target = existing.find((item) => item.id === id);
    if (!target) {
      return NextResponse.json(
        { error: "Photograph not found." },
        { status: 404 }
      );
    }

    const updated = existing.filter((item) => item.id !== id);
    await writeGalleryIndex(updated);
    await deleteGalleryFile(target.filename);

    return NextResponse.json({ items: updated });
  } catch (err) {
    console.error("Gallery delete error:", err);
    return NextResponse.json(
      { error: "Failed to remove photograph." },
      { status: 500 }
    );
  }
}
