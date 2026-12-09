import Link from "next/link";
import { metricsPages } from "@/lib/routes";
import type { IndicatorKind } from "@/types/domain";

const tabItems = [
  { key: "overview", href: "/metrics/", label: "指标体系总览" },
  { key: "subjective", href: metricsPages[0].href, label: metricsPages[0].label },
  { key: "objective", href: metricsPages[1].href, label: metricsPages[1].label },
  { key: "complexity", href: metricsPages[2].href, label: metricsPages[2].label },
] as const;

export function MetricsTabs({ current }: { current: "overview" | IndicatorKind }) {
  return (
    <nav aria-label="指标体系栏目切换" className="border-b border-rule pb-3">
      <ul className="flex flex-wrap gap-2">
        {tabItems.map((tab) => {
          const active = tab.key === current;
          return (
            <li key={tab.key}>
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "inline-flex items-center rounded-control border border-indigo-ink bg-indigo-ink px-3.5 py-2 text-sm font-semibold text-panel"
                    : "inline-flex items-center rounded-control border border-rule bg-panel px-3.5 py-2 text-sm font-medium text-indigo-ink hover:border-accent hover:bg-indigo-tint"
                }
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
