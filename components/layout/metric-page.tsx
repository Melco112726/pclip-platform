import { PageShell } from "@/components/layout/page-shell";
import { MetricExplorer } from "@/components/metrics/metric-explorer";
import { data, getIndicatorMethodology } from "@/lib/data";
import { indicatorLabels } from "@/lib/data/vocabulary";
import { navigation } from "@/lib/routes";
import type { IndicatorKind } from "@/types/domain";

const pageDescriptions: Record<IndicatorKind, string> = {
  subjective:
    "按原研究量表、任务与年龄组独立展示幼儿主观象似性评分、离散指标与样本量，不跨年龄组或跨量表合并。",
  objective:
    "独立展示基于计算机视觉与拓扑方法形成的客观象似性指标，保留正式指标名、算法版本、单位与输入图像编号。",
  complexity:
    "独立展示符号视觉复杂度的单项或多项子指标，保留原始计算方法、单位与归一化口径，不默认合成为单一分数。",
};

export function MetricPage({ kind }: { kind: IndicatorKind }) {
  const methodology = getIndicatorMethodology(kind);

  if (kind === "subjective") {
    const rows = data["subjective-ratings"];
    return (
      <PageShell
        title={indicatorLabels.subjective}
        description={pageDescriptions.subjective}
        parent={{ href: "/metrics/", label: "指标体系" }}
        status={rows.every((r) => r.dataStatus === "demo") ? "demo" : undefined}
      >
        <MetricExplorer
          kind="subjective"
          concepts={data.concepts}
          rows={rows}
          methodology={methodology}
        />
      </PageShell>
    );
  }

  if (kind === "objective") {
    const rows = data["objective-metrics"];
    return (
      <PageShell
        title={indicatorLabels.objective}
        description={pageDescriptions.objective}
        parent={{ href: "/metrics/", label: "指标体系" }}
        status={rows.every((r) => r.dataStatus === "demo") ? "demo" : undefined}
      >
        <MetricExplorer
          kind="objective"
          concepts={data.concepts}
          rows={rows}
          methodology={methodology}
        />
      </PageShell>
    );
  }

  const rows = data["complexity-metrics"];
  return (
    <PageShell
      title={indicatorLabels.complexity}
      description={pageDescriptions.complexity}
      parent={{ href: "/metrics/", label: "指标体系" }}
      status={rows.every((r) => r.dataStatus === "demo") ? "demo" : undefined}
    >
      <MetricExplorer
        kind="complexity"
        concepts={data.concepts}
        rows={rows}
        methodology={methodology}
      />
    </PageShell>
  );
}
