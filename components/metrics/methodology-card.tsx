import { Info } from "lucide-react";
import type { IndicatorMethodologySpec } from "@/lib/data";
import { PENDING_METHOD_SPEC } from "@/lib/data/vocabulary";

interface MethodologyCardProps {
  spec: IndicatorMethodologySpec;
  compact?: boolean;
}

export function MethodologyCard({ spec, compact = false }: MethodologyCardProps) {
  const sourceText = spec.sources.length
    ? spec.sources.map((s) => `${s.title}（${s.sourceId}）`).join("；")
    : PENDING_METHOD_SPEC;

  const items = [
    {
      label: "指标定义",
      value: spec.definition ?? PENDING_METHOD_SPEC,
      pending: !spec.definition,
    },
    {
      label: spec.kind === "subjective" ? "量尺范围" : "单位 / 量纲",
      value: spec.scaleOrUnit ?? PENDING_METHOD_SPEC,
      pending: !spec.scaleOrUnit,
    },
    {
      label: spec.kind === "subjective" ? "量表与版本" : "算法与版本",
      value: spec.algorithmOrVersion ?? PENDING_METHOD_SPEC,
      pending: !spec.algorithmOrVersion,
    },
    {
      label: "数值方向",
      value: spec.direction ?? `${PENDING_METHOD_SPEC}（不作高低优劣或红绿灯评价）`,
      pending: !spec.direction,
    },
    {
      label: "数据来源",
      value: sourceText,
      pending: spec.sources.length === 0,
    },
  ];

  return (
    <section
      aria-label={`${spec.title}口径与方法说明卡`}
      className="rounded-panel border border-rule bg-paper p-4 md:p-5"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-2.5">
        <div className="flex items-center gap-2">
          <Info size={16} className="shrink-0 text-indigo-ink" aria-hidden />
          <h3 className="text-base font-semibold text-indigo-ink">
            口径与方法说明卡 · {spec.title}
          </h3>
        </div>
        <span className="chip text-xs text-secondary">独立口径 · 禁止合并总分</span>
      </div>

      {!compact && <p className="mb-4 text-sm text-secondary">{spec.subtitle}</p>}

      <dl className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-control border border-rule bg-panel px-3 py-2.5"
          >
            <dt className="text-xs font-semibold text-secondary">{item.label}</dt>
            <dd className={`mt-1 ${item.pending ? "text-secondary" : "text-ink"}`}>
              {item.value}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-3 rounded-control bg-indigo-tint px-3 py-2 text-xs leading-relaxed text-indigo-ink">
        <strong>口径边界：</strong>
        {spec.boundaryNote}
      </p>
    </section>
  );
}
