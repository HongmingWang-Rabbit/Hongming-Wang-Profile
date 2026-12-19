import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getProtectedReviewMeta } from "@/lib/review-auth";
import { hasReviewAccess } from "@/lib/review-auth-server";
import { ReviewPasswordGate } from "@/components/sections/review-password-gate";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale: Locale = isValidLocale(locale) ? locale : "en";

  return {
    title: validLocale === "zh" ? "受密码保护的评测" : "Protected Review",
    description:
      validLocale === "zh"
        ? "此评测受密码保护，请输入密码查看。"
        : "This review is password protected. Enter the password to view.",
    robots: {
      index: false,
      follow: false,
      googleBot: {
        index: false,
        follow: false,
      },
    },
  };
}

export default async function LockedReviewPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const validLocale: Locale = isValidLocale(locale) ? locale : "en";
  const meta = getProtectedReviewMeta(slug);

  if (!meta) {
    notFound();
  }

  if (await hasReviewAccess(slug)) {
    redirect(`/${validLocale}/reviews/${slug}`);
  }

  return (
    <ReviewPasswordGate
      slug={slug}
      productName={meta.productName}
      version={meta.version}
      locale={validLocale}
    />
  );
}
