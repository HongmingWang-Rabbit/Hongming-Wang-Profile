import { createReadStream } from "fs";
import { stat } from "fs/promises";
import path from "path";
import { Readable } from "stream";
import { NextRequest, NextResponse } from "next/server";
import { hasReviewAccess } from "@/lib/review-auth-server";
import { getReviewBySlug } from "@/lib/reviews";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MIME_TYPES: Record<string, string> = {
  ".pdf": "application/pdf",
  ".csv": "text/csv; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".mp4": "video/mp4",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
};

const PRIVATE_HEADERS = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow",
};

function parseRangeHeader(
  rangeHeader: string,
  fileSize: number
): { start: number; end: number } | "invalid" {
  const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
  if (!match) return "invalid";

  const [, startStr, endStr] = match;
  if (startStr === "" && endStr === "") return "invalid";

  let start: number;
  let end: number;

  if (startStr === "") {
    const suffixLen = Number(endStr);
    if (!Number.isSafeInteger(suffixLen) || suffixLen <= 0) return "invalid";
    start = Math.max(0, fileSize - suffixLen);
    end = fileSize - 1;
  } else {
    start = Number(startStr);
    end = endStr === "" ? fileSize - 1 : Number(endStr);
  }

  if (
    !Number.isSafeInteger(start) ||
    !Number.isSafeInteger(end) ||
    start < 0 ||
    start >= fileSize ||
    end < start
  ) {
    return "invalid";
  }

  return { start, end: Math.min(end, fileSize - 1) };
}

async function serveAsset(
  request: NextRequest,
  params: Promise<{ slug: string; assetPath: string[] }>,
  headOnly: boolean
) {
  const { slug, assetPath } = await params;

  const review = getReviewBySlug(slug);
  if (!review) {
    return new NextResponse("Not Found", {
      status: 404,
      headers: PRIVATE_HEADERS,
    });
  }

  const authorized = await hasReviewAccess(slug);
  if (!authorized) {
    return new NextResponse("Unauthorized", {
      status: 401,
      headers: PRIVATE_HEADERS,
    });
  }

  if (!Array.isArray(assetPath) || assetPath.length === 0) {
    return new NextResponse("Bad Request", {
      status: 400,
      headers: PRIVATE_HEADERS,
    });
  }

  const baseDir = path.resolve(process.cwd(), "private", "reviews", slug);
  const resolvedPath = path.resolve(baseDir, ...assetPath);

  // Reject path traversal outside the review's private asset directory.
  if (!resolvedPath.startsWith(baseDir + path.sep)) {
    return new NextResponse("Forbidden", {
      status: 403,
      headers: PRIVATE_HEADERS,
    });
  }

  const ext = path.extname(resolvedPath).toLowerCase();
  const contentType = MIME_TYPES[ext];
  if (!contentType) {
    return new NextResponse("Not Found", {
      status: 404,
      headers: PRIVATE_HEADERS,
    });
  }

  let fileStat;
  try {
    fileStat = await stat(resolvedPath);
    if (!fileStat.isFile()) {
      return new NextResponse("Not Found", {
        status: 404,
        headers: PRIVATE_HEADERS,
      });
    }
  } catch {
    return new NextResponse("Not Found", {
      status: 404,
      headers: PRIVATE_HEADERS,
    });
  }

  const fileSize = fileStat.size;
  const rangeHeader = request.headers.get("range");

  if (rangeHeader) {
    const parsed = parseRangeHeader(rangeHeader, fileSize);
    if (parsed === "invalid") {
      return new NextResponse(null, {
        status: 416,
        headers: {
          ...PRIVATE_HEADERS,
          "Accept-Ranges": "bytes",
          "Content-Range": `bytes */${fileSize}`,
        },
      });
    }

    const { start, end } = parsed;
    const chunkLength = end - start + 1;
    const headers = {
      ...PRIVATE_HEADERS,
      "Content-Type": contentType,
      "Accept-Ranges": "bytes",
      "Content-Range": `bytes ${start}-${end}/${fileSize}`,
      "Content-Length": String(chunkLength),
    };

    if (headOnly) {
      return new NextResponse(null, { status: 206, headers });
    }

    const nodeStream = createReadStream(resolvedPath, { start, end });
    const webStream = Readable.toWeb(nodeStream) as unknown as ReadableStream;
    return new NextResponse(webStream, { status: 206, headers });
  }

  const headers = {
    ...PRIVATE_HEADERS,
    "Content-Type": contentType,
    "Accept-Ranges": "bytes",
    "Content-Length": String(fileSize),
  };

  if (headOnly) {
    return new NextResponse(null, { status: 200, headers });
  }

  const nodeStream = createReadStream(resolvedPath);
  const webStream = Readable.toWeb(nodeStream) as unknown as ReadableStream;
  return new NextResponse(webStream, { status: 200, headers });
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string; assetPath: string[] }> }
) {
  return serveAsset(request, params, false);
}

export async function HEAD(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string; assetPath: string[] }> }
) {
  return serveAsset(request, params, true);
}
