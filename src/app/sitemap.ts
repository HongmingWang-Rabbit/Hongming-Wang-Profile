import { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { getAllPosts } from "@/lib/blog";
import { getAllProjects } from "@/lib/projects";
import { getUnprotectedReviews } from "@/lib/reviews";
import { siteConfig } from "@/lib/constants";

const baseUrl = siteConfig.url;

export default function sitemap(): MetadataRoute.Sitemap {
  // Generate entries for each locale with full hreflang alternates
  const localeEntries = locales.map((locale) => ({
    url: `${baseUrl}/${locale}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: locale === "en" ? 1 : 0.9,
    alternates: {
      languages: {
        ...Object.fromEntries(
          locales.map((l) => [l, `${baseUrl}/${l}`])
        ),
        "x-default": `${baseUrl}/en`,
      },
    },
  }));

  // Also include the root URL pointing to the default locale
  const rootEntry = {
    url: baseUrl,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 1,
    alternates: {
      languages: {
        ...Object.fromEntries(
          locales.map((l) => [l, `${baseUrl}/${l}`])
        ),
        "x-default": `${baseUrl}/en`,
      },
    },
  };

  // Blog listing pages
  const blogListingEntries = locales.map((locale) => ({
    url: `${baseUrl}/${locale}/blog`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
    alternates: {
      languages: {
        ...Object.fromEntries(
          locales.map((l) => [l, `${baseUrl}/${l}/blog`])
        ),
        "x-default": `${baseUrl}/en/blog`,
      },
    },
  }));

  // Individual blog post pages
  const posts = getAllPosts();
  const blogPostEntries = posts.flatMap((post) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: {
        languages: {
          ...Object.fromEntries(
            locales.map((l) => [l, `${baseUrl}/${l}/blog/${post.slug}`])
          ),
          "x-default": `${baseUrl}/en/blog/${post.slug}`,
        },
      },
    }))
  );

  // Product Reviews listing pages
  const reviewListingEntries = locales.map((locale) => ({
    url: `${baseUrl}/${locale}/reviews`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
    alternates: {
      languages: {
        ...Object.fromEntries(
          locales.map((l) => [l, `${baseUrl}/${l}/reviews`])
        ),
        "x-default": `${baseUrl}/en/reviews`,
      },
    },
  }));

  // Individual Product Review pages (exclude password-protected reviews)
  const reviews = getUnprotectedReviews();
  const reviewEntries = reviews.flatMap((review) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}/reviews/${review.slug}`,
      lastModified: new Date(review.dateModified),
      changeFrequency: "monthly" as const,
      priority: 0.9,
      alternates: {
        languages: {
          ...Object.fromEntries(
            locales.map((l) => [l, `${baseUrl}/${l}/reviews/${review.slug}`])
          ),
          "x-default": `${baseUrl}/en/reviews/${review.slug}`,
        },
      },
    }))
  );

  // Machine-readable agent discovery files
  const agentDiscoveryEntries = [
    {
      url: `${baseUrl}/llms.txt`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/llms-full.txt`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    },
    ...reviews.map((review) => ({
      url: `${baseUrl}${review.markdownUrl}`,
      lastModified: new Date(review.dateModified),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  // Media listing pages
  const mediaEntries = locales.map((locale) => ({
    url: `${baseUrl}/${locale}/media`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
    alternates: {
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `${baseUrl}/${l}/media`])),
        "x-default": `${baseUrl}/en/media`,
      },
    },
  }));

  // Individual project detail pages
  const projectEntries = getAllProjects().flatMap((project) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}/projects/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: {
        languages: {
          ...Object.fromEntries(
            locales.map((l) => [l, `${baseUrl}/${l}/projects/${project.slug}`])
          ),
          "x-default": `${baseUrl}/en/projects/${project.slug}`,
        },
      },
    }))
  );

  return [
    rootEntry,
    ...localeEntries,
    ...reviewListingEntries,
    ...reviewEntries,
    ...blogListingEntries,
    ...blogPostEntries,
    ...projectEntries,
    ...mediaEntries,
    ...agentDiscoveryEntries,
  ];
}
