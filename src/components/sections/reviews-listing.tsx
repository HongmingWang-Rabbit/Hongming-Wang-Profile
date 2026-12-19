"use client";

import Link from "next/link";
import { Calendar, ArrowRight, FileText, Award, Sparkles, Database, Lock } from "lucide-react";
import { Navbar } from "@/components/ui/navbar";
import { Footer } from "@/components/ui/footer";
import { useDictionary } from "@/i18n/dictionary-provider";
import type { Locale } from "@/i18n/config";
import type { PublicReviewCard } from "@/lib/review-types";
import { getLocalized, formatReviewDate } from "@/lib/review-types";

interface ReviewsListingClientProps {
  reviews: PublicReviewCard[];
  locale: Locale;
}

export function ReviewsListingClient({
  reviews,
  locale,
}: ReviewsListingClientProps) {
  const { dictionary: t } = useDictionary();

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 md:pt-32">
        <section className="section-padding">
          <div className="container-custom max-w-5xl">
            {/* Header */}
            <header className="text-center mb-12 md:mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs font-mono uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                {locale === "zh"
                  ? "独立一手深度实测 · 数据可复核"
                  : "Independent Hands-On Benchmarks · Receipt-Backed"}
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                {t.reviews.title}{" "}
                <span className="gradient-text">{t.reviews.titleHighlight}</span>
              </h1>
              <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto text-base sm:text-lg">
                {t.reviews.subtitle}
              </p>
            </header>

            {/* Reviews Grid */}
            <div className="grid gap-8">
              {reviews.map((review) =>
                review.protected ? (
                  <article
                    key={review.slug}
                    className="group card overflow-hidden transition-all duration-300 hover:border-primary-500/50 hover:shadow-xl hover:shadow-primary-500/5 p-6 sm:p-8"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-primary-500/15 border border-primary-500/30 flex items-center justify-center text-primary-400 shrink-0">
                          <Lock className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="px-2.5 py-0.5 text-xs font-mono font-semibold bg-primary-500/15 text-primary-400 border border-primary-500/25 rounded-full">
                              {review.version}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/25 rounded-full">
                              <Lock className="w-3 h-3" />
                              {locale === "zh" ? "密码保护" : "Password Protected"}
                            </span>
                            <span className="flex items-center gap-1.5 text-xs text-neutral-500 font-mono">
                              <Calendar className="w-3.5 h-3.5" />
                              {formatReviewDate(review.datePublished, locale)}
                            </span>
                          </div>
                          <h2 className="text-xl sm:text-2xl font-bold mb-1.5 leading-snug group-hover:text-primary-400 transition-colors">
                            <Link href={`/${locale}/reviews/${review.slug}`}>
                              {getLocalized(review.title, locale)}
                            </Link>
                          </h2>
                          <p className="text-neutral-600 dark:text-neutral-400 text-sm sm:text-base">
                            {locale === "zh"
                              ? "此评测受密码保护，请输入密码解锁完整报告与附件。"
                              : "This review is password protected. Enter the password to unlock the full report and attachments."}
                          </p>
                        </div>
                      </div>
                      <Link
                        href={`/${locale}/reviews/${review.slug}`}
                        className="btn-primary text-sm py-2.5 px-5 shrink-0 self-start sm:self-center"
                      >
                        <Lock className="w-4 h-4" />
                        {locale === "zh" ? "输入密码查看" : "Unlock Review"}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </article>
                ) : (
                <article
                  key={review.slug}
                  className="group card overflow-hidden transition-all duration-300 hover:border-primary-500/50 hover:shadow-xl hover:shadow-primary-500/5"
                >
                  <div className="grid md:grid-cols-12">
                    {/* Preview Image */}
                    <Link
                      href={`/${locale}/reviews/${review.slug}`}
                      className="md:col-span-5 relative aspect-video md:aspect-auto bg-neutral-900 overflow-hidden block"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={review.coverImage}
                        alt={getLocalized(review.title, locale)}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-primary-500/40 text-xs font-mono font-semibold text-primary-300">
                        <Award className="w-3.5 h-3.5 text-primary-400" />
                        {review.score} / {review.maxScore}
                      </div>
                    </Link>

                    {/* Body */}
                    <div className="md:col-span-7 p-6 sm:p-8 flex flex-col gap-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 text-xs font-mono font-semibold bg-primary-500/15 text-primary-400 border border-primary-500/25 rounded-full">
                          {review.version}
                        </span>
                        <span className="px-2.5 py-0.5 text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full">
                          {getLocalized(review.verdictBadge, locale)}
                        </span>
                        <span className="ml-auto flex items-center gap-1.5 text-xs text-neutral-500 font-mono">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatReviewDate(review.datePublished, locale)}
                        </span>
                      </div>

                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold mb-2 leading-snug group-hover:text-primary-400 transition-colors">
                          <Link href={`/${locale}/reviews/${review.slug}`}>
                            {getLocalized(review.title, locale)}
                          </Link>
                        </h2>
                        <p className="text-neutral-600 dark:text-neutral-400 text-sm sm:text-base leading-relaxed">
                          {getLocalized(review.subtitle, locale)}
                        </p>
                      </div>

                      {/* KPI strip */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                        {review.kpis.map((kpi) => (
                          <div
                            key={kpi.value}
                            className="rounded-xl bg-neutral-100 dark:bg-dark-bg border border-neutral-200 dark:border-dark-border px-3 py-2"
                          >
                            <div className="font-mono text-sm font-bold text-primary-400">
                              {kpi.value}
                            </div>
                            <div className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate">
                              {getLocalized(kpi.label, locale)}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="flex flex-wrap items-center gap-3 pt-2 mt-auto">
                        <Link
                          href={`/${locale}/reviews/${review.slug}`}
                          className="btn-primary text-sm py-2.5 px-5"
                        >
                          {t.reviews.readFullReview}
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                        <a
                          href={review.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary text-xs py-2.5 px-4"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          {t.reviews.downloadPdf}
                        </a>
                        <a
                          href={review.csvUrl}
                          download
                          className="btn-secondary text-xs py-2.5 px-4"
                        >
                          <Database className="w-3.5 h-3.5" />
                          310-Call CSV
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
                )
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
