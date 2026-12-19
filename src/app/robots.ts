import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/en/reviews/mira-pro-v0-0-902",
        "/zh/reviews/mira-pro-v0-0-902",
        "/reviews/mira-pro-v0-0-902",
        "/api/reviews/",
      ],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
