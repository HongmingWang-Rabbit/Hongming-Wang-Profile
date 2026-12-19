import type { Metadata } from "next";
import { getDictionary } from "@/i18n/get-dictionary";
import { isValidLocale, locales, type Locale } from "@/i18n/config";
import { siteConfig, personalInfo } from "@/lib/constants";
import { getPublicReviewCards, getUnprotectedReviews, getLocalized } from "@/lib/reviews";
import { ReviewsListingClient } from "@/components/sections/reviews-listing";

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale: Locale = isValidLocale(locale) ? locale : "en";
  const dict = await getDictionary(validLocale);

  const title = `${dict.reviews.title} ${dict.reviews.titleHighlight}`;
  const description = dict.reviews.subtitle;

  return {
    title,
    description,
    alternates: {
      canonical: `${siteConfig.url}/${validLocale}/reviews`,
      languages: {
        en: `${siteConfig.url}/en/reviews`,
        zh: `${siteConfig.url}/zh/reviews`,
        "x-default": `${siteConfig.url}/en/reviews`,
      },
    },
    openGraph: {
      type: "website",
      locale: validLocale === "zh" ? "zh_CN" : "en_US",
      alternateLocale: validLocale === "zh" ? "en_US" : "zh_CN",
      url: `${siteConfig.url}/${validLocale}/reviews`,
      title,
      description,
      siteName: siteConfig.name,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [siteConfig.ogImage],
    },
  };
}

export default async function ReviewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const validLocale: Locale = isValidLocale(locale) ? locale : "en";
  const reviewCards = getPublicReviewCards();
  const publicReviews = getUnprotectedReviews();
  const baseUrl = siteConfig.url;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${baseUrl}/${validLocale}/reviews/#collection`,
      url: `${baseUrl}/${validLocale}/reviews`,
      name:
        validLocale === "zh"
          ? "产品深度评测 — 王弘铭 (Hongming Wang)"
          : "Hands-On Product Reviews — Hongming Wang",
      inLanguage: validLocale === "zh" ? "zh-Hans" : "en",
      author: { "@id": `${baseUrl}/#person`, name: personalInfo.name },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: publicReviews.map((r, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          url: `${baseUrl}/${validLocale}/reviews/${r.slug}`,
          name: getLocalized(r.title, validLocale),
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: validLocale === "zh" ? "首页" : "Home",
          item: `${baseUrl}/${validLocale}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: validLocale === "zh" ? "产品评测" : "Reviews",
          item: `${baseUrl}/${validLocale}/reviews`,
        },
      ],
    },
  ];

  return (
    <>
      {jsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ReviewsListingClient reviews={reviewCards} locale={validLocale} />
    </>
  );
}
