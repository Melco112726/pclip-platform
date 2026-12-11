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
      className="rounded-lg border border-rule bg-slate-50/70 p-4 md:p-5"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-2.5">
        <div className="flex items-center gap-2">
          <Info size={15} className="shrink-0 text-accent" aria-hidden />
          <h3 className="text-sm font-semibold text-ink">
            口径与方法说明（{spec.title}）
          </h3>
        </div>
        <span className="text-xs text-secondary">独立口径，不合并总分</span>
      </div>

      {!compact && <p className="mb-4 text-sm text-secondary">{spec.subtitle}</p>}

      <dl className="grid gap-x-6 gap-y-3 text-xs sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.label} className="border-l-2 border-rule pl-3">
            <dt className="font-semibold text-secondary">{item.label}</dt>
            <dd className={`mt-0.5 leading-relaxed ${item.pending ? "text-secondary" : "text-ink"}`}>
              {item.value}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 rounded-md bg-white px-3.5 py-2.5 text-xs leading-relaxed text-secondary border border-rule">
        <strong className="text-ink">口径边界：</strong>
        {spec.boundaryNote}
      </p>
    </section>
  );
}
