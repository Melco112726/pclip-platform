import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import type { ReactNode } from "react";
import { Navigation } from "@/components/layout/navigation";
import { SiteMark, Stream } from "@/components/layout/motifs";
import { labName, siteName } from "@/lib/routes";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: siteName + "（PCLIP）", template: "%s · " + siteName },
  description:
    "儿童文化与脑智实验室的象形文字研究与教学平台。对照字形与实物，了解象似性研究，体验绘本共读、游戏和学习任务。",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body id="top" className="flex min-h-screen flex-col">
        <a href="#main-content" className="skip-link">
          跳到主要内容
        </a>
        <header className="masthead">
          <div className="site-wide">
            <Link href="/" className="site-brand">
              <SiteMark />
              {siteName}
            </Link>
            <Navigation />
          </div>
        </header>
        <main id="main-content" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <footer className="site-footer">
          <Stream />
          <div className="site-container">
            <div className="footer-body">
              <Link href="/team/" className="lab-brand">
                <SiteMark />
                <span>
                  <strong>{labName}</strong>
                  {siteName}
                </span>
              </Link>
              <nav aria-label="页脚链接">
                <Link href="/team/">了解团队</Link>
                <Link href="/team/#join">加入我们</Link>
                <Link href="/privacy/">隐私政策</Link>
              </nav>
            </div>
            <div className="credits">
              <span>
                © 2026 {labName}
                <span className="edition">　PCLIP · V1.0 演示原型</span>
              </span>
              <a href="#top">
                返回顶部 <ArrowUp size={18} aria-hidden />
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
