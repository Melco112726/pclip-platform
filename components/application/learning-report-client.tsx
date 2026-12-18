"use client";

import {
  ArrowRight,
  BookOpen,
  Compass,
  FileBarChart2,
  Gamepad2,
  Layers,
  RotateCcw,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { WorkflowStepper } from "@/components/application/workflow-stepper";
import { MissingValue, StatusBadge } from "@/components/status/status";
import {
  evaluateLearning,
  generateReport,
  type AgeGroupOption,
  type EducationContext,
  type LearningReportResult,
  type StageEvaluationRow,
} from "@/lib/adapters/ai-adapter";
import {
  createAnonymousSessionId,
  loadAnonymousSession,
  type AnonymousDemoSession,
} from "@/lib/adapters/demo-session";
import { MISSING_VALUE } from "@/lib/data/vocabulary";
import { resourceHref } from "@/lib/routes";

function parseAge(raw: string | null): AgeGroupOption | undefined {
  if (raw === "3-4" || raw === "4-5" || raw === "5-6" || raw === "6-7") return raw;
  return undefined;
}

function parseContext(raw: string | null): EducationContext | undefined {
  if (raw === "school" || raw === "home" || raw === "museum") return raw;
  return undefined;
}

interface StageChartRow {
  stageLabel: string;
  completedTasks: number | null;
  referenceAlignedCount: number | null;
  totalTasks: number;
  rawSummary: string;
}

interface StageTooltipPayload {
  payload?: StageChartRow;
}

function StageChartTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: StageTooltipPayload[];
}) {
  if (!active || !payload?.length || !payload[0]?.payload) return null;
  const item = payload[0].payload;
  return (
    <div className="max-w-xs rounded-control border border-rule bg-panel p-3 text-xs shadow-sm">
      <p className="font-semibold text-accent-hover">{item.stageLabel}</p>
      <p className="mt-1 text-ink">原始演示记录：{item.rawSummary}</p>
      <p className="mt-0.5 text-secondary">
        标准化分数：{MISSING_VALUE}（null，待实验室审定）
      </p>
      <p className="mt-1 font-semibold text-warning">模拟演示（预置结果），非真实测评结论</p>
    </div>
  );
}

