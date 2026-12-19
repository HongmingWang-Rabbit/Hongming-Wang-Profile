"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Download,
  Code2,
  X,
  Play,
  Shield,
  Cpu,
  Network,
  Puzzle,
  Sparkles,
  Award,
  ChevronDown,
  PlusCircle,
  MinusCircle,
} from "lucide-react";
import { Navbar } from "@/components/ui/navbar";
import { Footer } from "@/components/ui/footer";
import type { Locale } from "@/i18n/config";
import type { ProductReview, ReviewFeatureVideo } from "@/lib/review-types";
import { getLocalized, formatReviewDate } from "@/lib/review-types";
import { personalInfo } from "@/lib/constants";

interface MiraReviewDetailProps {
  review: ProductReview;
  locale: Locale;
}

type FilterKey = "all" | "multi-agent" | "orchestration" | "browser-qa" | "economics";

function MiraOfficialMark() {
  return (
    <span
      className="inline-flex items-center justify-center rounded-md bg-[#f8f6f2] px-1.5 py-1 border border-neutral-300/60"
      aria-hidden="true"
    >
      <svg
        width="22"
        height="15"
        viewBox="3 23 98 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g strokeWidth="13" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 84 C14 62 20 46 28 46 C36 46 38 58 38 84" stroke="#16181A" />
          <path
            d="M38 84 C40 54 50 30 63 30 C76 30 78 52 78 84 C80 70 86 62 94 58"
            stroke="#2A58C0"
          />
        </g>
      </svg>
    </span>
  );
}

