import Link from "next/link";
import { metricsPages } from "@/lib/routes";
import type { IndicatorKind } from "@/types/domain";

const tabItems = [
  { key: "overview", href: "/metrics/", label: "指标总览" },
  { key: "subjective", ...metricsPages[0] },
  { key: "objective", ...metricsPages[1] },
  { key: "complexity", ...metricsPages[2] },
] as const;

export function MetricsTabs({ current }: { current: "overview" | IndicatorKind }) {
  return (
    <nav aria-label="指标体系栏目切换" className="folds subpage-tabs metric-tabs">
      {tabItems.map((tab) => (
        <Link key={tab.key} href={tab.href} aria-current={tab.key === current ? "page" : undefined}>
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
