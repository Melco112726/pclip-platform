import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { StatusBadge } from "@/components/status/status";
import type { DataStatus } from "@/types/domain";

type PageShellProps = {
  title: string;
  description?: string;
  note?: string;
  parent?: { href: string; label: string };
  status?: DataStatus;
  children?: ReactNode;
};

export function PageShell({ title, description, note, parent, status, children }: PageShellProps) {
  return (
    <div className="site-container subpage">
      {parent && (
        <nav aria-label="当前位置" className="crumbs">
          <ol>
            <li>
              <Link href="/" className="text-link">
                主页
              </Link>
            </li>
            <li>
              <ChevronRight size={15} aria-hidden />
              <Link href={parent.href} className="text-link">
                {parent.label}
              </Link>
            </li>
            <li aria-current="page">
              <ChevronRight size={15} aria-hidden />
              {title}
            </li>
          </ol>
        </nav>
      )}
      <header className="subpage-title">
        <div>
          <h1 className="paper-title">{title}</h1>
          {status && <StatusBadge status={status} />}
        </div>
        {description && <p className="paper-lead">{description}</p>}
        {note && <p className="paper-note">{note}</p>}
      </header>
      {children && <div className="subpage-content">{children}</div>}
    </div>
  );
}

export function EvaluationTabs({ current }: { current: "evaluation" | "cases" }) {
  return (
    <nav className="folds subpage-tabs" aria-label="领域测试与案例">
      <Link href="/evaluation/" aria-current={current === "evaluation" ? "page" : undefined}>
        领域测试
      </Link>
      <Link href="/cases/" aria-current={current === "cases" ? "page" : undefined}>
        应用案例
      </Link>
    </nav>
  );
}
