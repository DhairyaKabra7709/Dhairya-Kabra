import { NextRequest, NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import {
  SAFE_FILENAME_RE,
  getGalleryFilesDir,
  mimeForFilename,
} from "@/lib/gallery";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ filename: string }> }
) {
  const { filename } = await params;
  const safeName = path.basename(filename);

  if (!SAFE_FILENAME_RE.test(safeName)) {
    return NextResponse.json({ error: "Invalid filename." }, { status: 400 });
  }

  const contentType = mimeForFilename(safeName);
  if (!contentType) {
    return NextResponse.json({ error: "Unsupported file." }, { status: 400 });
  }

  try {
    const filePath = path.join(getGalleryFilesDir(), safeName);
    const data = await readFile(filePath);
    return new NextResponse(data, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return NextResponse.json({ error: "Image not found." }, { status: 404 });
  }
}
