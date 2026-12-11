import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { dataStatusLabels } from "@/lib/data/vocabulary";
import type { DataStatus } from "@/types/domain";

type PageLink = { href: string; label: string };

type PageShellProps = {
  title: string;
  description?: string;
  note?: string;
  parent?: PageLink;
  status?: DataStatus;
  children: ReactNode;
};

export function PageShell({ title, description, note, parent, status, children }: PageShellProps) {
  return (
    <div className="site-container py-10 md:py-14">
      {parent && (
        <nav aria-label="当前位置" className="mb-6 text-sm text-secondary">
          <ol className="flex flex-wrap items-center gap-x-2">
            <li>
              <Link href="/" className="text-link">
                主页
              </Link>
            </li>
            <li className="flex items-center gap-2">
              <ChevronRight size={14} aria-hidden />
              <Link href={parent.href} className="text-link">
                {parent.label}
              </Link>
            </li>
            <li className="flex items-center gap-2 text-ink" aria-current="page">
              <ChevronRight size={14} aria-hidden />
              {title}
            </li>
          </ol>
        </nav>
      )}

      <header className="mx-auto mb-10 space-y-3 text-center md:mb-14">
        <h1 className="text-4xl font-bold tracking-tight text-accent md:text-5xl">{title}</h1>
        <p aria-hidden className="mx-auto my-5 h-1 w-12 rounded-full bg-accent" />
        {description && <p className="text-base text-ink md:text-lg">{description}</p>}
        {(status || note) && <p className="detail-note">{[status && dataStatusLabels[status], note].filter(Boolean).join("。")}</p>}
      </header>

      <div className="space-y-12 md:space-y-16">{children}</div>
    </div>
  );
}

export function SectionLinks({ links }: { links: readonly PageLink[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {links.map(({ href, label }) => (
        <li key={href}>
          <Link
            href={href}
            className="flex h-full items-center justify-between gap-3 rounded-lg border border-rule bg-white px-4 py-3.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            {label}
            <ChevronRight size={16} className="text-secondary" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
