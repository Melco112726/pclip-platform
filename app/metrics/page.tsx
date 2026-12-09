import { ArrowRight, ClipboardList, ShieldAlert } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { MethodologyCard } from "@/components/metrics/methodology-card";
import { MetricsTabs } from "@/components/metrics/metrics-tabs";
import { ReviewBadge, StatusBadge } from "@/components/status/status";
import {
  getAllResourceSummaries,
  getIndicatorMethodology,
  getPlatformStats,
} from "@/lib/data";
import { indicatorLabels } from "@/lib/data/vocabulary";
import { metricsPages, resourceHref } from "@/lib/routes";
import type { IndicatorKind } from "@/types/domain";

export const metadata: Metadata = {
  title: "指标体系",
  description:
    "分别查看幼儿主观象似性、客观象似性（CV / 拓扑）与视觉复杂度三类独立指标的覆盖状态、可视化图表与专业口径说明。",
};

const indicatorMeta: {
  kind: IndicatorKind;
  href: string;
  badgeText: string;
}[] = [
  {
    kind: "subjective",
    href: metricsPages[0].href,
    badgeText: "儿童感知测量 · 按量表与年龄组独立分组",
  },
  {
    kind: "objective",
    href: metricsPages[1].href,
    badgeText: "CV / 拓扑客观指标 · 按算法与版本独立对比",
  },
  {
    kind: "complexity",
    href: metricsPages[2].href,
    badgeText: "多维视觉复杂度 · 逐项独立不合总分",
  },
];

