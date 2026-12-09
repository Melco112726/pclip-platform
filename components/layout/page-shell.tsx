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
    <div className="site-container py-10 md:py-16">
      {parent && (
        <nav aria-label="当前位置" className="mb-6 text-sm text-secondary">
          <ol className="flex flex-wrap items-center gap-x-2">
            <li><Link href="/" className="text-link">首页</Link></li>
            <li className="flex items-center gap-2">
              <ChevronRight size={14} aria-hidden />
              <Link href={parent.href} className="text-link">{parent.label}</Link>
            </li>
            <li className="flex items-center gap-2" aria-current="page">
              <ChevronRight size={14} aria-hidden />
              {title}
            </li>
          </ol>
        </nav>
      )}
      <header className="mb-8 space-y-3">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h1>
        {description && <p className="max-w-3xl text-secondary">{description}</p>}
        {status && <StatusBadge status={status} />}
      </header>
      <div className="grid gap-6">{children}</div>
    </div>
  );
}

export function SectionLinks({ links }: { links: readonly PageLink[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {links.map(({ href, label }) => (
        <li key={href}>
          <Link href={href} className="panel flex h-full items-center justify-between gap-3 text-indigo-ink hover:border-accent">
            {label}
            <ChevronRight size={18} aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
