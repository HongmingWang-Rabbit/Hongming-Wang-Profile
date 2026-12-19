"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/ui/navbar";
import { Footer } from "@/components/ui/footer";
import type { Locale } from "@/i18n/config";

interface ReviewPasswordGateProps {
  slug: string;
  productName: string;
  version: string;
  locale: Locale;
}

export function ReviewPasswordGate({
  slug,
  productName,
  version,
  locale,
}: ReviewPasswordGateProps) {
  const isZh = locale === "zh";
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!password.trim() || submitting) return;

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch(`/api/reviews/${encodeURIComponent(slug)}/unlock`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        window.location.reload();
        return;
      }

      if (res.status === 401) {
        setError(
          isZh ? "密码错误，请重试。" : "Incorrect password. Please try again."
        );
      } else {
        setError(
          isZh
            ? "验证服务暂不可用，请稍后再试。"
            : "Unable to verify password right now. Please try again."
        );
      }
    } catch {
      setError(
        isZh ? "网络错误，请检查连接后重试。" : "Network error. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-28 pb-20 flex items-center">
        <div className="container-custom max-w-lg w-full">
          <div className="mb-6">
            <Link
              href={`/${locale}/reviews`}
              className="inline-flex items-center gap-1.5 text-sm text-neutral-500 dark:text-neutral-400 hover:text-primary-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {isZh ? "返回产品评测" : "Back to Product Reviews"}
            </Link>
          </div>

          <div className="card p-7 sm:p-9 border-primary-500/25 shadow-xl shadow-primary-500/5">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-primary-500/15 border border-primary-500/30 flex items-center justify-center text-primary-400 shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-primary-400">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {isZh ? "受密码保护" : "Password Protected"}
                </div>
                <h1 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white leading-snug">
                  {productName} {version}
                </h1>
              </div>
            </div>

            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 mb-6 leading-relaxed">
              {isZh
                ? "此产品评测目前处于密码保护状态。请输入访问密码以查看完整内容、演示视频与附件。"
                : "This product review is password protected. Enter the access password to view the full report, walkthroughs, and attachments."}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="review-password"
                  className="block text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2"
                >
                  {isZh ? "访问密码" : "Access Password"}
                </label>
                <div className="relative">
                  <input
                    id="review-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder={isZh ? "输入密码…" : "Enter password..."}
                    autoComplete="current-password"
                    autoFocus
                    required
                    disabled={submitting}
                    className="w-full px-4 py-3 pr-11 rounded-xl bg-neutral-100 dark:bg-dark-bg border border-neutral-300 dark:border-dark-border text-neutral-900 dark:text-white placeholder:text-neutral-500 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all text-sm sm:text-base"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword
                        ? isZh
                          ? "隐藏密码"
                          : "Hide password"
                        : isZh
                          ? "显示密码"
                          : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-neutral-200 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-sm text-rose-400 bg-rose-500/10 border border-rose-500/25 rounded-lg px-3.5 py-2.5"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting || !password.trim()}
                className="btn-primary w-full justify-center py-3 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting
                  ? isZh
                    ? "验证中…"
                    : "Verifying..."
                  : isZh
                    ? "解锁评测"
                    : "Unlock Review"}
                {!submitting && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
