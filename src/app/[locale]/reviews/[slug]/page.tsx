import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale, type Locale } from "@/i18n/config";
import { siteConfig, personalInfo } from "@/lib/constants";
import {
  getReviewBySlug,
  getLocalized,
  type ProductReview,
} from "@/lib/reviews";
import { isReviewProtected } from "@/lib/review-auth";
import { hasReviewAccess } from "@/lib/review-auth-server";
import { ReviewPasswordGate } from "@/components/sections/review-password-gate";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const validLocale: Locale = isValidLocale(locale) ? locale : "en";
  const review = getReviewBySlug(slug);

  if (!review) return {};

  const isProtected = Boolean(review.protected || isReviewProtected(slug));
  const unlocked = isProtected ? await hasReviewAccess(slug) : true;

  if (isProtected && !unlocked) {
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

  const title = getLocalized(review.title, validLocale);
  const description = getLocalized(review.subtitle, validLocale);
  const canonicalUrl = `${siteConfig.url}/${validLocale}/reviews/${slug}`;

  return {
    title,
    description,
    ...(isProtected
      ? {
          robots: {
            index: false,
            follow: false,
            googleBot: {
              index: false,
              follow: false,
            },
          },
        }
      : {}),
    keywords:
      validLocale === "zh"
        ? [
            "Mira 评测",
            "mira.pro",
            "Mirasim",
            "AI Agent 工作台",
            "Claude Code",
            "OpenAI Codex",
            "Google Antigravity",
            "Computer Use",
            "多 Agent 编排",
            "Cursor 对比",
            "Grok Bot 对比",
            "Orca 对比",
            "T3 Code 对比",
            "Agent Plugins",
            "Hongming Wang",
          ]
        : [
            "Mira review",
            "mira.pro review",
            "Mirasim review",
            "Mira v0.0.902 benchmark",
            "Mira vs Cursor",
            "Mira vs Grok Bot",
            "Grok Bot",
            "Mira vs Orca",
            "Mira vs T3 Code",
            "AI agent workspace 2026",
            "Claude Code",
            "OpenAI Codex",
            "Google Antigravity",
            "Computer Use",
            "Mira eval",
            "Agent Plugins 1.0",
            "Hongming Wang",
          ],
    authors: [{ name: personalInfo.name, url: siteConfig.url }],
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${siteConfig.url}/en/reviews/${slug}`,
        zh: `${siteConfig.url}/zh/reviews/${slug}`,
        "x-default": `${siteConfig.url}/en/reviews/${slug}`,
      },
      types: {
        "text/markdown": `${siteConfig.url}${review.markdownUrl}`,
      },
    },
    openGraph: {
      type: "article",
      locale: validLocale === "zh" ? "zh_CN" : "en_US",
      alternateLocale: validLocale === "zh" ? "en_US" : "zh_CN",
      url: canonicalUrl,
      title,
      description,
      siteName: siteConfig.name,
      publishedTime: review.datePublished,
      modifiedTime: review.dateModified,
      authors: [personalInfo.name],
      tags: review.tags,
      images: [
        {
          url: review.coverImage,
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
      images: [review.coverImage],
      creator: "@" + personalInfo.name.replace(/\s/g, ""),
    },
  };
}

function generateReviewJsonLd(review: ProductReview, locale: Locale) {
  const baseUrl = siteConfig.url;
  const pageUrl = `${baseUrl}/${locale}/reviews/${review.slug}`;
  const headline = getLocalized(review.title, locale);
  const description = getLocalized(review.summaryBlock, locale);
  const inLanguage = locale === "zh" ? "zh-Hans" : "en";

  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "Review",
    "@id": `${pageUrl}/#review`,
    name: headline,
    url: pageUrl,
    inLanguage,
    datePublished: review.datePublished,
    dateModified: review.dateModified,
    reviewBody: description,
    author: {
      "@type": "Person",
      "@id": `${baseUrl}/#person`,
      name: personalInfo.name,
      url: baseUrl,
      jobTitle: "Co-founder & CTO, Enter OS",
    },
    publisher: {
      "@type": "Person",
      "@id": `${baseUrl}/#person`,
      name: personalInfo.name,
      url: baseUrl,
    },
    itemReviewed: {
      "@type": "SoftwareApplication",
      name: `${review.productName} ${review.version}`,
      alternateName: "Mirasim",
      softwareVersion: review.version,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "macOS, Linux, Windows, iOS, Android",
      url: review.productUrl,
      offers: {
        "@type": "AggregateOffer",
        lowPrice: "0",
        highPrice: "249",
        priceCurrency: "USD",
      },
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: review.score,
      bestRating: review.maxScore,
      worstRating: 0,
    },
    positiveNotes: {
      "@type": "ItemList",
      itemListElement: review.pros.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: getLocalized(p, locale),
      })),
    },
    negativeNotes: {
      "@type": "ItemList",
      itemListElement: review.cons.map((c, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: getLocalized(c, locale),
      })),
    },
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${pageUrl}/#article`,
    headline,
    description: getLocalized(review.subtitle, locale),
    image: `${baseUrl}${review.coverImage}`,
    datePublished: review.datePublished,
    dateModified: review.dateModified,
    inLanguage,
    proficiencyLevel: "Expert",
    keywords: review.tags.join(", "),
    url: pageUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
    author: {
      "@type": "Person",
      "@id": `${baseUrl}/#person`,
      name: personalInfo.name,
      url: baseUrl,
    },
    publisher: {
      "@type": "Person",
      "@id": `${baseUrl}/#person`,
      name: personalInfo.name,
    },
    isPartOf: {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}/#faq`,
    inLanguage,
    mainEntity: review.faqs.map((faq) => ({
      "@type": "Question",
      name: getLocalized(faq.q, locale),
      acceptedAnswer: {
        "@type": "Answer",
        text: getLocalized(faq.a, locale),
      },
    })),
  };

  const videoListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${pageUrl}/#videos`,
    name:
      locale === "zh"
        ? "Mira v0.0.902 实拍功能演示视频"
        : "Mira v0.0.902 Hands-On Feature Walkthrough Videos",
    itemListElement: review.features.map((f, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "VideoObject",
        name: getLocalized(f.title, locale),
        description: `${getLocalized(f.desc, locale)} ${getLocalized(f.receipt, locale)}`,
        thumbnailUrl: `${baseUrl}${review.mediaBaseUrl}/${f.slug}.webp`,
        contentUrl: `${baseUrl}${review.mediaBaseUrl}/${f.slug}.mp4`,
        uploadDate: review.datePublished,
        duration: `PT${f.durationSec}S`,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: locale === "zh" ? "首页" : "Home",
        item: `${baseUrl}/${locale}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: locale === "zh" ? "产品评测" : "Reviews",
        item: `${baseUrl}/${locale}/reviews`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${review.productName} ${review.version}`,
        item: pageUrl,
      },
    ],
  };

  return [reviewSchema, articleSchema, faqSchema, videoListSchema, breadcrumbSchema];
}

export default async function ReviewDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const validLocale: Locale = isValidLocale(locale) ? locale : "en";
  const review = getReviewBySlug(slug);

  if (!review) {
    notFound();
  }

  const isProtected = Boolean(review.protected || isReviewProtected(slug));
  const unlocked = isProtected ? await hasReviewAccess(slug) : true;

  if (isProtected && !unlocked) {
    return (
      <ReviewPasswordGate
        slug={review.slug}
        productName={review.productName}
        version={review.version}
        locale={validLocale}
      />
    );
  }

  const { MiraReviewDetail } = await import(
    "@/components/sections/mira-review-detail"
  );
  const schemas = isProtected ? [] : generateReviewJsonLd(review, validLocale);

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <MiraReviewDetail review={review} locale={validLocale} />
    </>
  );
}
