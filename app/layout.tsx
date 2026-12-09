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
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-panel focus:p-3">
          跳到主要内容
        </a>
        <header className="border-b border-rule bg-panel">
          <div className="site-container flex min-h-18 items-center justify-between gap-4 py-3">
            <Link href="/" className="flex flex-wrap items-baseline gap-x-2 font-semibold text-indigo-ink">
              <span className="text-lg font-bold tracking-wide">PCLIP</span>
              <span className="text-sm">{siteName}</span>
            </Link>
            <Navigation />
          </div>
        </header>
        <main id="main-content" className="flex-1">{children}</main>
        <footer className="border-t border-rule bg-panel text-sm text-secondary">
          <div className="site-container flex flex-wrap justify-between gap-x-8 gap-y-3 py-6">
            <div>
              <p className="font-semibold text-indigo-ink">{labName}</p>
              <p>{siteName}（PCLIP）</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <Link href="/about/#data-and-privacy" className="text-link">数据与隐私声明</Link>
              <span>V1.0 演示原型</span>
              <span>联系方式待提供</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
