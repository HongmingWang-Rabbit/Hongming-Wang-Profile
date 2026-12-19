import { NextRequest, NextResponse } from "next/server";
import {
  createReviewAccessToken,
  getReviewCookieName,
  isReviewAuthConfigured,
  isReviewProtected,
  REVIEW_ACCESS_TTL_SECONDS,
  verifyReviewPassword,
} from "@/lib/review-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow",
};

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  if (!isReviewProtected(slug)) {
    return NextResponse.json(
      { error: "Review not found" },
      { status: 404, headers: NO_STORE_HEADERS }
    );
  }

  if (!isReviewAuthConfigured(slug)) {
    return NextResponse.json(
      { error: "Password protection is not configured" },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  let password: unknown;
  try {
    const body = await request.json();
    password = body?.password;
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  if (typeof password !== "string" || password.length === 0 || password.length > 256) {
    return NextResponse.json(
      { error: "Invalid password" },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  if (!(await verifyReviewPassword(slug, password.trim()))) {
    return NextResponse.json(
      { error: "Incorrect password" },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  const token = await createReviewAccessToken(slug);
  if (!token) {
    return NextResponse.json(
      { error: "Unable to issue session" },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  const response = NextResponse.json(
    { unlocked: true },
    { status: 200, headers: NO_STORE_HEADERS }
  );

  response.cookies.set(getReviewCookieName(slug), token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: REVIEW_ACCESS_TTL_SECONDS,
  });

  return response;
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  if (!isReviewProtected(slug)) {
    return NextResponse.json(
      { error: "Review not found" },
      { status: 404, headers: NO_STORE_HEADERS }
    );
  }

  const response = NextResponse.json(
    { unlocked: false },
    { status: 200, headers: NO_STORE_HEADERS }
  );

  response.cookies.set(getReviewCookieName(slug), "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  return response;
}
