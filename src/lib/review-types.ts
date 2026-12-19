import type { Locale } from "@/i18n/config";

export interface LocalizedText {
  en: string;
  zh: string;
}

export interface ReviewFeatureVideo {
  slug: string;
  hero: boolean;
  group: "multi-agent" | "orchestration" | "browser-qa" | "economics";
  category: LocalizedText;
  title: LocalizedText;
  desc: LocalizedText;
  receipt: LocalizedText;
  caveat: LocalizedText;
  durationSec: number;
}

export interface TelemetryRow {
  agent: string;
  model: string;
  calls: number;
  errors: string;
  hasError: boolean;
  cacheHit: string;
  highCache?: boolean;
  outputSpeed: string;
  retailApi: string;
  miraCredits: string;
  multiplier: LocalizedText;
  isTotal?: boolean;
}

export interface ScorePointItem {
  pts: number;
  title: LocalizedText;
  evidence: LocalizedText;
}

export interface ScorecardAxis {
  id: string;
  label: LocalizedText;
  detail: LocalizedText;
  score: number;
  max: number;
  tone: "primary" | "blue" | "amber" | "rose";
  gained: ScorePointItem[];
  lost: ScorePointItem[];
}

export interface CompetitorRow {
  product: string;
  category: LocalizedText;
  oss: LocalizedText;
  models: LocalizedText;
  cloudMobile: LocalizedText;
  startingCost: LocalizedText;
  bestFit: LocalizedText;
  highlight?: boolean;
}

export interface ReviewFaqItem {
  q: LocalizedText;
  a: LocalizedText;
}

export interface ProductReview {
  slug: string;
  protected?: boolean;
  productName: string;
  productUrl: string;
  version: string;
  datePublished: string;
  dateModified: string;
  score: number;
  maxScore: number;
  verdictBadge: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  summaryBlock: LocalizedText;
  tags: string[];
  coverImage: string;
  pdfUrl: string;
  csvUrl: string;
  markdownUrl: string;
  hdBaseUrl: string;
  mediaBaseUrl: string;
  kpis: {
    value: string;
    label: LocalizedText;
    accent?: boolean;
  }[];
  scorecard: ScorecardAxis[];
  features: ReviewFeatureVideo[];
  telemetry: TelemetryRow[];
  evalDefects: {
    seeded: LocalizedText[];
    organic: LocalizedText[];
  };
  pros: LocalizedText[];
  cons: LocalizedText[];
  competitors: CompetitorRow[];
  faqs: ReviewFaqItem[];
}

export type PublicReviewCard =
  | {
      protected: true;
      slug: string;
      productName: string;
      version: string;
      datePublished: string;
      title: LocalizedText;
    }
  | {
      protected: false;
      slug: string;
      productName: string;
      version: string;
      datePublished: string;
      score: number;
      maxScore: number;
      verdictBadge: LocalizedText;
      title: LocalizedText;
      subtitle: LocalizedText;
      coverImage: string;
      pdfUrl: string;
      csvUrl: string;
      kpis: ProductReview["kpis"];
    };

export function getLocalized(text: LocalizedText, locale: Locale): string {
  return text[locale] ?? text.en;
}

export function formatReviewDate(dateString: string, locale: Locale): string {
  const [y, m, d] = dateString.split("-").map(Number);
  const date = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  return date.toLocaleDateString(locale === "zh" ? "zh-CN" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
