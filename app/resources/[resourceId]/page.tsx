import { ArrowRight, Info, ShieldAlert } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MetricBarChart, type MetricChartDatum } from "@/components/charts/metric-bar-chart";
import { PageShell } from "@/components/layout/page-shell";
import {
  ComplexityMetricsTable,
  ObjectiveMetricsTable,
  SubjectiveRatingsTable,
} from "@/components/metrics/metric-record-tables";
import { MethodologyCard } from "@/components/metrics/methodology-card";
import {
  FourPanelComparison,
  type ComparisonPanelSlot,
} from "@/components/resource/four-panel-comparison";
import { EmptyState, MissingValue, ReviewBadge, StatusBadge } from "@/components/status/status";
import {
  data,
  formatText,
  getGlyphById,
  getIndicatorMethodology,
  getResource,
  getResourceSources,
  getSourceById,
  hasComputedNumericValue,
  hasSubjectiveNumericValue,
} from "@/lib/data";
import { chartDemo } from "@/lib/data/chart-demo";
import {
  UNPROVIDED_VALUE,
  comparisonSystems,
  indicatorLabels,
  licenseStatusLabels,
  relationTypeLabels,
  scriptLabels,
  sourceTypeLabels,
} from "@/lib/data/vocabulary";
import { navigation } from "@/lib/routes";
import type { IndicatorKind } from "@/types/domain";