export default function MetricsPage() {
  const stats = getPlatformStats();
  const summaries = getAllResourceSummaries();
  const methodologies = {
    subjective: getIndicatorMethodology("subjective"),
    objective: getIndicatorMethodology("objective"),
    complexity: getIndicatorMethodology("complexity"),
  };

  return (
    <PageShell
      title="指标体系与口径总览"
      description="独立呈现幼儿主观象似性、客观象似性（计算机视觉 / 拓扑）与视觉复杂度三类研究指标的覆盖情况、原始口径和专题图表入口。"
      status={stats.hasVerifiedResearchData ? "real" : "demo"}
    >
      <MetricsTabs current="overview" />

      {/* 红线与口径治理声明 */}
      <section
        aria-label="指标呈现红线规范"
        className="flex items-start gap-3 rounded-panel border border-indigo-ink/20 bg-indigo-tint/60 p-4 text-sm text-indigo-ink"
      >
        <ShieldAlert size={18} className="mt-0.5 shrink-0" aria-hidden />
        <div className="space-y-1">
          <p className="font-semibold">三类指标独立展示与学术红线</p>
          <p className="text-ink">
            主观象似性、客观象似性与视觉复杂度各自独立建表与出图，
            <strong>严禁合成为单一“教育价值总分”</strong>；缺失字段统一存为{" "}
            <code className="font-mono">null</code> 并显示「暂无数据」，
            <strong>绝不画为 0</strong>；指标方向未经实验室确认前，不作高低优劣评判，不使用红绿灯配色。
          </p>
        </div>
      </section>

      {/* 三类指标各自独立分区（含覆盖摘要 + 独立口径卡 + 专题子页入口） */}
      <div className="space-y-6">
        {indicatorMeta.map(({ kind, href, badgeText }, idx) => {
          const counts = stats.metricRecordCounts[kind];
          const spec = methodologies[kind];

          return (
            <section
              key={kind}
              aria-labelledby={`metric-overview-${kind}`}
              className="panel space-y-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-rule pb-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-control bg-indigo-tint font-mono text-xs font-bold text-indigo-ink">
                      0{idx + 1}
                    </span>
                    <h2
                      id={`metric-overview-${kind}`}
                      className="text-xl font-bold text-indigo-ink"
                    >
                      {indicatorLabels[kind]}
                    </h2>
                    <span className="chip text-xs text-accent">{badgeText}</span>
                  </div>
                  <p className="text-sm text-secondary">{spec.subtitle}</p>
                </div>

                <Link href={href} className="btn-primary shrink-0 text-sm">
                  查看专题图表与数据表
                  <ArrowRight size={15} aria-hidden />
                </Link>
              </div>

              {/* 覆盖统计小卡（真实核实 vs 模板结构清晰分开） */}
              <dl className="grid gap-3 text-sm sm:grid-cols-3">
                <div className="rounded-control border border-rule bg-paper px-3.5 py-2.5">
                  <dt className="text-xs font-semibold text-secondary">已核实实测记录</dt>
                  <dd className="mt-1 font-semibold text-indigo-ink">
                    {counts.verified > 0 ? `${counts.verified} 条` : "暂无数据（待实验室导入）"}
                  </dd>
                </div>
                <div className="rounded-control border border-rule bg-paper px-3.5 py-2.5">
                  <dt className="text-xs font-semibold text-secondary">当前模板记录数</dt>
                  <dd className="mt-1 font-semibold text-indigo-ink">
                    {counts.total} 条（数值字段保留 null）
                  </dd>
                </div>
                <div className="rounded-control border border-rule bg-paper px-3.5 py-2.5">
                  <dt className="text-xs font-semibold text-secondary">独立可视化入口</dt>
                  <dd className="mt-1">
                    <Link href={href} className="text-link font-medium">
                      进入 {indicatorLabels[kind]} 子页 →
                    </Link>
                  </dd>
                </div>
              </dl>

              <MethodologyCard spec={spec} compact />
            </section>
          );
        })}
      </div>

      {/* 各概念三类指标覆盖状态矩阵（纯客观覆盖状态，不求总分、不排名） */}
      <section aria-labelledby="coverage-matrix-heading" className="panel space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="coverage-matrix-heading" className="text-lg font-bold text-indigo-ink">
              各概念三类指标覆盖状态对照（仅列出状态，不合分、不排名）
            </h2>
            <p className="mt-1 text-xs text-secondary">
              帮助快速核查各示范概念在三类独立指标表中的覆盖情况与空态样例（例如示范概念 B 缺客观指标）。
            </p>
          </div>
          <Link href="/resources/" className="text-link text-sm font-medium">
            返回专业资源库 →
          </Link>
        </div>

        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">对象 / 概念</th>
                <th scope="col">{indicatorLabels.subjective}</th>
                <th scope="col">{indicatorLabels.objective}</th>
                <th scope="col">{indicatorLabels.complexity}</th>
                <th scope="col">审核与数据状态</th>
                <th scope="col">详情</th>
              </tr>
            </thead>
            <tbody>
              {summaries.map((item) => {
                const { concept, indicatorSummary } = item;
                const renderCell = (kind: IndicatorKind) => {
                  const slot = indicatorSummary[kind];
                  if (slot.verifiedValueCount > 0) {
                    return (
                      <span className="font-semibold text-accent">
                        已有实测值（{slot.verifiedValueCount} 条）
                      </span>
                    );
                  }
                  if (slot.recordCount > 0) {
                    return (
                      <div>
                        <span>{slot.recordCount} 条模板（数值 null）</span>
                        {slot.hasDemoChartPreview && (
                          <div className="text-xs text-warning">含独立图表示意预览</div>
                        )}
                      </div>
                    );
                  }
                  return <span className="null-token">暂无记录（空态）</span>;
                };

                return (
                  <tr key={concept.conceptId}>
                    <td>
                      <div className="font-semibold text-indigo-ink">{concept.conceptName}</div>
                      <div className="font-mono text-xs text-secondary">{concept.conceptId}</div>
                    </td>
                    <td>{renderCell("subjective")}</td>
                    <td>{renderCell("objective")}</td>
                    <td>{renderCell("complexity")}</td>
                    <td>
                      <div className="flex flex-wrap gap-1.5">
                        <StatusBadge status={concept.dataStatus} />
                        {concept.expertReviewStatus && (
                          <ReviewBadge status={concept.expertReviewStatus} />
                        )}
                      </div>
                    </td>
                    <td>
                      <Link
                        href={resourceHref(concept.conceptId)}
                        className="text-link whitespace-nowrap text-sm font-medium"
                      >
                        查看详情 →
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 儿童学习测评框架简述（对应导航结构说明，严格遵守伦理边界） */}
      <section aria-labelledby="assessment-framework-heading" className="panel space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ClipboardList size={18} className="text-indigo-ink" aria-hidden />
            <h2 id="assessment-framework-heading" className="text-lg font-semibold text-indigo-ink">
              儿童学习测评框架说明
            </h2>
          </div>
          <StatusBadge status="planned" label="正式测评任务与效度待实验室确认" />
        </div>
        <p className="text-sm leading-relaxed text-secondary">
          平台儿童学习评价模块围绕「学习前测 → 过程任务 → 学习后测 → 情境迁移」组织结构化演示流程。正式测评题目、评分标准与维度定义由实验室审定后启用；公开版仅做匿名任务演示与教育支持建议呈现，绝不采集儿童个人信息，绝不输出临床诊断或发展障碍判断。
        </p>
        <div className="flex flex-wrap gap-4 pt-1 text-sm">
          <Link href="/application/learning-demo/" className="text-link font-medium">
            查看匿名学习任务演示入口 →
          </Link>
          <Link href="/evaluation/" className="text-link font-medium">
            查看测试与验证说明 →
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
