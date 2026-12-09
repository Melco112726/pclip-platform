"use client";

import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { MetricBarChart, type MetricChartDatum } from "@/components/charts/metric-bar-chart";
import {
  ComplexityMetricsTable,
  ObjectiveMetricsTable,
  SubjectiveRatingsTable,
} from "@/components/metrics/metric-record-tables";
import { MethodologyCard } from "@/components/metrics/methodology-card";
import { MetricsTabs } from "@/components/metrics/metrics-tabs";
import { EmptyState, ReviewBadge, StatusBadge } from "@/components/status/status";
import type { IndicatorMethodologySpec } from "@/lib/data";
import {
  formatSampleSize,
  formatScaleRange,
  getConceptById,
  getGlyphById,
  getSourceById,
  hasComputedNumericValue,
  hasSubjectiveNumericValue,
} from "@/lib/data";
import { chartDemo } from "@/lib/data/chart-demo";
import {
  UNPROVIDED_VALUE,
  dataStatusLabels,
  indicatorLabels,
  methodFamilyLabels,
  scriptLabels,
} from "@/lib/data/vocabulary";
import type {
  ComplexityMetric,
  Concept,
  DataStatus,
  IndicatorKind,
  ObjectiveMetric,
  SubjectiveRating,
} from "@/types/domain";

type MetricExplorerProps =
  | {
      kind: "subjective";
      concepts: Concept[];
      rows: SubjectiveRating[];
      methodology: IndicatorMethodologySpec;
    }
  | {
      kind: "objective";
      concepts: Concept[];
      rows: ObjectiveMetric[];
      methodology: IndicatorMethodologySpec;
    }
  | {
      kind: "complexity";
      concepts: Concept[];
      rows: ComplexityMetric[];
      methodology: IndicatorMethodologySpec;
    };

const statusOptions = Object.keys(dataStatusLabels) as DataStatus[];

function buildConceptFixtureData(kind: IndicatorKind): MetricChartDatum[] {
  const unitLabel = kind === "subjective" ? "示意量尺分" : "示意占位单位";
  const missingConceptNote =
    kind === "objective"
      ? "DEMO_B 当前无客观指标记录（null），图表中保持空位，绝不画成 0"
      : "DEMO_B 当前数值字段为 null，图表中保持空位，绝不画成 0";

  return [
    ...chartDemo.series[kind].map((pt, idx) => ({
      id: `${kind}-fixture-${idx}`,
      label: `示范概念 A · ${pt.label}`,
      value: pt.value,
      unitLabel,
      scopeLabel: "通用布局示意（与研究表隔离）",
      sampleOrVersion: "待实验室确认样本与版本",
      sourceLabel: "lib/data/chart-demo.ts（独立占位）",
      status: "demo" as const,
      note: "仅用于预览 Recharts 图表与同步表格交互",
    })),
    {
      id: `${kind}-fixture-null-b`,
      label: "示范概念 B（缺失对照）",
      value: null,
      unitLabel,
      scopeLabel: "缺失值留空验证（null）",
      sampleOrVersion: UNPROVIDED_VALUE,
      sourceLabel: "数据红线验证槽位",
      status: "demo" as const,
      note: missingConceptNote,
    },
  ];
}

