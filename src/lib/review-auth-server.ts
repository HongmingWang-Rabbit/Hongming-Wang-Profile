import { cookies } from "next/headers";
import {
  getReviewCookieName,
  isReviewProtected,
  verifyReviewAccessToken,
} from "./review-auth";

export async function hasReviewAccess(slug: string): Promise<boolean> {
  if (!isReviewProtected(slug)) return true;
  const cookieStore = await cookies();
  const token = cookieStore.get(getReviewCookieName(slug))?.value;
  return verifyReviewAccessToken(slug, token);
}