export function MiraReviewDetail({ review, locale }: MiraReviewDetailProps) {
  const isZh = locale === "zh";
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [modalFeature, setModalFeature] = useState<ReviewFeatureVideo | null>(null);
  const [openAxes, setOpenAxes] = useState<Record<string, boolean>>({});
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  const allAxesOpen =
    review.scorecard.length > 0 &&
    review.scorecard.every((axis) => Boolean(openAxes[axis.id]));

  const toggleAxis = (id: string) => {
    setOpenAxes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAllAxes = () => {
    if (allAxesOpen) {
      setOpenAxes({});
    } else {
      const next: Record<string, boolean> = {};
      review.scorecard.forEach((a) => {
        next[a.id] = true;
      });
      setOpenAxes(next);
    }
  };

  // Auto-play visible muted video loops cleanly
  useEffect(() => {
    const videos = Array.from(document.querySelectorAll<HTMLVideoElement>("video.mira-loop-vid"));
    if (videos.length === 0 || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const v = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        }
      },
      { threshold: 0.25 }
    );

    videos.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, [activeFilter]);

  // Body scroll lock + Escape key for modal
  useEffect(() => {
    if (!modalFeature) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalFeature(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [modalFeature]);

  const heroFeatures = review.features.filter((f) => f.hero);

  const filterButtons: { key: FilterKey; label: string }[] = [
    { key: "all", label: isZh ? "全部功能 (8)" : "All Features (8)" },
    { key: "multi-agent", label: isZh ? "多模型与跨厂协作" : "Multi-Agent & Models" },
    { key: "orchestration", label: isZh ? "编排与 /goal" : "Orchestration & Goals" },
    { key: "browser-qa", label: isZh ? "浏览器与 /eval QA" : "Browser & /eval QA" },
    { key: "economics", label: isZh ? "Worktree 与成本账单" : "Worktrees & Cost Ledger" },
  ];

  const filteredFeatures = review.features.filter((f) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "economics" && f.slug === "mira-08-eval-and-usage-ledger") return true;
    return f.group === activeFilter;
  });

  const tocLinks = [
    { href: "#verdict", label: isZh ? "结论与评分" : "Verdict & Score" },
    { href: "#walkthroughs", label: isZh ? "8 段实录演示" : "8 Feature Loops" },
    { href: "#telemetry", label: isZh ? "310 次成本账单" : "310-Call Ledger" },
    { href: "#architecture", label: isZh ? "双代理 / 编排 / SDK" : "Proxy, Swarms & SDK" },
    { href: "#eval-pros-cons", label: isZh ? "优缺点与 /eval" : "Pros, Cons & /eval" },
    { href: "#comparison", label: isZh ? "10 款竞品横评" : "10-Tool Matrix" },
    { href: "#faq", label: "FAQ" },
  ];

  const barToneClass = (tone: "primary" | "blue" | "amber" | "rose") => {
    switch (tone) {
      case "primary":
        return "bg-primary-500";
      case "blue":
        return "bg-sky-500";
      case "amber":
        return "bg-amber-500";
      case "rose":
        return "bg-rose-500";
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 md:pt-28 pb-20">
        <article className="container-custom max-w-6xl">
          {/* Breadcrumb & back link */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-between gap-3 mb-8 text-sm text-neutral-500 dark:text-neutral-400"
          >
            <div className="flex items-center gap-2">
              <Link
                href={`/${locale}/reviews`}
                className="inline-flex items-center gap-1.5 hover:text-primary-400 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                {isZh ? "返回产品评测" : "All Product Reviews"}
              </Link>
              <span>/</span>
              <span className="text-neutral-300 font-mono text-xs">
                {review.productName} {review.version}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-primary-400" />
                {isZh ? "评测更新：" : "Last updated: "}
                <time dateTime={review.dateModified}>
                  {formatReviewDate(review.dateModified, locale)}
                </time>
              </span>
            </div>
          </nav>

          {/* Hero Section */}
          <header className="card p-6 sm:p-10 mb-8 relative overflow-hidden">
            <div
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary-500/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <MiraOfficialMark />
                  <span className="px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/25 text-primary-400 text-xs font-mono font-semibold uppercase tracking-wider">
                    {isZh ? "独立一手实测评测" : "Independent Hands-On Product Review"}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-dark-bg border border-dark-border text-neutral-300 text-xs font-mono">
                    {review.version} · macOS ARM64
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] mb-4">
                  {getLocalized(review.title, locale)}
                </h1>

                <p className="text-base sm:text-lg text-neutral-400 leading-relaxed mb-6">
                  {getLocalized(review.subtitle, locale)}
                </p>

                {/* Author Attribution for E-E-A-T */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-neutral-400 mb-6">
                  <span>
                    {isZh ? "评测作者：" : "Reviewed by "}
                    <Link
                      href={`/${locale}`}
                      className="text-neutral-100 font-semibold hover:text-primary-400 transition-colors"
                    >
                      {personalInfo.name}
                    </Link>
                    <span className="text-neutral-500">
                      {" "}
                      ({isZh ? "Enter OS 联合创始人兼 CTO" : "Co-founder & CTO, Enter OS"})
                    </span>
                  </span>
                  <span className="text-neutral-600">·</span>
                  <a
                    href={review.productUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary-400 hover:underline font-mono"
                  >
                    mira.pro
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Primary Actions */}
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={review.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-sm"
                  >
                    <FileText className="w-4 h-4" />
                    {isZh ? "阅读 11 页完整评测 PDF" : "Read 11-Page Review PDF"}
                  </a>
                  <a href={review.csvUrl} download className="btn-secondary text-sm">
                    <Download className="w-4 h-4" />
                    {isZh ? "下载 310 次 CSV 账单" : "Download 310-Call CSV"}
                  </a>
                  <a
                    href={review.markdownUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary text-sm font-mono"
                  >
                    <Code2 className="w-4 h-4" />
                    Markdown (.md)
                  </a>
                </div>
              </div>

              {/* Score Badge */}
              <div className="shrink-0 lg:w-56 rounded-2xl bg-dark-bg border border-dark-border p-6 text-center flex flex-col justify-center">
                <div className="inline-flex items-center justify-center gap-1.5 text-xs font-mono uppercase tracking-widest text-primary-400 mb-2">
                  <Award className="w-4 h-4" />
                  {isZh ? "综合加权得分" : "Final Score"}
                </div>
                <div className="text-5xl font-bold font-mono text-white leading-none">
                  {review.score}
                  <span className="text-xl text-neutral-500 font-normal">
                    /{review.maxScore}
                  </span>
                </div>
                <div className="mt-3 pt-3 border-t border-dark-border text-xs font-semibold text-emerald-400">
                  {getLocalized(review.verdictBadge, locale)}
                </div>
              </div>
            </div>

            {/* KPI Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-8 pt-6 border-t border-dark-border">
              {review.kpis.map((kpi) => (
                <div
                  key={kpi.value}
                  className="rounded-xl bg-dark-bg/80 border border-dark-border p-4"
                >
                  <div
                    className={`font-mono text-xl sm:text-2xl font-bold ${
                      kpi.accent ? "text-primary-400" : "text-white"
                    }`}
                  >
                    {kpi.value}
                  </div>
                  <div className="text-xs text-neutral-400 mt-1">
                    {getLocalized(kpi.label, locale)}
                  </div>
                </div>
              ))}
            </div>
          </header>

          {/* Sticky Quick Section Nav */}
          <nav
            aria-label={isZh ? "评测章节导航" : "Review sections"}
            className="flex items-center gap-2 overflow-x-auto pb-2 mb-10 no-scrollbar"
          >
            {tocLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-dark-card border border-dark-border text-neutral-300 hover:border-primary-500 hover:text-primary-400 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* SECTION 1: DIRECT ANSWER / DEFINITION BLOCK + SCORECARD (GEO Extractable) */}
          <section id="verdict" className="mb-16 scroll-mt-24">
            <div className="grid lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 card p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-primary-400 mb-2">
                    {isZh ? "核心定义与一句话结论" : "TL;DR VERDICT · WHAT IS MIRA?"}
                  </div>
                  <h2 className="text-2xl font-bold mb-3">
                    {isZh
                      ? "Mira（mira.pro）值不值得用？"
                      : "What is Mira (mira.pro) and is it worth using in 2026?"}
                  </h2>
                  <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                    {getLocalized(review.summaryBlock, locale)}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-dark-border text-xs text-neutral-400 leading-relaxed">
                  <strong className="text-neutral-200">
                    {isZh ? "评测纪律与样本：" : "Methodology & Evidence: "}
                  </strong>
                  {isZh
                    ? "全部实测运行在干净隔离仓库（mira-eval-lab-2026-12-18）及虚构预约/发票测试页中，零私密仓库或密钥泄漏。逐次调用数据直接导出自 mirasim ui-cli traffic calls。"
                    : "All hands-on runs executed inside an isolated sandbox repo (mira-eval-lab-2026-12-18) using synthetic invoice and booking fixtures. Every cost/latency figure comes straight from mirasim ui-cli traffic calls."}
                </div>
              </div>

              <div className="lg:col-span-7 card p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <div className="text-xs font-mono uppercase tracking-widest text-primary-400 mb-1">
                      {isZh ? "七维量化评分表" : "WEIGHTED 100-POINT SCORECARD"}
                    </div>
                    <h3 className="text-xl font-bold">
                      {isZh
                        ? "分项得分明细（总分 84 / 100）"
                        : "Dimension Breakdown (84 / 100 Total)"}
                    </h3>
                    <p className="text-xs text-neutral-400 mt-1">
                      {isZh
                        ? "点击任意维度展开逐分加分项与扣分证据（+84 得分 / -16 扣分）"
                        : "Click any dimension to inspect every single point gained & lost (+84 gained / -16 lost)"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={toggleAllAxes}
                      className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-dark-bg border border-dark-border text-neutral-300 hover:border-primary-500 hover:text-primary-400 transition-colors"
                    >
                      {allAxesOpen
                        ? isZh
                          ? "收起全部"
                          : "Collapse all"
                        : isZh
                          ? `展开全部 (${review.scorecard.length})`
                          : `Expand all (${review.scorecard.length})`}
                    </button>
                    <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20">
                      {review.version}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {review.scorecard.map((axis) => {
                    const pct = Math.round((axis.score / axis.max) * 100);
                    const lostPts = axis.max - axis.score;
                    const isOpen = Boolean(openAxes[axis.id]);
                    const panelId = `scorecard-panel-${axis.id}`;

                    return (
                      <div
                        key={axis.id}
                        className={`rounded-xl border transition-colors ${
                          isOpen
                            ? "bg-dark-bg/90 border-primary-500/45"
                            : "bg-dark-bg/50 border-dark-border hover:border-neutral-700"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleAxis(axis.id)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="w-full text-left p-3.5 sm:p-4 focus:outline-none"
                        >
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-neutral-100 leading-snug">
                                {getLocalized(axis.label, locale)}
                              </div>
                              <div className="text-xs text-neutral-400 mt-0.5">
                                {getLocalized(axis.detail, locale)}
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 font-mono text-[11px] text-emerald-400">
                                +{axis.score}
                              </span>
                              <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded bg-rose-500/10 border border-rose-500/20 font-mono text-[11px] text-rose-400">
                                -{lostPts}
                              </span>
                              <span className="font-mono text-sm font-bold text-neutral-100">
                                {axis.score} / {axis.max}
                              </span>
                              <ChevronDown
                                className={`w-4 h-4 text-neutral-400 transition-transform duration-200 ${
                                  isOpen ? "rotate-180 text-primary-400" : ""
                                }`}
                              />
                            </div>
                          </div>
                          <div className="h-2 w-full rounded-full bg-dark-card border border-dark-border overflow-hidden">
                            <div
                              className={`h-full rounded-full ${barToneClass(axis.tone)}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </button>

                        {/* Always mounted in SSR HTML for SEO/GEO extractability; smoothly animated via CSS grid-rows */}
                        <div
                          id={panelId}
                          className={`grid transition-all duration-300 ease-out ${
                            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <div className="px-3.5 sm:px-4 pb-4 pt-2 border-t border-dark-border/70">
                              <div className="grid sm:grid-cols-2 gap-3">
                                {/* Points Gained */}
                                <div className="rounded-lg bg-emerald-500/[0.04] border border-emerald-500/20 p-3">
                                  <div className="flex items-center justify-between gap-2 mb-2">
                                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                                      <PlusCircle className="w-3.5 h-3.5" />
                                      {isZh ? "得分细项" : "Points Gained"}
                                    </span>
                                    <span className="font-mono text-xs font-bold text-emerald-400">
                                      +{axis.score} {isZh ? "分" : "pts"}
                                    </span>
                                  </div>
                                  <ul className="space-y-2">
                                    {axis.gained.map((item) => (
                                      <li key={item.title.en} className="text-xs leading-relaxed">
                                        <div className="flex items-start gap-2">
                                          <span className="shrink-0 mt-0.5 px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-mono text-[11px] font-bold">
                                            +{item.pts}
                                          </span>
                                          <div>
                                            <div className="font-semibold text-neutral-100">
                                              {getLocalized(item.title, locale)}
                                            </div>
                                            <div className="text-neutral-400 mt-0.5">
                                              {getLocalized(item.evidence, locale)}
                                            </div>
                                          </div>
                                        </div>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                {/* Points Lost */}
                                <div className="rounded-lg bg-rose-500/[0.04] border border-rose-500/20 p-3">
                                  <div className="flex items-center justify-between gap-2 mb-2">
                                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-rose-400">
                                      <MinusCircle className="w-3.5 h-3.5" />
                                      {isZh ? "扣分细项" : "Points Lost"}
                                    </span>
                                    <span className="font-mono text-xs font-bold text-rose-400">
                                      -{lostPts} {isZh ? "分" : "pts"}
                                    </span>
                                  </div>
                                  <ul className="space-y-2">
                                    {axis.lost.map((item) => (
                                      <li key={item.title.en} className="text-xs leading-relaxed">
                                        <div className="flex items-start gap-2">
                                          <span className="shrink-0 mt-0.5 px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-300 font-mono text-[11px] font-bold">
                                            -{item.pts}
                                          </span>
                                          <div>
                                            <div className="font-semibold text-neutral-100">
                                              {getLocalized(item.title, locale)}
                                            </div>
                                            <div className="text-neutral-400 mt-0.5">
                                              {getLocalized(item.evidence, locale)}
                                            </div>
                                          </div>
                                        </div>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>

                              <div className="mt-2.5 flex items-center justify-end font-mono text-[11px] text-neutral-400">
                                {isZh
                                  ? `本项核算：满分 ${axis.max} − 扣分 ${lostPts} = 实得 ${axis.score} / ${axis.max} 分`
                                  : `Rubric audit: ${axis.max} max − ${lostPts} deducted = ${axis.score} / ${axis.max} pts`}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: 3-ARC HERO SHOWCASE + FILTERABLE 8-VIDEO LIBRARY */}
          <section id="walkthroughs" className="mb-16 scroll-mt-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-primary-400 mb-2">
                  {isZh ? "核心实录循环演示" : "SIGNATURE WORKFLOWS · REAL FOOTAGE"}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold">
                  {isZh
                    ? "第一天就能直接感受到的三个核心能力"
                    : "The three workflows you actually feel on day one."}
                </h2>
              </div>
              <p className="text-sm text-neutral-400 max-w-md">
                {isZh
                  ? "静音 21 秒循环实拍。点击任意卡片可放大至 1080p 完整播放，并查看实测数据与踩坑说明。"
                  : "Silent 21-second real loops playing inline. Click any card for full 1080p modal playback with measured receipts."}
              </p>
            </div>

            {/* 3-Card Hero Arc */}
            <div className="grid md:grid-cols-3 gap-5 mb-12">
              {heroFeatures.map((f) => (
                <article
                  key={f.slug}
                  role="button"
                  tabIndex={0}
                  onClick={() => setModalFeature(f)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setModalFeature(f);
                    }
                  }}
                  className="group card overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-primary-500/60 hover:shadow-xl hover:shadow-primary-500/10 text-left"
                >
                  <div className="relative aspect-video bg-neutral-900 border-b border-dark-border overflow-hidden">
                    <video
                      className="mira-loop-vid w-full h-full object-cover"
                      src={`${review.mediaBaseUrl}/${f.slug}.mp4`}
                      poster={`${review.mediaBaseUrl}/${f.slug}.webp`}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-3 h-3 fill-current" />
                      {isZh ? "放大 1080p" : "Expand 1080p"}
                    </span>
                  </div>
                  <div className="p-5 flex flex-col gap-2.5 flex-1">
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-primary-400">
                      {getLocalized(f.category, locale)}
                    </span>
                    <h3 className="text-lg font-bold leading-snug text-neutral-100 group-hover:text-primary-300 transition-colors">
                      {getLocalized(f.title, locale)}
                    </h3>
                    <p className="text-sm text-neutral-400 leading-relaxed">
                      {getLocalized(f.desc, locale)}
                    </p>
                    <div className="mt-auto pt-3 border-t border-dark-border/60 font-mono text-xs text-emerald-400">
                      ✓ {getLocalized(f.receipt, locale)}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Complete Filterable 8-Video Library */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-primary-400 mb-1">
                  {isZh ? "完整 8 项实测演示库" : "COMPLETE 8-VIDEO FEATURE LIBRARY"}
                </div>
                <h3 className="text-2xl font-bold">
                  {isZh
                    ? "Mira v0.0.902 全部 hands-on 实测场景"
                    : "Everything we hands-on tested inside Mira v0.0.902"}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {filterButtons.map((btn) => (
                  <button
                    key={btn.key}
                    type="button"
                    onClick={() => setActiveFilter(btn.key)}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                      activeFilter === btn.key
                        ? "bg-primary-500 text-white border-primary-500"
                        : "bg-dark-card text-neutral-300 border-dark-border hover:border-primary-500/60"
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {filteredFeatures.map((f) => (
                <article
                  key={f.slug}
                  role="button"
                  tabIndex={0}
                  onClick={() => setModalFeature(f)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setModalFeature(f);
                    }
                  }}
                  className="group card overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-primary-500/60 text-left"
                >
                  <div className="relative aspect-video bg-neutral-900 border-b border-dark-border overflow-hidden">
                    <video
                      className="mira-loop-vid w-full h-full object-cover"
                      src={`${review.mediaBaseUrl}/${f.slug}.mp4`}
                      poster={`${review.mediaBaseUrl}/${f.slug}.webp`}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-3 h-3 fill-current" />
                      {isZh ? "放大 1080p" : "Expand 1080p"}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col gap-2.5 flex-1">
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-primary-400">
                      {getLocalized(f.category, locale)}
                    </span>
                    <h4 className="text-xl font-bold leading-snug text-neutral-100 group-hover:text-primary-300 transition-colors">
                      {getLocalized(f.title, locale)}
                    </h4>
                    <p className="text-sm text-neutral-400 leading-relaxed">
                      {getLocalized(f.desc, locale)}
                    </p>
                    <div className="mt-1 inline-block self-start px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs">
                      {getLocalized(f.caveat, locale)}
                    </div>
                    <div className="mt-auto pt-3 border-t border-dark-border/60 font-mono text-xs text-emerald-400">
                      ✓ {getLocalized(f.receipt, locale)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* SECTION 3: 310-CALL COST & SPEED TELEMETRY LEDGER */}
          <section id="telemetry" className="card p-6 sm:p-8 mb-14 scroll-mt-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-primary-400 mb-1.5">
                  EXPORTED FROM MIRASIM UI-CLI TRAFFIC CALLS
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold">
                  {isZh
                    ? "310 次真实调用成本与速度账单"
                    : "310-Call Measured Cost, Cache & Speed Ledger"}
                </h2>
              </div>
              <a
                href={review.csvUrl}
                download
                className="btn-secondary text-xs py-2 px-4 shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                {isZh ? "下载原始 CSV (310 行)" : "Download Raw CSV (310 Rows)"}
              </a>
            </div>

            <p className="text-sm text-neutral-400 mb-5">
              {isZh
                ? "严格过滤至干净的评测工作区（mira-eval-lab-2026-12-18、4 个 Git worktree 与 assistants），按 2026 年 12 月 18 日官方 API 零售价核对。"
                : "Filtered strictly to our clean evaluation workspaces (mira-eval-lab-2026-12-18, 4 Git worktrees, and assistants). Published Mira credit multipliers verified Dec 18, 2026 against retail API list rates."}
            </p>

            <div className="overflow-x-auto rounded-xl border border-dark-border">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-dark-bg text-neutral-400 uppercase font-mono text-[11px] tracking-wider">
                    <th className="py-3 px-4 border-b border-dark-border">
                      {isZh ? "Agent 与模型" : "Agent & Model"}
                    </th>
                    <th className="py-3 px-3 border-b border-dark-border">
                      {isZh ? "调用" : "Calls"}
                    </th>
                    <th className="py-3 px-3 border-b border-dark-border">
                      {isZh ? "报错" : "Errors"}
                    </th>
                    <th className="py-3 px-3 border-b border-dark-border">
                      {isZh ? "缓存命中" : "Cache Hit"}
                    </th>
                    <th className="py-3 px-3 border-b border-dark-border">
                      {isZh ? "输出速度" : "Speed"}
                    </th>
                    <th className="py-3 px-3 border-b border-dark-border">
                      {isZh ? "官方 API 估算" : "Retail API"}
                    </th>
                    <th className="py-3 px-3 border-b border-dark-border">
                      {isZh ? "Mira 积分" : "Mira Credits"}
                    </th>
                    <th className="py-3 px-4 border-b border-dark-border">
                      {isZh ? "有效倍率" : "Multiplier"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {review.telemetry.map((row) => (
                    <tr
                      key={`${row.agent}-${row.model}`}
                      className={
                        row.isTotal
                          ? "bg-primary-500/10 font-semibold text-white"
                          : "border-b border-dark-border/60 hover:bg-white/[0.02]"
                      }
                    >
                      <td className="py-3 px-4 whitespace-nowrap">
                        <strong className="text-neutral-100">{row.agent}</strong>{" "}
                        <span className="text-neutral-400">· {row.model}</span>
                      </td>
                      <td className="py-3 px-3 font-mono">{row.calls}</td>
                      <td
                        className={`py-3 px-3 font-mono ${
                          row.hasError ? "text-amber-400" : "text-neutral-400"
                        }`}
                      >
                        {row.errors}
                      </td>
                      <td
                        className={`py-3 px-3 font-mono ${
                          row.highCache ? "text-emerald-400 font-semibold" : "text-neutral-300"
                        }`}
                      >
                        {row.cacheHit}
                      </td>
                      <td className="py-3 px-3 font-mono text-neutral-300">{row.outputSpeed}</td>
                      <td className="py-3 px-3 font-mono text-neutral-200">{row.retailApi}</td>
                      <td className="py-3 px-3 font-mono text-primary-400 font-semibold">
                        {row.miraCredits}
                      </td>
                      <td className="py-3 px-4 font-mono text-emerald-400 font-semibold whitespace-nowrap">
                        {getLocalized(row.multiplier, locale)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 rounded-xl bg-dark-bg border border-dark-border p-4 text-xs sm:text-sm text-neutral-300 leading-relaxed">
              <strong className="text-primary-400">
                {isZh ? "路由拆分与订阅真相：" : "Route Split & Subscription Clarity: "}
              </strong>
              {isZh ? (
                <>
                  310 次实测调用中，<strong>305 次</strong>经由{" "}
                  <code className="px-1.5 py-0.5 rounded bg-dark-card text-primary-300 font-mono">
                    relay.mirasim.ai
                  </code>
                  （Personal credit）路由；<strong>5 次</strong>（1 次 Antigravity Gemini 4 + 4 次本地 Claude）直连自有账号，消耗{" "}
                  <strong>$0 Mira 积分</strong>。官方标注的{" "}
                  <strong>2×–10× 省钱倍率仅适用于 Mira Credits 对比官方 API 零售价</strong>
                  ——不适用于自有 Claude Max/Pro 或 ChatGPT 订阅配额。
                </>
              ) : (
                <>
                  Of 310 measured calls, <strong>305</strong> routed through{" "}
                  <code className="px-1.5 py-0.5 rounded bg-dark-card text-primary-300 font-mono">
                    relay.mirasim.ai
                  </code>{" "}
                  (Personal credit) and <strong>5</strong> (1 Antigravity Gemini 4 + 4 local Claude) ran direct on own accounts at{" "}
                  <strong>$0 Mira credits</strong>. Published{" "}
                  <strong>2×–10× savings apply strictly to Mira Credits vs retail API prices</strong>
                  —never to your own Claude Max/Pro or ChatGPT subscription quotas.
                </>
              )}
            </div>
          </section>

          {/* SECTION 4: DEEP ARCHITECTURE — TWO-PROXY, AGENT PM SWARMS, CROSS-MACHINE MESH, PLUGIN SDK */}
          <section id="architecture" className="card p-6 sm:p-8 mb-14 scroll-mt-24">
            <div className="text-xs font-mono uppercase tracking-widest text-primary-400 mb-1.5">
              {isZh ? "底层架构深度拆解 · PDF 第 8–9 页" : "DEEP ARCHITECTURE · PAGES 8–9 OF PDF"}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              {isZh
                ? "双代理隐私/计费取舍、Agent PM 集群编排、跨机通信与插件 SDK"
                : "Two-Proxy Tradeoffs, Agent PM Swarms, Cross-Machine Mesh & Plugin SDK"}
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 max-w-4xl mb-8 leading-relaxed">
              {isZh
                ? "即使运行本地自己的 claude 或 codex 二进制，Mira 也会把“本地执行哪个 CLI”和“谁来买单”拆开：所有请求先经过本机 127.0.0.1 回环代理实现统计与同对话切模型，再由 relay.mode 决定直连官方（local）还是走 Mira 云中转（relay.mirasim.ai）。"
                : "Even with your own local claude or codex CLI binary, Mira separates which CLI executes locally from who pays for tokens. Requests pass through a local 127.0.0.1 loopback proxy for telemetry and mid-session switching; your relay.mode controls whether traffic goes direct to your provider (local) or through Mira's cloud gateway (relay.mirasim.ai)."}
            </p>

            {/* 4.1 Cloud Relay ON vs OFF */}
            <div className="mb-10">
              <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2 mb-3">
                <Shield className="w-5 h-5 text-primary-400" />
                {isZh
                  ? "1. Cloud Relay 开启 vs 关闭：你得到什么、失去什么"
                  : "1. Cloud Relay ON vs OFF — What You Gain & What You Lose"}
              </h3>

              <div className="overflow-x-auto rounded-xl border border-dark-border mb-4">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-dark-bg text-neutral-400 uppercase font-mono text-[11px] tracking-wider">
                      <th className="py-3 px-4 border-b border-dark-border w-[20%]">
                        {isZh ? "模式" : "Mode"}
                      </th>
                      <th className="py-3 px-4 border-b border-dark-border w-[22%]">
                        {isZh ? "网络路径与计费" : "Network Path & Billing"}
                      </th>
                      <th className="py-3 px-4 border-b border-dark-border w-[29%]">
                        {isZh ? "你得到什么" : "What You Gain"}
                      </th>
                      <th className="py-3 px-4 border-b border-dark-border w-[29%]">
                        {isZh ? "你失去什么" : "What You Lose"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-dark-border/60 align-top">
                      <td className="py-3.5 px-4">
                        <strong className="text-white block">Cloud Relay ON</strong>
                        <code className="text-xs text-primary-400 font-mono">
                          relay.mode=cloud
                        </code>
                        <div className="text-xs text-neutral-500 mt-0.5">
                          Personal / Space Credit
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-neutral-300">
                        Mac →{" "}
                        <code className="text-xs text-primary-300 font-mono">
                          relay.mirasim.ai
                        </code>{" "}
                        → Provider.
                        <div className="font-semibold text-white mt-1">
                          {isZh ? "扣减 Mira 积分" : "Bills Mira Credits"}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-neutral-300 leading-relaxed">
                        {isZh
                          ? "对比官方 API 零售价 2×–10×（Opus/Sonnet 2×、限时 GPT-6.3 Astra 10×）；单余额通用 22 模型；绕过 5h/7d 订阅限频；团队共享 Space Credit；35 平台实时社交数据。"
                          : "2×–10× vs retail API (2× Opus/Sonnet, 10× limited-time GPT-6.3 Astra); 1 balance across 22 models; bypasses 5h/7d sub caps; shared Space Credit; 35-platform Live Social Data."}
                      </td>
                      <td className="py-3.5 px-4 text-neutral-300 leading-relaxed">
                        {isZh
                          ? "提示词与代码经过 Mira 中转；实测 5.5% 非 200 报错率；若已有 Claude Max / ChatGPT Pro 属于重复付费；中国大陆与澳门受地区限制。"
                          : "Prompts & code traverse Mira's relay; observed 5.5% non-200 error rate; double-pays if you already hold Claude Max/ChatGPT Pro; geo-blocked in mainland China & Macau."}
                      </td>
                    </tr>
                    <tr className="align-top">
                      <td className="py-3.5 px-4">
                        <strong className="text-white block">Cloud Relay OFF</strong>
                        <code className="text-xs text-emerald-400 font-mono">
                          relay.mode=local
                        </code>
                        <div className="text-xs text-neutral-500 mt-0.5">
                          Agent / Model Account
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-neutral-300">
                        Mac → Anthropic / OpenAI / Google / Ollama.
                        <div className="font-semibold text-emerald-400 mt-1">
                          {isZh ? "$0 Mira 积分" : "$0 Mira credits"}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-neutral-300 leading-relaxed">
                        {isZh
                          ? "严格本地隐私边界（不经过 Mira 服务器）；直接使用已付订阅/API Key；零中转报错；保留约 90% Mira 能力（11 CLI、worktree、Computer Use、/eval、故障切换）。"
                          : "Strict local-only privacy boundary (never touches Mira servers); uses subscriptions/keys you already pay for; zero relay errors; keeps ~90% of Mira (11 CLIs, worktrees, Computer Use, /eval, failover)."}
                      </td>
                      <td className="py-3.5 px-4 text-neutral-300 leading-relaxed">
                        {isZh
                          ? "无 2×–10× 折扣（自有 Claude/ChatGPT 订阅按 1× 正常扣量）；个人订阅无法团队共享；无积分余额时不能用 35 平台实时数据。"
                          : "No 2×–10× multiplier (own Claude/ChatGPT subs burn at standard 1× rate); no team sharing of personal subs; no 35-platform Live Social Data without credit balance."}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="rounded-xl bg-dark-bg border-l-4 border-primary-500 border-y border-r border-dark-border p-4 text-xs sm:text-sm text-neutral-300 leading-relaxed">
                <strong className="text-white">
                  {isZh ? "推荐混合策略：" : "Recommended Hybrid Pattern: "}
                </strong>
                {isZh ? (
                  <>
                    默认执行{" "}
                    <code className="px-1.5 py-0.5 rounded bg-dark-card text-primary-300 font-mono">
                      mirasim ui-cli --port 4970 config set relay.mode=local
                    </code>
                    ，让私密仓库不经过{" "}
                    <code className="text-primary-300 font-mono">relay.mirasim.ai</code>{" "}
                    并白嫖已有订阅；仅在 5h 限频溢出、非敏感仓库 10× Codex 并发或查 35 平台实时数据时，单会话切到{" "}
                    <code className="text-primary-300 font-mono">Personal credit</code>。
                    （如需同时关停本地回环元数据记录，可加{" "}
                    <code className="text-primary-300 font-mono">
                      touch ~/.mirasim/capture.off
                    </code>{" "}
                    与 <code className="text-primary-300 font-mono">MIRASIM_ANALYTICS=0</code>。）
                  </>
                ) : (
                  <>
                    Default to{" "}
                    <code className="px-1.5 py-0.5 rounded bg-dark-card text-primary-300 font-mono">
                      mirasim ui-cli --port 4970 config set relay.mode=local
                    </code>{" "}
                    so private repos stay off{" "}
                    <code className="text-primary-300 font-mono">relay.mirasim.ai</code> and use
                    existing subscriptions at $0 Mira cost; flip individual sessions to{" "}
                    <code className="text-primary-300 font-mono">Personal credit</code> only for
                    5h-cap overflow, non-sensitive 10× Codex worktree bursts, or Live Social Data.{" "}
                    <em>
                      (Local loopback metadata logging also disables via{" "}
                      <code className="text-primary-300 font-mono">
                        touch ~/.mirasim/capture.off
                      </code>{" "}
                      + <code className="text-primary-300 font-mono">MIRASIM_ANALYTICS=0</code>.)
                    </em>
                  </>
                )}
              </div>
            </div>

            {/* 4.2 Agent PM Swarms & Hard Guardrails */}
            <div className="mb-10">
              <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2 mb-4">
                <Cpu className="w-5 h-5 text-primary-400" />
                {isZh
                  ? "2. Agent PM 带领 Agent 集群与硬性防失控熔断"
                  : "2. Agent PM Leading an Agent Swarm & Hard Guardrails"}
              </h3>
              <div className="grid md:grid-cols-2 gap-5">
                <div className="rounded-2xl bg-dark-bg border border-dark-border p-5">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-primary-400 font-semibold">
                      {isZh ? "三大编排原语" : "Three Swarm Primitives"}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      MIXED VERIFIED / DOC
                    </span>
                  </div>
                  <ul className="space-y-2.5 text-sm text-neutral-300 list-disc pl-5">
                    <li>
                      <strong className="text-white">
                        {isZh ? "可视化委派图（Can call）：" : "Visual Delegation Graph (Can call): "}
                      </strong>
                      {isZh
                        ? "在 Members（v0.0.787+）拖拽配置各助手的调用权限，让专属 Agent PM 向下调度 Architect、Coder 与 QA，不再局限于扁平分发。"
                        : "Under Members (v0.0.787+), drag edges defining which assistants each assistant can invoke — enabling a dedicated Agent PM to lead Architect, Coder, and QA."}
                    </li>
                    <li>
                      <strong className="text-white">
                        {isZh ? "动态集群拉起（start_session）：" : "Dynamic Session Swarm (start_session): "}
                      </strong>
                      {isZh
                        ? "互联会话暴露 start_session、list_sessions、read_session 与 send_session_message，可动态在任意 CLI、模型或 worktree 拉起子 Worker 并等待回复。"
                        : "Connected sessions expose start_session, list_sessions, read_session, and send_session_message to spawn new workers dynamically on any CLI, model, or worktree."}
                    </li>
                    <li>
                      <strong className="text-white">
                        {isZh ? "Goal Room 任务有向图（/goal）：" : "Goal Room Mission Graph (/goal): "}
                      </strong>
                      {isZh
                        ? "按 Aligning → Confirm Spec → Critical Path → Blocked-Worker Gates → Evidence Acceptance 推进，仅在涉及范围变更或不可逆风险时暂停确认。"
                        : "Orchestrates a formal DAG (Aligning → Confirm Spec → Critical Path → Blocked-Worker Gates → Evidence Acceptance), pausing only for scope, safety, or irreversible decisions."}
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl bg-amber-500/[0.04] border border-amber-500/25 p-5">
                  <div className="font-mono text-xs uppercase tracking-wider text-amber-400 font-semibold mb-3">
                    {isZh ? "硬性熔断护栏与运行上限" : "Hard Swarm Guardrails & Ceilings"}
                  </div>
                  <ul className="space-y-2.5 text-sm text-neutral-300 list-disc pl-5">
                    <li>
                      <strong className="text-white">
                        {isZh ? "限流与去重：" : "Burst & Dedup Caps: "}
                      </strong>
                      {isZh
                        ? "单次突发上限 30 条，之后限速 1 条 / 2 秒；30 秒内向同一会话发相同文本自动丢弃。"
                        : "30-message burst cap, then 1 msg / 2s; identical text sent to the same session within 30s is dropped."}
                    </li>
                    <li>
                      <strong className="text-white">
                        {isZh ? "防死循环熔断器：" : "Runaway Loop Breakers: "}
                      </strong>
                      {isZh
                        ? "硬性 24 跳转发链上限 + 乒乓熔断（无人工介入下 5 分钟内来回 12 条立即停机）。"
                        : "Hard 24-hop relay chain limit plus a ping-pong circuit breaker halting after 12 back-and-forth messages in 5 minutes with no human input."}
                    </li>
                    <li>
                      <strong className="text-white">
                        {isZh ? "载荷上限（实测验证）：" : "Payload Ceilings (Verified): "}
                      </strong>
                      {isZh
                        ? "read_session 仅摘要最近 4 轮且上限 2 KB；send_session_message 上限 8 KB——长规范需写入工作区文件或 Library Doc。"
                        : "read_session summarizes only the last 4 turns capped at 2 KB; send_session_message caps at 8 KB — share long specs via workspace files or Library Docs."}
                    </li>
                    <li>
                      <strong className="text-white">
                        {isZh ? "人工把关合并：" : "Human-Gated Git Merges: "}
                      </strong>
                      {isZh
                        ? "并发 worktree 分支除非显式授权，否则不会自动合并。"
                        : "Parallel worktree branches are never auto-merged unless explicitly instructed."}
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 4.3 Cross-Machine Mesh */}
            <div className="mb-10">
              <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2 mb-4">
                <Network className="w-5 h-5 text-primary-400" />
                {isZh
                  ? "3. 跨机器 Agent 互相通信（Space Network）"
                  : "3. Agents Talking Across Different Machines (Space Network)"}
              </h3>
              <div className="grid md:grid-cols-2 gap-5">
                <div className="rounded-2xl bg-dark-bg border border-dark-border p-5">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-sky-400 font-semibold">
                      {isZh ? "跨机通信机制" : "How Cross-Machine Mesh Works"}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-sky-500/10 text-sky-400 border border-sky-500/20">
                      DOC AUDITED
                    </span>
                  </div>
                  <ul className="space-y-2.5 text-sm text-neutral-300 list-disc pl-5">
                    <li>
                      <strong className="text-white">
                        {isZh ? "个人多机互联（Personal Plus · $19/月）：" : "Personal Multi-Machine Mesh ($19/mo): "}
                      </strong>
                      {isZh
                        ? "通过端到端加密中继互联最多 10 台自有电脑（Mac、PC、无头 Linux 服务器）与云空间。"
                        : "Link up to 10 of your own computers (Macs, PCs, headless Linux servers via install.sh) plus Cloud Spaces over Mira's E2EE relay."}
                    </li>
                    <li>
                      <strong className="text-white">
                        {isZh ? "团队 Space Network（Space Plus / Cloud）：" : "Team Space Network (Space Plus / Cloud): "}
                      </strong>
                      {isZh
                        ? "打通多台 Mac、Linux 服务器与托管云空间，团队成员与 Agent 跨机远程协作。"
                        : "Links multiple Macs, Linux servers, and hosted Cloud Spaces so teammates and agents collaborate across hosts."}
                    </li>
                    <li>
                      <strong className="text-white">
                        {isZh ? "跨主机发现与喊话：" : "Cross-Host Session Messaging: "}
                      </strong>
                      {isZh
                        ? "调用 list_sessions(all) 可发现其他工作区、其他空间与其他电脑上的会话——例如 Linux 云端 Agent 通知 Apple Silicon Mac 跑 Xcode/iOS 构建。"
                        : "Calling list_sessions with all surfaces sessions across other workspaces, spaces, and computers — e.g., a Linux Cloud agent messaging an Apple Silicon Mac for Xcode/iOS builds."}
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl bg-amber-500/[0.04] border border-amber-500/25 p-5">
                  <div className="font-mono text-xs uppercase tracking-wider text-amber-400 font-semibold mb-3">
                    {isZh ? "跨机器实际限制" : "Cross-Machine Operational Caveats"}
                  </div>
                  <ul className="space-y-2.5 text-sm text-neutral-300 list-disc pl-5">
                    <li>
                      <strong className="text-white">
                        {isZh ? "必须显式授权：" : "Explicit Opt-In: "}
                      </strong>
                      {isZh
                        ? "默认会话隔离，需通过 @session[...] 链接或 start_session 拉起才互通。"
                        : "Sessions remain isolated until explicitly linked via @session[...] or spawned via start_session."}
                    </li>
                    <li>
                      <strong className="text-white">
                        {isZh ? "主机必须在线：" : "Host Must Stay Online: "}
                      </strong>
                      {isZh
                        ? "合盖休眠的笔记本会漏收消息；7×24 集群需托管 Cloud Space 或常开服务器。"
                        : "Sleeping laptops go offline and miss deliveries; 24/7 swarms require Cloud Spaces or awake servers."}
                    </li>
                    <li>
                      <strong className="text-white">
                        {isZh ? "无共享文件系统：" : "No Shared Filesystem: "}
                      </strong>
                      {isZh
                        ? "磁盘各自独立，跨机 Agent 通过中继传文本/产物，代码变更靠 Git 同步。"
                        : "Disks stay local per host — cross-machine agents pass text/artifacts over relay and sync code via Git."}
                    </li>
                    <li>
                      <strong className="text-white">
                        {isZh ? "地区限制：" : "Geo-Block: "}
                      </strong>
                      {isZh
                        ? "中国大陆与澳门无法使用 Space Network 与托管 Cloud Spaces。"
                        : "Space Network & Cloud Spaces are unavailable in mainland China and Macau."}
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 4.4 Extensibility, Plugin SDK & Custom Team Templates */}
            <div>
              <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2 mb-4">
                <Puzzle className="w-5 h-5 text-primary-400" />
                {isZh
                  ? "4. 扩展生态、插件 SDK 与自定义团队模板"
                  : "4. Extensibility, Plugin SDK & Custom Team Templates"}
              </h3>
              <div className="grid md:grid-cols-2 gap-5">
                <div className="rounded-2xl bg-dark-bg border border-dark-border p-5">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-primary-400 font-semibold">
                      {isZh ? "插件与页面 SDK" : "Plugin & Page SDKs"}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      CLI VERIFIED
                    </span>
                  </div>
                  <ul className="space-y-2.5 text-sm text-neutral-300 list-disc pl-5">
                    <li>
                      <strong className="text-white">
                        Agent Plugins 1.0 (<code className="text-xs font-mono text-primary-300">extensions[&quot;pro.mira&quot;]</code>):{" "}
                      </strong>
                      {isZh
                        ? "兼容标准 Agent Plugins 目录（plugin.json、skills/、.mcp.json、hooks/），并可通过内置 window.space SDK 扩展文件/目录查看器、侧边栏、应用页、Agent 工具与沙箱 functions.js。通过 mirasim-publish plugin check|dev|pack|submit 本地热重载或通过公开 GitHub（mira-plugin 标签）上架市场（UI 插件正按账号灰度开放）。"
                        : "Standard folder (plugin.json, skills/, .mcp.json, hooks/) plus Mira file/folder viewers, side panels, apps, agent tools, and sandboxed functions.js via built-in window.space SDK. Build & distribute via mirasim-publish plugin check|dev|pack|submit (private folder/Git or public GitHub mira-plugin topic; UI rollout is gradual per host)."}
                    </li>
                    <li>
                      <strong className="text-white">
                        {isZh ? "公开 Web SDK（mirasim.ai/sdk/v1.js）：" : "Public Web SDK (mirasim.ai/sdk/v1.js): "}
                      </strong>
                      {isZh
                        ? "内置 window.mirasim 访客鉴权、积分收费（pay()）与托管公开发布 Agent（kind: 'agent'）调用。"
                        : "Built-in window.mirasim visitor auth, credit billing (pay()), and hosted kind: 'agent' calls for Space Apps."}
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl bg-dark-bg border border-dark-border p-5">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-sky-400 font-semibold">
                      {isZh ? "自研 Agent 与团队模板" : "Custom Agents & Team Templates"}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      CLI VERIFIED
                    </span>
                  </div>
                  <ul className="space-y-2.5 text-sm text-neutral-300 list-disc pl-5">
                    <li>
                      <strong className="text-white">
                        {isZh ? "开放 ACP 自定义运行时：" : "Open ACP Custom Agents: "}
                      </strong>
                      {isZh
                        ? "任何实现开放 ACP（Agent Client Protocol）的本地 Agent 都可通过 mirasim ui-cli agent custom-save 原生接入，也可使用 mirasim-publish init --kind agent 快速脚手架发布公开 Agent。"
                        : "Plug in any custom ACP runtime over stdio/MCP via mirasim ui-cli agent custom-save, or scaffold a hosted public agent with mirasim-publish init --kind agent."}
                    </li>
                    <li>
                      <strong className="text-white">
                        {isZh ? "脚本化团队模板：" : "Scriptable Team Templates: "}
                      </strong>
                      {isZh
                        ? "虽然内置 Assistant Market 暂未开放第三方自助上传团队预设，但可通过 ui-cli chat assistants save、uses（Can call 关系）、subagent save 与 config apply --dry-run 声明式一键复刻完整 Agent PM 团队。"
                        : "While Mira's Assistant Market has no third-party self-serve upload yet, full Agent PM + worker teams can be stamped declaratively via ui-cli chat assistants save, uses (Can call graph), subagent save, and config apply --dry-run."}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 5: PROS, CONS & 6 BLIND /EVAL DEFECTS */}
          <section id="eval-pros-cons" className="mb-14 scroll-mt-24">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="card p-6 border-emerald-500/25">
                <h2 className="text-xl font-bold text-emerald-400 flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-5 h-5" />
                  {isZh ? "实测核心优势（Pros）" : "Verified Strengths (Pros)"}
                </h2>
                <ul className="space-y-2.5 text-sm text-neutral-300">
                  {review.pros.map((item) => (
                    <li key={item.en} className="flex items-start gap-2.5">
                      <span className="text-emerald-400 mt-1">●</span>
                      <span>{getLocalized(item, locale)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card p-6 border-rose-500/25">
                <h2 className="text-xl font-bold text-rose-400 flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-5 h-5" />
                  {isZh ? "诚实短板与踩坑（Cons）" : "Honest Limitations & Risks (Cons)"}
                </h2>
                <ul className="space-y-2.5 text-sm text-neutral-300">
                  {review.cons.map((item) => (
                    <li key={item.en} className="flex items-start gap-2.5">
                      <span className="text-rose-400 mt-1">●</span>
                      <span>{getLocalized(item, locale)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 6 /eval defects breakdown */}
            <div className="card p-6 sm:p-7">
              <div className="text-xs font-mono uppercase tracking-widest text-primary-400 mb-1.5">
                {isZh ? "/eval 盲测证据清单" : "BLIND /EVAL RECEIPT"}
              </div>
              <h3 className="text-xl font-bold mb-2">
                {isZh
                  ? "/eval 不看源码抓出的 6 个缺陷（2 个埋点 Bug + 4 个真实 UX 问题）"
                  : "The 6 Defects Blind /eval Found (2 Seeded Bugs + 4 Organic UX Flaws)"}
              </h3>
              <p className="text-sm text-neutral-400 mb-4">
                {isZh
                  ? "在本地 Fern & Kiln 预约表单测试页上，/eval 模拟桌面（1280×800）与手机（390×844）新访客实操，未读取任何 HTML/CSS 源码："
                  : "Tested blind across desktop (1280×800) and mobile (390×844) on our local Fern & Kiln booking fixture without inspecting HTML/CSS source:"}
              </p>
              <div className="grid md:grid-cols-2 gap-5">
                <div className="rounded-xl bg-dark-bg border border-dark-border p-4">
                  <div className="font-mono text-xs text-primary-400 font-semibold uppercase mb-2">
                    {isZh ? "刻意埋入的 2 个 Bug（全部命中）" : "2 Deliberately Seeded Bugs (2/2 Caught)"}
                  </div>
                  <ol className="list-decimal pl-5 space-y-2 text-sm text-neutral-300">
                    {review.evalDefects.seeded.map((d) => (
                      <li key={d.en}>{getLocalized(d, locale)}</li>
                    ))}
                  </ol>
                </div>
                <div className="rounded-xl bg-dark-bg border border-dark-border p-4">
                  <div className="font-mono text-xs text-emerald-400 font-semibold uppercase mb-2">
                    {isZh ? "额外独立发现的 4 个 UX 缺陷" : "4 Extra Organic UX Flaws Caught Unprompted"}
                  </div>
                  <ol start={3} className="list-decimal pl-5 space-y-2 text-sm text-neutral-300">
                    {review.evalDefects.organic.map((d) => (
                      <li key={d.en}>{getLocalized(d, locale)}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 6: 9-TOOL 2026 COMPETITIVE COMPARISON TABLE */}
          <section id="comparison" className="card p-6 sm:p-8 mb-14 scroll-mt-24">
            <div className="text-xs font-mono uppercase tracking-widest text-primary-400 mb-1.5">
              {isZh ? "2026 AI 编程工作台横向对比" : "2026 LANDSCAPE COMPARISON"}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">
              {isZh
                ? "Mira vs 9 款主流 AI 编程工作台与 Agent 工具"
                : "Mira vs 9 Leading AI Workspaces & Coding Agents (2026)"}
            </h2>
            <p className="text-sm text-neutral-400 mb-5">
              {isZh
                ? "按架构定位、是否开源、支持模型、云端/移动端、起步价格与最适合人群直接对比："
                : "Direct comparison across architecture, open-source license, model coverage, cloud/mobile support, starting price, and best-fit user profile:"}
            </p>

            <div className="overflow-x-auto rounded-xl border border-dark-border">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-dark-bg text-neutral-400 uppercase font-mono text-[11px] tracking-wider">
                    <th className="py-3 px-3.5 border-b border-dark-border">
                      {isZh ? "产品" : "Product"}
                    </th>
                    <th className="py-3 px-3.5 border-b border-dark-border">
                      {isZh ? "定位" : "Category"}
                    </th>
                    <th className="py-3 px-3 border-b border-dark-border">
                      {isZh ? "开源？" : "OSS?"}
                    </th>
                    <th className="py-3 px-3.5 border-b border-dark-border">
                      {isZh ? "模型 / Agent" : "Models / Agents"}
                    </th>
                    <th className="py-3 px-3.5 border-b border-dark-border">
                      {isZh ? "云端与移动端" : "Cloud & Mobile"}
                    </th>
                    <th className="py-3 px-3.5 border-b border-dark-border">
                      {isZh ? "起步价格" : "Starting Cost"}
                    </th>
                    <th className="py-3 px-3.5 border-b border-dark-border">
                      {isZh ? "最适合" : "Best Fit"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {review.competitors.map((c) => (
                    <tr
                      key={c.product}
                      className={
                        c.highlight
                          ? "bg-primary-500/10 border-b border-primary-500/25 align-top"
                          : "border-b border-dark-border/60 hover:bg-white/[0.02] align-top"
                      }
                    >
                      <td className="py-3 px-3.5 font-semibold text-white whitespace-nowrap">
                        {c.product}
                      </td>
                      <td className="py-3 px-3.5 text-neutral-300">
                        {getLocalized(c.category, locale)}
                      </td>
                      <td className="py-3 px-3 font-mono text-xs text-neutral-300 whitespace-nowrap">
                        {getLocalized(c.oss, locale)}
                      </td>
                      <td className="py-3 px-3.5 text-neutral-300">
                        {getLocalized(c.models, locale)}
                      </td>
                      <td className="py-3 px-3.5 text-neutral-300">
                        {getLocalized(c.cloudMobile, locale)}
                      </td>
                      <td className="py-3 px-3.5 font-mono text-xs text-neutral-200">
                        {getLocalized(c.startingCost, locale)}
                      </td>
                      <td className="py-3 px-3.5 text-neutral-300">
                        {getLocalized(c.bestFit, locale)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* SECTION 7: HIGH-INTENT FAQ (Matches FAQPage JSON-LD verbatim for GEO) */}
          <section id="faq" className="mb-14 scroll-mt-24">
            <div className="text-xs font-mono uppercase tracking-widest text-primary-400 mb-1.5">
              {isZh ? "常见问题解答" : "FREQUENTLY ASKED QUESTIONS"}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">
              {isZh
                ? "关于 Mira（mira.pro）最常被问到的 8 个关键问题"
                : "8 Key Questions About Mira (mira.pro) Answered with Receipts"}
            </h2>
            <div className="grid gap-4">
              {review.faqs.map((faq) => (
                <div key={faq.q.en} className="card p-5 sm:p-6">
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                    {getLocalized(faq.q, locale)}
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                    {getLocalized(faq.a, locale)}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* BOTTOM CTA */}
          <section className="card p-7 sm:p-10 bg-gradient-to-br from-dark-card via-dark-card to-primary-950/30 border-primary-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-primary-400 mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                {isZh ? "完整报告与原始数据" : "FULL REPORT & RAW ARTIFACTS"}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                {isZh
                  ? "下载 11 页深度评测 PDF 与 310 次 CSV 账单"
                  : "Download the complete 11-page PDF & 310-call CSV."}
              </h2>
              <p className="text-sm text-neutral-400 max-w-2xl">
                {isZh
                  ? "含完整矢量图表、实拍截图、双代理计费拆解、Agent PM 编排护栏、Plugin SDK 审计、10 款竞品对比与面向 AI Agent 的纯 Markdown 版本。"
                  : "Includes vector cost charts, verified UI screenshots, two-proxy billing matrix, Agent PM swarm guardrails, Plugin SDK audit, 10-tool competitor table, and an agent-readable Markdown mirror."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={review.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm"
              >
                <FileText className="w-4 h-4" />
                {isZh ? "打开 11 页 PDF" : "Open 11-Page PDF"}
              </a>
              <a
                href={review.markdownUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm font-mono"
              >
                <Code2 className="w-4 h-4" />
                .md
              </a>
            </div>
          </section>
        </article>
      </main>
      <Footer />

      {/* Viewport-Safe 1080p Modal Player */}
      {modalFeature && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={getLocalized(modalFeature.title, locale)}
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalFeature(null);
          }}
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            className="w-full bg-dark-card border border-dark-border rounded-2xl flex flex-col overflow-y-auto shadow-2xl"
            style={{
              maxWidth: "min(940px, calc((100dvh - 210px) * 16 / 9))",
              minWidth: "min(520px, calc(100vw - 32px))",
              maxHeight: "calc(100dvh - 32px)",
            }}
          >
            <div className="sticky top-0 z-10 shrink-0 px-5 py-3.5 bg-dark-card border-b border-dark-border flex items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-primary-400">
                  {getLocalized(modalFeature.category, locale)}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                  {getLocalized(modalFeature.title, locale)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalFeature(null)}
                aria-label={isZh ? "关闭视频" : "Close modal"}
                className="w-9 h-9 rounded-full bg-dark-bg border border-dark-border flex items-center justify-center text-neutral-300 hover:text-white hover:border-primary-500 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-black w-full aspect-video max-h-[58dvh] shrink-0">
              <video
                ref={modalVideoRef}
                key={modalFeature.slug}
                src={`${review.hdBaseUrl}/${modalFeature.slug}.mp4`}
                onError={(e) => {
                  const vid = e.currentTarget;
                  const fallback = `${review.mediaBaseUrl}/${modalFeature.slug}.mp4`;
                  if (!vid.src.endsWith(fallback)) {
                    vid.src = fallback;
                  }
                }}
                poster={`${review.mediaBaseUrl}/${modalFeature.slug}.webp`}
                controls
                autoPlay
                playsInline
                loop
                className="w-full h-full object-contain"
              />
            </div>

            <div className="p-5 grid sm:grid-cols-12 gap-4 text-sm shrink-0">
              <div className="sm:col-span-7 space-y-2.5">
                <p className="text-neutral-300 leading-relaxed">
                  {getLocalized(modalFeature.desc, locale)}
                </p>
                <div className="inline-block px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs">
                  {getLocalized(modalFeature.caveat, locale)}
                </div>
              </div>
              <div className="sm:col-span-5 rounded-xl bg-dark-bg border border-dark-border p-4 self-start">
                <div className="font-mono text-xs text-emerald-400 font-semibold uppercase mb-1.5">
                  {isZh ? "实测数据收据" : "MEASURED RECEIPT"}
                </div>
                <div className="text-neutral-200 text-xs sm:text-sm leading-relaxed">
                  {getLocalized(modalFeature.receipt, locale)}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
