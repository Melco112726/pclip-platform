import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { StatusBadge } from "@/components/status/status";
import type { DataStatus } from "@/types/domain";

type PageLink = { href: string; label: string };

type PageShellProps = {
  title: string;
  description?: string;
  parent?: PageLink;
  status?: DataStatus;
  children: ReactNode;
};

export function PageShell({ title, description, parent, status, children }: PageShellProps) {
  return (
    <div>
      {/* 统一漆墨特展页面眉栏 */}
      <div className="palace-hero-bg relative overflow-hidden border-b border-[#c5a059]/30 text-[#f6efe2]">
        <div className="palace-grid-lines pointer-events-none absolute inset-0" aria-hidden />
        <div className="site-container relative z-10 py-8 md:py-11">
          {parent && (
            <nav aria-label="当前位置" className="mb-4 text-xs text-[#f6efe2]/65">
              <ol className="flex flex-wrap items-center gap-x-2">
                <li>
                  <Link href="/" className="text-[#e2bf78] hover:underline">
                    首页
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight size={13} aria-hidden />
                  <Link href={parent.href} className="text-[#e2bf78] hover:underline">
                    {parent.label}
                  </Link>
                </li>
                <li className="flex items-center gap-2 text-[#faf3e3]" aria-current="page">
                  <ChevronRight size={13} aria-hidden />
                  {title}
                </li>
              </ol>
            </nav>
          )}
          <header className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-song text-2xl font-bold tracking-wide text-[#faf3e3] md:text-4xl">
                {title}
              </h1>
              {status && <StatusBadge status={status} />}
            </div>
            {description && (
              <p className="max-w-3xl text-sm leading-relaxed text-[#f6efe2]/76 md:text-base">
                {description}
              </p>
            )}
          </header>
        </div>
      </div>

      {/* 暖瓷白内容区 */}
      <div className="site-container py-8 md:py-12">
        <div className="grid gap-6 md:gap-8">{children}</div>
      </div>
    </div>
  );
}

export function SectionLinks({ links }: { links: readonly PageLink[] }) {
  return (
    <ul className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
      {links.map(({ href, label }) => (
        <li key={href}>
          <Link
            href={href}
            className="ios-specimen-card flex h-full items-center justify-between gap-3 px-5 py-4 text-sm font-semibold text-ink"
          >
            {label}
            <ChevronRight size={16} className="text-secondary" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
