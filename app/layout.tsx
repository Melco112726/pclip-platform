import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Navigation } from "@/components/layout/navigation";
import { labName, siteEnglishName, siteName } from "@/lib/routes";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: siteName + "（PCLIP）", template: "%s · PCLIP" },
  description: "由儿童文化与脑智实验室建设，面向象形文字资源研究与儿童文化学习活动设计。",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="flex flex-col bg-white text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent focus:shadow"
        >
          跳到主要内容
        </a>

        <header className="sticky top-0 z-30 border-b border-rule bg-white shadow-xs">
          <div className="site-container flex min-h-16 items-center justify-between gap-3 md:min-h-[76px]">
            <Link href="/" className="flex items-center gap-2.5 leading-tight md:gap-4">
              <span className="font-brand text-[26px] font-bold tracking-[-1px] text-accent md:text-3xl">PCLIP</span>
              <span className="border-l border-rule pl-2.5 md:pl-4">
                <span className="block text-[13px] font-semibold sm:text-base">{siteName}</span>
                <span lang="en" className="mt-1 hidden text-[13px] text-secondary md:block lg:text-sm">{siteEnglishName}</span>
              </span>
            </Link>
            <Navigation />
          </div>
        </header>

        <main id="main-content" tabIndex={-1} className="flex-1 scroll-mt-20">
          {children}
        </main>

        <footer className="border-t border-rule bg-surface">
          <div className="site-container flex flex-col justify-between gap-1 py-5 text-xs text-secondary sm:flex-row sm:items-center sm:gap-4 md:py-7">
            <p>
              © 2026 {labName} · {siteName}（PCLIP）
            </p>
            <nav aria-label="页脚链接" className="flex items-center gap-2 whitespace-nowrap">
              <Link href="/privacy/" className="inline-flex min-h-10 items-center hover:text-ink hover:underline">
                隐私政策
              </Link>
              <span aria-hidden className="text-slate-300">
                |
              </span>
              <Link href="/team/" className="inline-flex min-h-10 items-center hover:text-ink hover:underline">
                了解团队
              </Link>
              <span aria-hidden className="text-slate-300">
                |
              </span>
              <Link href="/team/#join" className="inline-flex min-h-10 items-center hover:text-ink hover:underline">
                加入我们
              </Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
