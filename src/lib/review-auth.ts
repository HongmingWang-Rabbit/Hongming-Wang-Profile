// Edge- and Node-compatible signed-cookie authentication using Web Crypto.

export const REVIEW_ACCESS_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface ProtectedReviewMeta {
  productName: string;
  version: string;
}

const PROTECTED_REVIEWS: Record<string, ProtectedReviewMeta> = {
  "mira-pro-v0-0-902": {
    productName: "Mira (mira.pro)",
    version: "v0.0.902",
  },
};

const encoder = new TextEncoder();

export function isReviewProtected(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(PROTECTED_REVIEWS, slug);
}

export function getProtectedReviewMeta(slug: string): ProtectedReviewMeta | null {
  return isReviewProtected(slug) ? PROTECTED_REVIEWS[slug] : null;
}

export function getReviewCookieName(slug: string): string {
  return `review_access_${slug.replace(/[^a-z0-9]/gi, "_")}`;
}

function getExpectedPassword(slug: string): string | null {
  if (slug === "mira-pro-v0-0-902") {
    const val = process.env.MIRA_REVIEW_PASSWORD;
    return val && val.length > 0 ? val : null;
  }
  return null;
}

export function isReviewAuthConfigured(slug: string): boolean {
  return getExpectedPassword(slug) !== null;
}

async function sha256Bytes(input: string): Promise<Uint8Array> {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(input));
  return new Uint8Array(digest);
}

function bytesToHex(bytes: Uint8Array): string {
  let out = "";
  for (let i = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, "0");
  }
  return out;
}

function hexToBytes(hex: string): Uint8Array | null {
  if (hex.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(hex)) return null;
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

async function getHmacKey(slug: string): Promise<CryptoKey | null> {
  const password = getExpectedPassword(slug);
  if (!password) return null;
  const secret = process.env.REVIEW_AUTH_SECRET || "";
  // Bind signing key to both secret and password so password rotation invalidates existing cookies.
  const keyMaterial = await sha256Bytes(`review-auth-v1:${slug}:${secret}:${password}`);
  return crypto.subtle.importKey(
    "raw",
    keyMaterial.buffer as ArrayBuffer,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
}

export async function verifyReviewPassword(
  slug: string,
  submitted: string
): Promise<boolean> {
  const expected = getExpectedPassword(slug);
  if (!expected) return false;
  const [submittedDigest, expectedDigest] = await Promise.all([
    sha256Bytes(submitted),
    sha256Bytes(expected),
  ]);
  return constantTimeEqual(submittedDigest, expectedDigest);
}

export async function createReviewAccessToken(
  slug: string
): Promise<string | null> {
  const key = await getHmacKey(slug);
  if (!key) return null;
  const expiresAt = Math.floor(Date.now() / 1000) + REVIEW_ACCESS_TTL_SECONDS;
  const payload = `${slug}:${expiresAt}`;
  const sigBuf = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  return `${expiresAt}.${bytesToHex(new Uint8Array(sigBuf))}`;
}

export async function verifyReviewAccessToken(
  slug: string,
  token: string | undefined
): Promise<boolean> {
  if (!isReviewProtected(slug)) return true;
  if (!token) return false;

  const dotIdx = token.indexOf(".");
  if (dotIdx <= 0) return false;
  const expiresAtStr = token.slice(0, dotIdx);
  const sigHex = token.slice(dotIdx + 1);
  if (!/^\d+$/.test(expiresAtStr) || sigHex.length !== 64) {
    return false;
  }

  const expiresAt = Number(expiresAtStr);
  if (
    !Number.isSafeInteger(expiresAt) ||
    expiresAt <= Math.floor(Date.now() / 1000)
  ) {
    return false;
  }

  const sigBytes = hexToBytes(sigHex);
  if (!sigBytes) return false;

  const key = await getHmacKey(slug);
  if (!key) return false;

  const expectedBuf = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(`${slug}:${expiresAtStr}`)
  );
  return constantTimeEqual(sigBytes, new Uint8Array(expectedBuf));
}
