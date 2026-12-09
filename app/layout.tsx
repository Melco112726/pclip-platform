import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Navigation } from "@/components/layout/navigation";
import { labName, siteName } from "@/lib/routes";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: siteName + "（PCLIP）", template: "%s · PCLIP" },
  description: "由儿童文化与脑智实验室建设，面向象形文字资源研究与儿童文化学习活动设计。",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:rounded-full focus:bg-panel focus:px-4 focus:py-2 focus:text-ink"
        >
          跳到主要内容
        </a>
        <header className="sticky top-0 z-30 border-b border-[#fff4e0]/10 bg-[#171210]/92 backdrop-blur-xl">
          <div className="site-container flex min-h-16 items-center justify-between gap-4 py-2.5">
            <Link href="/" className="group flex items-center gap-2.5">
              <span
                aria-hidden
                className="font-kai inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-gradient-to-br from-[#c43125] to-[#8e1e16] text-base text-[#fbf4e6] shadow-[inset_0_1px_0_rgba(255,240,215,0.4),0_3px_10px_rgba(158,36,27,0.42)] transition-transform duration-300 group-hover:scale-105"
              >
                象
              </span>
              <span className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-didot text-lg font-bold tracking-[0.12em] text-[#f5ece0]">
                  PCLIP
                </span>
                <span className="hidden text-xs text-[#f5ece0]/65 sm:inline">{siteName}</span>
              </span>
            </Link>
            <Navigation />
          </div>
        </header>
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <footer className="palace-dark-band border-t border-[#c5a059]/20 text-sm text-[#f2e9d8]/70">
          <div className="site-container flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-8">
            <div className="space-y-0.5">
              <p className="font-kai text-base text-[#faf3e3]">{labName}</p>
              <p className="text-xs text-[#f2e9d8]/60">{siteName}（PCLIP）</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
              <Link
                href="/about/#data-and-privacy"
                className="text-[#e2bf78] underline decoration-[#e2bf78]/50 underline-offset-4 transition-opacity hover:opacity-80"
              >
                数据与隐私声明
              </Link>
              <span className="rounded-full border border-[#fff4e0]/15 bg-[#fff8ec]/5 px-3 py-1 text-[#f2e9d8]/80">
                V1.0 演示原型
              </span>
              <span className="text-[#f2e9d8]/55">联系方式待提供</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