export function MetricExplorer(props: MetricExplorerProps) {
  const { kind, concepts, methodology } = props;

  const [selectedConceptId, setSelectedConceptId] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<"all" | DataStatus>("all");
  const [selectedSubFilter, setSelectedSubFilter] = useState<string>("all");

  // Extra scope filter options specific to each indicator kind (to prevent cross-scope mixing).
  const scopeOptions = useMemo(() => {
    if (props.kind === "subjective") {
      const ages = [...new Set(props.rows.map((r) => r.ageGroup).filter((v): v is string => Boolean(v)))];
      return { label: "按研究年龄组（不跨组混排）", options: ages.map((v) => ({ value: v, label: v })) };
    }
    if (props.kind === "objective") {
      const families = [
        ...new Set(props.rows.map((r) => r.methodFamily).filter((v): v is NonNullable<ObjectiveMetric["methodFamily"]> => Boolean(v))),
      ];
      return {
        label: "按方法类别（CV / 拓扑）",
        options: families.map((v) => ({ value: v, label: methodFamilyLabels[v] })),
      };
    }
    const metricNames = [...new Set(props.rows.map((r) => r.metricName).filter((v): v is string => Boolean(v)))];
    return {
      label: "按复杂度子指标名称",
      options: metricNames.map((v) => ({ value: v, label: v })),
    };
  }, [props]);

  const filteredSubjective = useMemo(() => {
    if (props.kind !== "subjective") return [];
    return props.rows.filter((row) => {
      if (selectedConceptId !== "all" && row.conceptId !== selectedConceptId) return false;
      if (selectedStatus !== "all" && row.dataStatus !== selectedStatus) return false;
      if (selectedSubFilter !== "all" && row.ageGroup !== selectedSubFilter) return false;
      return true;
    });
  }, [props, selectedConceptId, selectedStatus, selectedSubFilter]);

  const filteredObjective = useMemo(() => {
    if (props.kind !== "objective") return [];
    return props.rows.filter((row) => {
      if (selectedConceptId !== "all" && row.conceptId !== selectedConceptId) return false;
      if (selectedStatus !== "all" && row.dataStatus !== selectedStatus) return false;
      if (selectedSubFilter !== "all" && row.methodFamily !== selectedSubFilter) return false;
      return true;
    });
  }, [props, selectedConceptId, selectedStatus, selectedSubFilter]);

  const filteredComplexity = useMemo(() => {
    if (props.kind !== "complexity") return [];
    return props.rows.filter((row) => {
      if (selectedConceptId !== "all" && row.conceptId !== selectedConceptId) return false;
      if (selectedStatus !== "all" && row.dataStatus !== selectedStatus) return false;
      if (selectedSubFilter !== "all" && row.metricName !== selectedSubFilter) return false;
      return true;
    });
  }, [props, selectedConceptId, selectedStatus, selectedSubFilter]);

  // Group any real/non-null numerical records strictly by identical measurement scope/version.
  const groupedRealCharts = useMemo(() => {
    const groups = new Map<
      string,
      {
        title: string;
        subtitle: string;
        yAxisLabel: string;
        domain?: [number, number];
        items: MetricChartDatum[];
      }
    >();

    if (props.kind === "subjective") {
      for (const row of filteredSubjective) {
        if (!hasSubjectiveNumericValue(row)) continue;
        const measure = row.measureName ?? "未命名量表";
        const age = row.ageGroup ?? "未提供年龄组";
        const ver = row.version ?? "未提供版本";
        const key = `${measure}__${age}__${ver}`;
        const concept = getConceptById(row.conceptId);
        const glyph = row.glyphId ? getGlyphById(row.glyphId) : undefined;
        const source = getSourceById(row.sourceId);

        if (!groups.has(key)) {
          groups.set(key, {
            title: `${measure}（年龄组：${age}）`,
            subtitle: `独立口径分组 · 版本：${ver} · 量尺：${formatScaleRange(row.scoreMin, row.scoreMax)}`,
            yAxisLabel: "主观评分均值",
            domain:
              row.scoreMin !== null && row.scoreMax !== null
                ? [row.scoreMin, row.scoreMax]
                : undefined,
            items: [],
          });
        }
        groups.get(key)!.items.push({
          id: row.recordId,
          label: `${concept?.conceptName ?? row.conceptId}${glyph ? ` · ${scriptLabels[glyph.scriptSystem]}` : ""}`,
          value: row.scoreMean,
          unitLabel: "",
          scopeLabel: `${measure} / ${age}（量尺 ${formatScaleRange(row.scoreMin, row.scoreMax)}）`,
          sampleOrVersion: `${formatSampleSize(row.sampleSize)} · ${ver}`,
          sourceLabel: source ? `${source.title}（${source.sourceId}）` : row.sourceId,
          status: row.dataStatus,
        });
      }
    } else if (props.kind === "objective") {
      for (const row of filteredObjective) {
        if (!hasComputedNumericValue(row)) continue;
        const name = row.metricName ?? "未命名客观指标";
        const family = row.methodFamily ? methodFamilyLabels[row.methodFamily] : "未提供方法类别";
        const ver = row.algorithmVersion ?? "未提供算法版本";
        const key = `${name}__${family}__${ver}`;
        const concept = getConceptById(row.conceptId);
        const glyph = row.glyphId ? getGlyphById(row.glyphId) : undefined;
        const source = getSourceById(row.sourceId);

        if (!groups.has(key)) {
          groups.set(key, {
            title: `${name}（${family}）`,
            subtitle: `算法：${row.algorithmName ?? UNPROVIDED_VALUE} · 版本：${ver} · 同版本独立对比`,
            yAxisLabel: row.unit ?? "指标原始值",
            items: [],
          });
        }
        groups.get(key)!.items.push({
          id: row.metricId,
          label: `${concept?.conceptName ?? row.conceptId}${glyph ? ` · ${scriptLabels[glyph.scriptSystem]}` : ""}`,
          value: row.value,
          unitLabel: row.unit ?? "",
          scopeLabel: `${family} / 单位：${row.unit ?? UNPROVIDED_VALUE}`,
          sampleOrVersion: `${row.algorithmName ?? UNPROVIDED_VALUE} ${ver}`,
          sourceLabel: source ? `${source.title}（${source.sourceId}）` : row.sourceId,
          status: row.dataStatus,
        });
      }
    } else {
      for (const row of filteredComplexity) {
        if (!hasComputedNumericValue(row)) continue;
        const name = row.metricName ?? "未命名复杂度指标";
        const ver = row.algorithmVersion ?? "未提供算法版本";
        const key = `${name}__${ver}`;
        const concept = getConceptById(row.conceptId);
        const glyph = row.glyphId ? getGlyphById(row.glyphId) : undefined;
        const source = getSourceById(row.sourceId);

        if (!groups.has(key)) {
          groups.set(key, {
            title: `${name}（视觉复杂度子指标）`,
            subtitle: `算法：${row.algorithmName ?? UNPROVIDED_VALUE} · 版本：${ver} · 单项独立展示`,
            yAxisLabel: row.unit ?? "复杂度原始值",
            items: [],
          });
        }
        groups.get(key)!.items.push({
          id: row.metricId,
          label: `${concept?.conceptName ?? row.conceptId}${glyph ? ` · ${scriptLabels[glyph.scriptSystem]}` : ""}`,
          value: row.value,
          unitLabel: row.unit ?? "",
          scopeLabel: `单位：${row.unit ?? UNPROVIDED_VALUE} / 归一化：${row.normalization ?? UNPROVIDED_VALUE}`,
          sampleOrVersion: `${row.algorithmName ?? UNPROVIDED_VALUE} ${ver}`,
          sourceLabel: source ? `${source.title}（${source.sourceId}）` : row.sourceId,
          status: row.dataStatus,
        });
      }
    }

    return [...groups.values()];
  }, [props.kind, filteredSubjective, filteredObjective, filteredComplexity]);

  const activeRowCount =
    props.kind === "subjective"
      ? filteredSubjective.length
      : props.kind === "objective"
        ? filteredObjective.length
        : filteredComplexity.length;

  const selectedConcept =
    selectedConceptId === "all" ? null : concepts.find((c) => c.conceptId === selectedConceptId) ?? null;

  const showDemoFixturePreview =
    groupedRealCharts.length === 0 &&
    (selectedConceptId === "all" || selectedConceptId === chartDemo.conceptId) &&
    (selectedStatus === "all" || selectedStatus === "demo") &&
    selectedSubFilter === "all";

  const hasActiveFilter =
    selectedConceptId !== "all" || selectedStatus !== "all" || selectedSubFilter !== "all";

  function resetFilters() {
    setSelectedConceptId("all");
    setSelectedStatus("all");
    setSelectedSubFilter("all");
  }

  return (
    <div className="space-y-6">
      <MetricsTabs current={kind} />

      {/* 独立口径与筛选栏 */}
      <section aria-label={`${indicatorLabels[kind]}筛选`} className="panel space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-indigo-ink" aria-hidden />
            <h2 className="text-base font-semibold text-indigo-ink">
              按概念与口径维度筛选（{indicatorLabels[kind]}）
            </h2>
          </div>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="btn-secondary px-3 py-1.5 text-xs"
            >
              <RotateCcw size={13} aria-hidden />
              重置筛选
            </button>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-1.5">
            <label htmlFor="metric-concept-filter" className="block text-xs font-semibold text-secondary">
              选择对象 / 概念
            </label>
            <select
              id="metric-concept-filter"
              value={selectedConceptId}
              onChange={(e) => setSelectedConceptId(e.target.value)}
              className="w-full rounded-control border border-rule bg-paper px-3 py-2 text-sm text-ink"
            >
              <option value="all">全部概念（共 {concepts.length} 条）</option>
              {concepts.map((c) => (
                <option key={c.conceptId} value={c.conceptId}>
                  {c.conceptName}（{c.conceptId}）
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="metric-status-filter" className="block text-xs font-semibold text-secondary">
              按数据真实性状态
            </label>
            <select
              id="metric-status-filter"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as "all" | DataStatus)}
              className="w-full rounded-control border border-rule bg-paper px-3 py-2 text-sm text-ink"
            >
              <option value="all">全部状态</option>
              {statusOptions.map((st) => (
                <option key={st} value={st}>
                  {dataStatusLabels[st]}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="metric-scope-filter" className="block text-xs font-semibold text-secondary">
              {scopeOptions.label}
            </label>
            <select
              id="metric-scope-filter"
              value={selectedSubFilter}
              onChange={(e) => setSelectedSubFilter(e.target.value)}
              disabled={scopeOptions.options.length === 0}
              className="w-full rounded-control border border-rule bg-paper px-3 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-60"
            >
              <option value="all">
                {scopeOptions.options.length > 0
                  ? "全部口径（自动分图呈现）"
                  : "当前数据未录入分组值（待补充）"}
              </option>
              {scopeOptions.options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-3 text-xs text-secondary">
          <span>
            当前匹配研究记录：<strong className="text-indigo-ink">{activeRowCount}</strong> 条
            {selectedConcept && (
              <>
                {" · "}当前查看概念：
                <strong className="text-indigo-ink">{selectedConcept.conceptName}</strong>
              </>
            )}
          </span>
          {selectedConcept?.expertReviewStatus && (
            <ReviewBadge status={selectedConcept.expertReviewStatus} />
          )}
        </div>
      </section>

      {/* 1. Recharts 图表区：真实数据按同口径分图；一期演示按隔离的 chartDemo 展示并显式标缺 */}
      {groupedRealCharts.length > 0 ? (
        <div className="space-y-6">
          {groupedRealCharts.map((group) => (
            <MetricBarChart
              key={group.title + group.subtitle}
              kind={kind}
              title={group.title}
              subtitle={group.subtitle}
              yAxisLabel={group.yAxisLabel}
              domain={group.domain}
              data={group.items}
            />
          ))}
        </div>
      ) : showDemoFixturePreview ? (
        <MetricBarChart
          kind={kind}
          title={`${indicatorLabels[kind]} · 示范概念 A 图表与同步表布局预览`}
          subtitle="研究表中所有数值字段当前均保持 null（见下方研究记录表）；本图使用独立占位数据预览 Recharts 图表、同步数据表与缺失空位（DEMO_B / null）的呈现方式。"
          yAxisLabel="示意数值（中性展示）"
          domain={[0, 5]}
          data={buildConceptFixtureData(kind)}
          isDemoFixture
          fixtureBanner={chartDemo.label}
        />
      ) : (
        <section className="panel border-dashed space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-indigo-ink">
              {indicatorLabels[kind]}图表视图 · 暂无可绘制数值
            </h2>
            {selectedConcept && <StatusBadge status={selectedConcept.dataStatus} />}
          </div>
          <p className="text-sm text-secondary">
            {activeRowCount === 0
              ? `当前筛选条件下没有${indicatorLabels[kind]}记录（例如示范概念 B 缺客观指标、示范概念 C 待审核且未录入指标），严格呈现规范空状态，绝不以 0 或其他概念数据填充。`
              : `当前筛选出的 ${activeRowCount} 条记录中，所有研究数值字段均为 null（暂无数据），因此图表不绘制高度为 0 的假柱；完整字段与空值明细见下方同步数据表。`}
          </p>
        </section>
      )}

      {/* 2. 原始研究数据表（与资源详情页共享同一数据层与表结构） */}
      <section aria-labelledby="raw-table-heading" className="panel space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 id="raw-table-heading" className="text-lg font-semibold text-indigo-ink">
              原始指标数据表（源自 <code className="font-mono text-sm">data/</code>）
            </h2>
            <p className="mt-0.5 text-xs text-secondary">
              与资源详情页读取同一校验后静态 JSON 数据源，保留全部原始字段；任何缺失项均显示「暂无数据」或「未提供」，绝不补 0。
            </p>
          </div>
          <span className="font-mono text-xs text-secondary">共 {activeRowCount} 条记录</span>
        </div>

        {props.kind === "subjective" && (
          <SubjectiveRatingsTable
            rows={filteredSubjective}
            showConcept
            emptyReason="当前筛选条件下暂无幼儿主观象似性评分记录。"
          />
        )}
        {props.kind === "objective" && (
          <ObjectiveMetricsTable
            rows={filteredObjective}
            showConcept
            emptyReason="当前筛选条件下暂无客观象似性（CV / 拓扑）指标记录（例如示范概念 B 缺客观指标，严格保留空态）。"
          />
        )}
        {props.kind === "complexity" && (
          <ComplexityMetricsTable
            rows={filteredComplexity}
            showConcept
            emptyReason="当前筛选条件下暂无视觉复杂度指标记录。"
          />
        )}
      </section>

      {/* 3. 口径与方法说明卡（拍板定稿第 8 项） */}
      <MethodologyCard spec={methodology} />

      {/* 若无记录且有筛选，给出直观恢复提示 */}
      {activeRowCount === 0 && hasActiveFilter && (
        <EmptyState
          title="提示：可切回「全部概念」查看完整演示对比"
          reason="点击上方「重置筛选」即可重新对照示范概念 A（模板完整）、示范概念 B（缺客观指标空态）与示范概念 C（待专家审核）。"
        />
      )}
    </div>
  );
}