type ResourcePageProps = { params: Promise<{ resourceId: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return data.concepts.map(({ conceptId }) => ({ resourceId: conceptId }));
}

export async function generateMetadata({ params }: ResourcePageProps): Promise<Metadata> {
  const { resourceId } = await params;
  return { title: getResource(resourceId)?.concept.conceptName ?? "资源详情" };
}

function buildDemoFixtureData(kind: IndicatorKind): MetricChartDatum[] {
  const unitLabel = kind === "subjective" ? "示意量尺分" : "示意占位单位";
  return [
    ...chartDemo.series[kind].map((pt, idx) => ({
      id: `${kind}-demo-${idx}`,
      label: `${pt.label}（演示预览）`,
      value: pt.value,
      unitLabel,
      scopeLabel: "通用布局示意（独立于研究表）",
      sampleOrVersion: "未接入真实样本/版本",
      sourceLabel: "图表示例",
      status: "demo" as const,
    })),
    {
      id: `${kind}-null-slot`,
      label: "缺失对照项",
      value: null,
      unitLabel,
      scopeLabel: "示例中的空缺项",
      sampleOrVersion: UNPROVIDED_VALUE,
      sourceLabel: "图表示例",
      status: "demo" as const,
      note: "缺失项在图表中留空",
    },
  ];
}

export default async function ResourcePage({ params }: ResourcePageProps) {
  const { resourceId } = await params;
  const resource = getResource(resourceId);
  if (!resource) notFound();

  const { concept, glyphs, mappings, subjectiveRatings, objectiveMetrics, complexityMetrics } =
    resource;

  const conceptSource = getSourceById(concept.sourceId);
  const allSources = getResourceSources(concept.conceptId);

  const panels: ComparisonPanelSlot[] = comparisonSystems.map((system) => {
    if (system === "object") {
      const entries = (concept.objectImages ?? []).map((image) => ({
        image,
        sourceTitle: getSourceById(image.sourceId)?.title ?? image.sourceId,
      }));
      return {
        system,
        label: scriptLabels[system],
        entries,
      };
    }

    const matchingGlyphs = glyphs.filter((g) => g.scriptSystem === system);
    const entries = matchingGlyphs.flatMap((glyph) =>
      (glyph.images ?? []).map((image) => ({
        image,
        sourceTitle: getSourceById(image.sourceId)?.title ?? image.sourceId,
        glyphId: glyph.glyphId,
        glyphDisplayName: glyph.displayName,
        meaning: glyph.meaning,
        pronunciation: glyph.pronunciation,
        period: glyph.period,
        variantLabel: glyph.variant,
        versionLabel: glyph.version,
        reviewStatus: glyph.expertReviewStatus,
      })),
    );

    return {
      system,
      label: scriptLabels[system],
      entries,
      missingGlyphId: matchingGlyphs[0]?.glyphId,
      missingReviewStatus: matchingGlyphs[0]?.expertReviewStatus ?? null,
    };
  });

  const missingMappingSystems = (["oracle_bone", "dongba", "simplified_hanzi"] as const).filter(
    (sys) =>
      !mappings.some((m) => {
        const glyph = getGlyphById(m.glyphId);
        return glyph?.scriptSystem === sys;
      }),
  );

  const subjectiveSpec = getIndicatorMethodology("subjective", concept.conceptId);
  const objectiveSpec = getIndicatorMethodology("objective", concept.conceptId);
  const complexitySpec = getIndicatorMethodology("complexity", concept.conceptId);

  const isChartDemoConcept = concept.conceptId === chartDemo.conceptId;
  const hasRealSubjective = subjectiveRatings.some(hasSubjectiveNumericValue);
  const hasRealObjective = objectiveMetrics.some(hasComputedNumericValue);
  const hasRealComplexity = complexityMetrics.some(hasComputedNumericValue);

  return (
    <PageShell
      title={concept.conceptName}
      description={
        concept.description ??
        "四图按同一对象并列展示。点击图像可查看大图、来源与版本。"
      }
      parent={navigation[1]}
      status={concept.dataStatus}
    >
      <nav className="detail-index" aria-label="概念详情目录"><a href="#comparison-title">四图对照</a><a href="#object-meta-heading">基本信息</a><a href="#mapping-title">概念对应</a><a href="#metrics-section-title">三类指标</a><a href="#sources-heading">来源与审核</a></nav>
{/* 2. 四图并列对照区 */}
      <section aria-labelledby="comparison-title" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="comparison-title" className="text-xl font-bold text-accent-hover">
              四图对照
            </h2>
            <p className="mt-1 text-sm text-secondary">
              各图按原比例展示，排列顺序不表示文字的历史演变。
            </p>
          </div>
          <span className="font-mono text-xs text-secondary">概念编号：{concept.conceptId}</span>
        </div>

        <FourPanelComparison
          conceptId={concept.conceptId}
          conceptName={concept.conceptName}
          conceptStatus={concept.dataStatus}
          panels={panels}
        />
      </section>

      {/* 1. 对象基本信息与快捷流转 */}
      <section aria-labelledby="object-meta-heading" className="panel space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 id="object-meta-heading" className="text-lg font-semibold text-accent-hover">
              基本信息
            </h2>
            <ReviewBadge status={concept.expertReviewStatus} />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/metrics/" className="btn-secondary px-3 py-1.5 text-xs">
              进入指标体系总览
            </Link>
            <Link
              href={`/application/resource-analysis/?concept=${encodeURIComponent(concept.conceptId)}`}
              className="btn-primary px-3 py-1.5 text-xs"
            >
              进入资源特征分析体验
              <ArrowRight size={14} aria-hidden />
            </Link>
          </div>
        </div>

        <dl className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-control border border-rule bg-paper px-3.5 py-2.5">
            <dt className="text-xs font-semibold text-secondary">资源编号</dt>
            <dd className="mt-1 font-mono font-semibold text-accent-hover">{concept.conceptId}</dd>
          </div>
          <div className="rounded-control border border-rule bg-paper px-3.5 py-2.5">
            <dt className="text-xs font-semibold text-secondary">概念说明</dt>
            <dd className="mt-1 text-ink">
              {concept.description ?? <MissingValue label="暂无数据（待专家提供）" />}
            </dd>
          </div>
          <div className="rounded-control border border-rule bg-paper px-3.5 py-2.5">
            <dt className="text-xs font-semibold text-secondary">主要来源</dt>
            <dd className="mt-1 text-ink">
              {conceptSource ? `${conceptSource.title}（${conceptSource.sourceId}）` : concept.sourceId}
            </dd>
          </div>
          <div className="rounded-control border border-rule bg-paper px-3.5 py-2.5">
            <dt className="text-xs font-semibold text-secondary">更新时间</dt>
            <dd className="mt-1 font-mono text-ink">
              {concept.updatedAt ?? <MissingValue label={UNPROVIDED_VALUE} />}
            </dd>
          </div>
        </dl>
      </section>

      {/* 3. 概念对应关系说明（严守非历史演变红线） */}
      <section aria-labelledby="mapping-title" className="panel space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="mapping-title" className="text-xl font-bold text-accent-hover">
            概念对应关系说明（非历史演变谱系）
          </h2>
          <span className="chip text-xs text-accent-hover">跨符号对照 · 不推导历史演变</span>
        </div>

        <div className="flex items-start gap-2.5 rounded-control border border-accent-hover/20 bg-accent-tint/60 p-3.5 text-sm text-accent-hover">
          <ShieldAlert size={18} className="mt-0.5 shrink-0" aria-hidden />
          <p>
            <strong>口径声明：</strong>
            本页面所列甲骨文、东巴文与简体汉字均基于同一现实对象或语义概念进行跨符号对照展示。除非实验室审定的专业资料明确支持，
            <strong>不将不同文字系统之间的关系解读或绘制为历史演变谱系</strong>。
          </p>
        </div>

        {mappings.length ? (
          <div className="data-table-wrap" tabIndex={0} role="region" aria-label="概念对应关系，可横向滚动">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">映射编号</th>
                  <th scope="col">文字系统</th>
                  <th scope="col">关联符号编号</th>
                  <th scope="col">对应关系类型</th>
                  <th scope="col">关系说明</th>
                  <th scope="col">审核状态</th>
                  <th scope="col">来源</th>
                </tr>
              </thead>
              <tbody>
                {mappings.map((row) => {
                  const glyph = getGlyphById(row.glyphId);
                  const source = getSourceById(row.sourceId);
                  return (
                    <tr key={row.mappingId}>
                      <td className="font-mono text-xs text-accent-hover">{row.mappingId}</td>
                      <td>{glyph ? scriptLabels[glyph.scriptSystem] : UNPROVIDED_VALUE}</td>
                      <td className="font-mono text-xs">{row.glyphId}</td>
                      <td>
                        <span className="chip text-xs">
                          {row.relationType
                            ? relationTypeLabels[row.relationType]
                            : UNPROVIDED_VALUE}
                        </span>
                      </td>
                      <td>
                        {row.explanation ?? (
                          <MissingValue label="暂无数据（待专业人员补充对应说明）" />
                        )}
                      </td>
                      <td>
                        <ReviewBadge status={row.expertReviewStatus} />
                      </td>
                      <td>
                        <div>{source?.title ?? row.sourceId}</div>
                        <div className="font-mono text-xs text-secondary">{row.sourceId}</div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            title="暂无对应关系记录"
            reason="当前概念尚未录入概念—符号对应关系记录。"
          />
        )}

        {missingMappingSystems.length > 0 && (
          <p className="text-xs text-secondary">
            未收录对应关系的对比系统：
            <strong>{missingMappingSystems.map((s) => scriptLabels[s]).join("、")}</strong>
            （保持缺失空态，不自动补齐）。
          </p>
        )}
      </section>

      {/* 4. 三类原始指标独立区块（绝不合并总分） */}
      <section aria-labelledby="metrics-section-title" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <h2 id="metrics-section-title" className="text-xl font-bold text-accent-hover">
              三类原始指标
            </h2>
            <p className="text-sm text-secondary">
              各项指标保留原有量尺、单位、算法版本与样本量。各自解读，不合成总分。
            </p>
          </div>
          <Link href="/metrics/" className="text-link text-sm font-semibold">
            进入跨概念指标总览 →
          </Link>
        </div>

        {/* 4.1 幼儿主观象似性 */}
        <article className="panel space-y-5" aria-labelledby="sub-metrics-heading">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
            <div>
              <h3 id="sub-metrics-heading" className="text-lg font-semibold text-accent-hover">
                1. {indicatorLabels.subjective}
              </h3>
              <p className="text-xs text-secondary">
                按原研究量表、任务与年龄组独立呈现；不与其他两类指标合并。
              </p>
            </div>
            <Link href="/metrics/subjective-similarity/" className="text-link text-sm font-medium">
              查看主观象似性专题页 →
            </Link>
          </div>

          <SubjectiveRatingsTable
            rows={subjectiveRatings}
            emptyReason={`概念 ${concept.conceptId} 当前暂无幼儿主观象似性评分记录。`}
          />

          {isChartDemoConcept && !hasRealSubjective && (
            <MetricBarChart
              kind="subjective"
              title="示范概念 A · 主观象似性示例图表"
              subtitle="暂无实测数值。下图和配套表格使用独立演示样例，缺失项留空。"
              yAxisLabel="示意数值"
              domain={[0, 5]}
              data={buildDemoFixtureData("subjective")}
              isDemoFixture
              fixtureBanner={chartDemo.label}
            />
          )}

          <MethodologyCard spec={subjectiveSpec} compact />
        </article>

        {/* 4.2 客观象似性 */}
        <article className="panel space-y-5" aria-labelledby="obj-metrics-heading">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
            <div>
              <h3 id="obj-metrics-heading" className="text-lg font-semibold text-accent-hover">
                2. {indicatorLabels.objective}（计算机视觉 / 拓扑）
              </h3>
              <p className="text-xs text-secondary">
                逐项展示计算机视觉与拓扑客观指标、算法版本及输入图像编号。
              </p>
            </div>
            <Link href="/metrics/objective-similarity/" className="text-link text-sm font-medium">
              查看客观象似性专题页 →
            </Link>
          </div>

          <ObjectiveMetricsTable
            rows={objectiveMetrics}
            emptyReason={`概念 ${concept.conceptId} 当前暂无客观象似性指标记录（缺失状态如实呈现，不以 0 或其他概念数据填充）。`}
          />

          {isChartDemoConcept && !hasRealObjective && (
            <MetricBarChart
              kind="objective"
              title="示范概念 A · 客观象似性示例图表"
              subtitle="暂无实测数值。下图和配套表格使用独立演示样例，缺失项留空。"
              yAxisLabel="示意数值"
              domain={[0, 5]}
              data={buildDemoFixtureData("objective")}
              isDemoFixture
              fixtureBanner={chartDemo.label}
            />
          )}

          <MethodologyCard spec={objectiveSpec} compact />
        </article>

        {/* 4.3 视觉复杂度 */}
        <article className="panel space-y-5" aria-labelledby="cmp-metrics-heading">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
            <div>
              <h3 id="cmp-metrics-heading" className="text-lg font-semibold text-accent-hover">
                3. {indicatorLabels.complexity}
              </h3>
              <p className="text-xs text-secondary">
                各项视觉复杂度子指标独立展示，保留原始算法与归一化方式，不合成为单一分数。
              </p>
            </div>
            <Link href="/metrics/visual-complexity/" className="text-link text-sm font-medium">
              查看视觉复杂度专题页 →
            </Link>
          </div>

          <ComplexityMetricsTable
            rows={complexityMetrics}
            emptyReason={`概念 ${concept.conceptId} 当前暂无视觉复杂度指标记录。`}
          />

          {isChartDemoConcept && !hasRealComplexity && (
            <MetricBarChart
              kind="complexity"
              title="示范概念 A · 视觉复杂度示例图表"
              subtitle="暂无实测数值。下图和配套表格使用独立演示样例，缺失项留空。"
              yAxisLabel="示意数值"
              domain={[0, 5]}
              data={buildDemoFixtureData("complexity")}
              isDemoFixture
              fixtureBanner={chartDemo.label}
            />
          )}

          <MethodologyCard spec={complexitySpec} compact />
        </article>
      </section>

      {/* 5. 来源与审核汇总 */}
      <section aria-labelledby="sources-heading" className="panel space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Info size={18} className="text-accent-hover" aria-hidden />
            <h2 id="sources-heading" className="text-xl font-bold text-accent-hover">
              来源、版权与审核记录
            </h2>
          </div>
          <span className="font-mono text-xs text-secondary">
            关联来源：{allSources.length} 条
          </span>
        </div>

        {allSources.length ? (
          <div className="data-table-wrap" tabIndex={0} role="region" aria-label="材料来源与审核，可横向滚动">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">来源编号</th>
                  <th scope="col">类型</th>
                  <th scope="col">题名 / 说明</th>
                  <th scope="col">文献 / 链接</th>
                  <th scope="col">版权与授权</th>
                  <th scope="col">数据状态</th>
                  <th scope="col">更新时间</th>
                </tr>
              </thead>
              <tbody>
                {allSources.map((src) => (
                  <tr key={src.sourceId}>
                    <td className="font-mono text-xs text-accent-hover">{src.sourceId}</td>
                    <td>{sourceTypeLabels[src.sourceType]}</td>
                    <td>
                      <div className="font-medium text-accent-hover">{src.title}</div>
                      {src.description && (
                        <p className="mt-0.5 text-xs text-secondary">{src.description}</p>
                      )}
                    </td>
                    <td>
                      {src.url ? (
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-link break-all text-xs"
                        >
                          {src.url}
                        </a>
                      ) : (
                        formatText(src.reference, UNPROVIDED_VALUE)
                      )}
                    </td>
                    <td>
                      {src.licenseStatus
                        ? licenseStatusLabels[src.licenseStatus]
                        : UNPROVIDED_VALUE}
                    </td>
                    <td>
                      <StatusBadge status={src.dataStatus} />
                    </td>
                    <td className="font-mono text-xs">
                      {src.updatedAt ?? <MissingValue label={UNPROVIDED_VALUE} />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title="暂无来源记录" reason="该概念尚未关联来源条目，待补充。" />
        )}

        <p className="text-xs text-secondary">
          注：本页涉及的全部文字系统记录均保留原始审核标记；若为「待专家审核」或「未提供」，不代表实验室学术定稿。
        </p>
      </section>
    </PageShell>
  );
}