export function LearningReportClient() {
  const searchParams = useSearchParams();
  const queryConcept = searchParams.get("concept");
  const openPreset = searchParams.get("preset") === "1";
  const queryAge = parseAge(searchParams.get("age"));
  const queryContext = parseContext(searchParams.get("context"));

  const [mounted, setMounted] = useState(false);
  const [session, setSession] = useState<AnonymousDemoSession | null>(null);
  const [report, setReport] = useState<LearningReportResult | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [hasSessionResponses, setHasSessionResponses] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const buildReportFromSession = useCallback(
    async (targetSession: AnonymousDemoSession | null, forcePreset: boolean) => {
      setLoading(true);
      try {
        const conceptId = queryConcept ?? targetSession?.conceptId ?? "DEMO_A";
        const ageGroup = queryAge ?? targetSession?.ageGroup ?? "4-5";
        const context = queryContext ?? targetSession?.context ?? "school";
        const sessionId = forcePreset
          ? "DEMO-SESSION-PRESET"
          : targetSession?.sessionId ?? createAnonymousSessionId();

        const evaluation = await evaluateLearning({
          sessionId,
          conceptId,
          responses: forcePreset ? [] : targetSession?.responses ?? [],
          usePresetDemo: forcePreset,
        });

        const generated = await generateReport({
          conceptId,
          evaluation,
          ageGroup,
          context,
        });

        setReport(generated);
      } finally {
        setLoading(false);
      }
    },
    [queryConcept, queryAge, queryContext],
  );

  useEffect(() => {
    const stored = loadAnonymousSession();
    const existing = queryConcept && stored?.conceptId !== queryConcept ? null : stored;
    setReport(null);
    setSession(existing);
    const hasRecords = Boolean(existing && existing.responses.length > 0);
    setHasSessionResponses(hasRecords);

    if (openPreset) {
      void buildReportFromSession(null, true);
    } else if (hasRecords && existing) {
      void buildReportFromSession(existing, false);
    } else {
      setLoading(false);
    }
  }, [buildReportFromSession, openPreset, queryConcept]);

  const activeConceptId = report?.conceptId ?? queryConcept ?? session?.conceptId ?? "DEMO_A";

  const chartData: StageChartRow[] = (report?.stageComparison ?? []).map((row: StageEvaluationRow) => ({
    stageLabel: row.stageLabel,
    completedTasks: row.completedTasks === 0 ? null : row.completedTasks,
    referenceAlignedCount: row.completedTasks === 0 ? null : row.referenceAlignedCount,
    totalTasks: row.totalTasks,
    rawSummary: row.rawSummary,
  }));

  const hasChartPoints = chartData.some((d) => d.completedTasks !== null);

  return (
    <div className="grid grid-cols-1 gap-6">
      <WorkflowStepper currentStep={3} conceptId={activeConceptId} />

      {/* 1. 无作答记录时的友好引导（支持一键载入预置演示报告，绝不白屏） */}
      {!loading && !report && (
        <section
          aria-labelledby="empty-report-heading"
          className="panel border-dashed space-y-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <FileBarChart2 size={20} className="text-accent-hover" aria-hidden />
                <h2 id="empty-report-heading" className="text-xl font-bold text-accent-hover">
                  当前浏览器会话暂无演示作答记录
                </h2>
                <StatusBadge status="simulated" />
              </div>
              <p className="max-w-3xl text-sm leading-relaxed text-secondary">
                可以载入预置报告查看示例，也可以先完成匿名任务，再查看自己的体验记录。
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void buildReportFromSession(session, true)}
              className="btn-primary"
            >
              <Sparkles size={16} aria-hidden />
              载入预置演示报告
            </button>
            <Link
              href={`/application/learning-demo/?concept=${encodeURIComponent(activeConceptId)}`}
              className="btn-secondary"
            >
              <Gamepad2 size={16} aria-hidden />
              前往完成匿名演示任务
            </Link>
          </div>

          <div className="rounded-control border border-rule bg-paper p-4 text-xs leading-relaxed text-secondary">
            报告分别展示作答记录和教学建议。实验室尚未提供常模与计分规则，标准化分数显示「暂无数据」。
          </div>
        </section>
      )}

      {loading && (
        <section className="panel text-sm text-secondary">正在生成匿名学习表现演示报告…</section>
      )}

      {/* 2. 完整学习表现报告 */}
      {!loading && report && (
        <>
          {/* 报告头与状态切换栏 */}
          <section aria-labelledby="report-header-heading" className="panel space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-rule pb-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status="simulated" label="模拟演示（预置结果）· 模拟报告" />
                  <StatusBadge status="demo" />
                  <span className="font-mono text-xs text-secondary">
                    报告编号：{report.reportId}
                  </span>
                </div>
                <h2 id="report-header-heading" className="text-2xl font-bold text-accent-hover">
                  {report.conceptName} · 匿名学习表现演示报告
                </h2>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="chip">匿名编号：{report.sessionId}</span>
                  <span className="chip">概念编号：{report.conceptId}</span>
                  <span className="chip">参考年龄段：{report.ageGroupLabel}</span>
                  <span className="chip">参考场景：{report.contextLabel}</span>
                  <span className="chip">完成概览：{report.completionOverview.statusText}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {!report.isPresetReport ? (
                  <button
                    type="button"
                    onClick={() => void buildReportFromSession(session, true)}
                    className="btn-secondary px-3 py-1.5 text-xs"
                  >
                    <Sparkles size={14} aria-hidden />
                    切换查看预置演示报告
                  </button>
                ) : (
                  hasSessionResponses &&
                  session && (
                    <button
                      type="button"
                      onClick={() => void buildReportFromSession(session, false)}
                      className="btn-secondary px-3 py-1.5 text-xs"
                    >
                      <RotateCcw size={14} aria-hidden />
                      切回本次匿名会话报告
                    </button>
                  )
                )}
              </div>
            </div>

            {/* 严禁临床诊断与伦理边界声明 */}
            <div className="flex items-start gap-2.5 rounded-control border border-accent-hover/25 bg-accent-tint/65 p-4 text-sm text-accent-hover">
              <ShieldAlert size={19} className="mt-0.5 shrink-0" aria-hidden />
              <div className="space-y-1">
                <p className="font-semibold">怎样使用这份报告</p>
                <p className="text-xs leading-relaxed">{report.ethicsDisclaimer}</p>
              </div>
            </div>
          </section>

          {/* 3. 前测 / 过程 / 后测示意对比（图表 + 同步可读数据表） */}
          <section aria-labelledby="stage-compare-heading" className="panel space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-rule pb-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 id="stage-compare-heading" className="text-lg font-semibold text-accent-hover">
                    前测 / 过程 / 后测示意对比结构
                  </h3>
                  <span className="status status-demo">演示记录 · 非真实研究统计</span>
                </div>
                <p className="mt-1 text-xs text-secondary">
                  下方图表与同步表格仅反映当前匿名示范题的完成项与示例一致项计数；正式测评常模与标准化分数待实验室提供并审核后启用。
                </p>
              </div>
              <span className="font-mono text-xs text-secondary">
                接口：evaluateLearning() + generateReport()
              </span>
            </div>

            {hasChartPoints ? (
              <div className="space-y-2">
                <div role="region" tabIndex={0} aria-label="柱状图，可横向滚动" className="overflow-x-auto rounded-control border border-rule bg-paper p-3">
                  <div className="min-w-[340px]" style={{ height: 260 }}>
                    {mounted ? (
                      <ResponsiveContainer width="100%" height={260}>
                        <BarChart
                          data={chartData}
                          margin={{ top: 20, right: 24, left: 8, bottom: 12 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="#ded8d4" vertical={false} />
                          <XAxis
                            dataKey="stageLabel"
                            tick={{ fill: "#2b252a", fontSize: 12 }}
                            axisLine={{ stroke: "#ded8d4" }}
                            tickLine={false}
                          />
                          <YAxis
                            allowDecimals={false}
                            domain={[0, 3]}
                            tick={{ fill: "#605559", fontSize: 12 }}
                            axisLine={{ stroke: "#ded8d4" }}
                            tickLine={false}
                            label={{
                              value: "示范题项数",
                              angle: -90,
                              position: "insideLeft",
                              fill: "#605559",
                              fontSize: 12,
                              offset: 10,
                            }}
                          />
                          <Tooltip
                            cursor={{ fill: "#f8ecef", opacity: 0.5 }}
                            content={<StageChartTooltip />}
                          />
                          <Legend wrapperStyle={{ fontSize: 12 }} />
                          <Bar
                            dataKey="completedTasks"
                            name="已完成示范题数"
                            fill="#810f30"
                            radius={[4, 4, 0, 0]}
                            maxBarSize={44}
                            isAnimationActive={false}
                          >
                            <LabelList
                              dataKey="completedTasks"
                              position="top"
                              fill="#810f30"
                              fontSize={12}
                              formatter={(val: unknown) =>
                                val === null || val === undefined ? "" : String(val)
                              }
                            />
                          </Bar>
                          <Bar
                            dataKey="referenceAlignedCount"
                            name="示例引导一致项数"
                            fill="#17695f"
                            radius={[4, 4, 0, 0]}
                            maxBarSize={44}
                            isAnimationActive={false}
                          >
                            <LabelList
                              dataKey="referenceAlignedCount"
                              position="top"
                              fill="#17695f"
                              fontSize={12}
                              formatter={(val: unknown) =>
                                val === null || val === undefined ? "" : String(val)
                              }
                            />
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-secondary">
                        正在加载示意对比图（下方同步数据表始终可读）…
                      </div>
                    )}
                  </div>
                </div>
                <p className="text-xs text-secondary">
                  没有作答记录的阶段留空。图中数值只用于说明本次任务的完成情况。
                </p>
              </div>
            ) : (
              <div className="rounded-control border border-dashed border-rule bg-paper px-4 py-6 text-center text-sm text-secondary">
                各阶段暂无作答数据，已保留空位状态。
              </div>
            )}

            {/* 同步数据表：严格区分 原始记录 / 标准化分数 / 解释性文字 */}
            <div className="data-table-wrap" tabIndex={0} role="region" aria-label="各阶段作答记录，可横向滚动">
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">阶段</th>
                    <th scope="col">原始演示记录</th>
                    <th scope="col">标准化分数</th>
                    <th scope="col">解释性文字（教学观察视角）</th>
                  </tr>
                </thead>
                <tbody>
                  {report.stageComparison.map((row) => (
                    <tr key={row.stage}>
                      <td className="font-semibold text-accent-hover">{row.stageLabel}</td>
                      <td>{row.rawSummary}</td>
                      <td className="font-mono text-xs">
                        <MissingValue label={`${MISSING_VALUE}（null · 待实验室审定）`} />
                      </td>
                      <td>{row.interpretation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 4. 学习维度结构表（明确标注示例维度、待实验室审定） */}
          <section aria-labelledby="dimensions-heading" className="panel space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 id="dimensions-heading" className="text-lg font-semibold text-accent-hover">
                  学习任务维度结构（示例维度，待实验室审定）
                </h3>
                <p className="mt-0.5 text-xs text-secondary">
                  这里展示识别、形态关联、意义理解和情境迁移等示例维度。正式任务和计分规则尚待实验室确认。
                </p>
              </div>
              <span className="chip text-xs text-warning">示例维度 · 待实验室确认效度</span>
            </div>

            <div className="data-table-wrap" tabIndex={0} role="region" aria-label="学习任务维度，可横向滚动">
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">维度名称</th>
                    <th scope="col">口径状态</th>
                    <th scope="col">原始演示记录</th>
                    <th scope="col">标准化分数</th>
                    <th scope="col">教学观察说明</th>
                  </tr>
                </thead>
                <tbody>
                  {report.dimensions.map((dim) => (
                    <tr key={dim.dimensionId}>
                      <td className="font-semibold text-accent-hover">{dim.dimensionLabel}</td>
                      <td>
                        <span className="chip text-xs">{dim.verificationTag}</span>
                      </td>
                      <td>{dim.rawRecord}</td>
                      <td className="font-mono text-xs">
                        <MissingValue label={`${MISSING_VALUE}（null）`} />
                      </td>
                      <td>{dim.educationalNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 5. 下一轮教育支持建议 */}
          <section aria-labelledby="suggestions-heading" className="panel space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 id="suggestions-heading" className="text-lg font-semibold text-accent-hover">
                  下一轮教育活动支持建议（模拟演示）
                </h3>
                <p className="mt-0.5 text-xs text-secondary">
                  聚焦教学支架、材料调整与过程观察，帮助教师与家长将评价结构回流到下一轮活动设计中。
                </p>
              </div>
              <StatusBadge status="simulated" />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {report.educationalSupportSuggestions.map((item) => (
                <article
                  key={item.title}
                  className="flex flex-col justify-between gap-3 rounded-control border border-rule bg-paper p-4"
                >
                  <div className="space-y-1.5">
                    <span className="chip text-xs text-accent">{item.category}</span>
                    <h4 className="text-base font-semibold text-accent-hover">{item.title}</h4>
                    <p className="text-sm leading-relaxed text-ink">{item.detail}</p>
                  </div>
                  <Link
                    href={item.targetHref}
                    className="text-link inline-flex items-center gap-1 text-xs font-semibold"
                  >
                    {item.targetLinkLabel}
                    <ArrowRight size={13} aria-hidden />
                  </Link>
                </article>
              ))}
            </div>
          </section>

          {/* 6. 一键回跳形成完整教学闭环 */}
          <section
            aria-labelledby="loop-back-heading"
            className="panel border-accent/30 bg-accent-tint/25 space-y-4"
          >
            <div className="space-y-1">
              <h3 id="loop-back-heading" className="text-lg font-semibold text-accent-hover">
                下一次活动可以怎么安排？
              </h3>
              <p className="text-sm text-secondary">
                重新对照字形、查看材料特征，或调整活动方案。
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={resourceHref(report.conceptId)} className="btn-primary">
                <BookOpen size={16} aria-hidden />
                回跳资源库（{report.conceptId} 四图对照）
              </Link>
              <Link
                href={`/application/activity-design/?concept=${encodeURIComponent(report.conceptId)}`}
                className="btn-secondary"
              >
                <Compass size={16} aria-hidden />
                回跳情境化活动设计
              </Link>
              <Link
                href={`/application/resource-analysis/?concept=${encodeURIComponent(report.conceptId)}`}
                className="btn-secondary"
              >
                <Layers size={16} aria-hidden />
                回跳资源特征分析
              </Link>
              <Link
                href={`/application/learning-demo/?concept=${encodeURIComponent(report.conceptId)}`}
                className="btn-secondary"
              >
                <Gamepad2 size={16} aria-hidden />
                返回匿名演示任务
              </Link>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
