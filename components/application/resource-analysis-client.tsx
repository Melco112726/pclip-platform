"use client";

import {
  ArrowRight,
  Cpu,
  ImagePlus,
  Info,
  Layers,
  Lock,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { WorkflowStepper } from "@/components/application/workflow-stepper";
import { SafeAssetImage } from "@/components/resource/safe-asset-image";
import { ReviewBadge, StatusBadge } from "@/components/status/status";
import {
  analyzeResource,
  type ResourceAnalysisResult,
} from "@/lib/adapters/ai-adapter";
import { getAllResourceSummaries, getResource } from "@/lib/data";
import { comparisonSystems, scriptLabels } from "@/lib/data/vocabulary";
import { resourceHref } from "@/lib/routes";

const summaries = getAllResourceSummaries();

export function ResourceAnalysisClient() {
  const searchParams = useSearchParams();
  const queryConcept = searchParams.get("concept");
  const initialConcept =
    queryConcept && summaries.some((s) => s.concept.conceptId === queryConcept)
      ? queryConcept
      : summaries[0]?.concept.conceptId ?? "DEMO_A";

  const [selectedId, setSelectedId] = useState<string>(initialConcept);
  const [analysis, setAnalysis] = useState<ResourceAnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (queryConcept && summaries.some((s) => s.concept.conceptId === queryConcept)) {
      setSelectedId(queryConcept);
    }
  }, [queryConcept]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setErrorMsg(null);

    analyzeResource({ resourceId: selectedId })
      .then((res) => {
        if (!cancelled) {
          setAnalysis(res);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setErrorMsg("分析服务调用异常，已回退为静态数据结构提示，未伪装成功。");
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedId]);

  const currentResource = getResource(selectedId) ?? getResource("DEMO_A");

  return (
    <div className="grid gap-6">
      <WorkflowStepper currentStep={0} conceptId={selectedId} />

      {/* 1. 示范概念选择器 */}
      <section aria-labelledby="concept-picker-heading" className="panel space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 id="concept-picker-heading" className="text-lg font-semibold text-indigo-ink">
              第一步：选择已有示范概念进行分析
            </h2>
            <p className="mt-0.5 text-sm text-secondary">
              第一版基于已通过校验的静态数据层读取选定概念的图像资产与三类独立指标，暂不开放任意图片上传。
            </p>
          </div>
          <span className="font-mono text-xs text-secondary">接口：analyzeResource() · mode = demo</span>
        </div>

        <div className="flex flex-wrap gap-2.5" role="group" aria-label="选择示范概念">
          {summaries.map((item) => {
            const active = item.concept.conceptId === selectedId;
            return (
              <button
                key={item.concept.conceptId}
                type="button"
                onClick={() => setSelectedId(item.concept.conceptId)}
                aria-pressed={active}
                className={`rounded-control border px-4 py-2 text-left text-sm transition-colors ${
                  active
                    ? "border-indigo-ink bg-indigo-tint font-semibold text-indigo-ink"
                    : "border-rule bg-paper text-ink hover:border-accent"
                }`}
              >
                <div>{item.concept.conceptName}</div>
                <div className="mt-0.5 font-mono text-xs text-secondary">
                  {item.concept.conceptId} · 图像 {item.completeness.imageSlotsFilled}/
                  {item.completeness.imageSlotsTotal}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {errorMsg && (
        <section className="panel border-warning/40 bg-warning-tint/40 text-sm text-warning">
          {errorMsg}
        </section>
      )}

      {/* 2. 所选概念四图概览 + 三类独立指标状态 */}
      {currentResource && (
        <section aria-labelledby="resource-preview-heading" className="panel space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-rule pb-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 id="resource-preview-heading" className="text-lg font-semibold text-indigo-ink">
                  {currentResource.concept.conceptName} · 静态数据层特征读取
                </h2>
                <StatusBadge status={currentResource.concept.dataStatus} />
                <ReviewBadge status={currentResource.concept.expertReviewStatus} />
              </div>
              <p className="text-xs text-secondary">
                以下图像与指标记录直接读取自校验后静态 JSON 库（<code className="font-mono">data/</code>），与资源详情页及指标体系页保持同源一致。
              </p>
            </div>
            <Link href={resourceHref(currentResource.concept.conceptId)} className="text-link text-sm font-medium">
              查看完整四图对照详情 →
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {comparisonSystems.map((system) => {
              const image =
                system === "object"
                  ? currentResource.concept.objectImages?.[0] ?? null
                  : currentResource.glyphs.find((g) => g.scriptSystem === system)?.images?.[0] ?? null;
              return (
                <div
                  key={system}
                  className="flex flex-col gap-2 rounded-control border border-rule bg-paper p-3"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-indigo-ink">{scriptLabels[system]}</span>
                    <span className="font-mono text-secondary">
                      {image ? image.version : "空态"}
                    </span>
                  </div>
                  <SafeAssetImage
                    image={image}
                    resourceId={currentResource.concept.conceptId}
                    slotLabel={scriptLabels[system]}
                  />
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. 适配器返回的结构化特征摘要（模拟演示） */}
      {loading ? (
        <section className="panel text-sm text-secondary">正在读取概念数据与预置特征说明…</section>
      ) : (
        analysis && (
          <section aria-labelledby="analysis-summary-heading" className="panel space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-rule pb-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Sparkles size={18} className="text-indigo-ink" aria-hidden />
                  <h2 id="analysis-summary-heading" className="text-lg font-semibold text-indigo-ink">
                    资源特征结构化分析摘要
                  </h2>
                  <StatusBadge status={analysis.outputStatus} />
                </div>
                <p className="text-xs text-secondary">{analysis.notice}</p>
              </div>
              <span className="chip text-xs text-secondary">
                来源：{analysis.resultSource === "template" ? "预置规则模板" : "AI 服务"}
              </span>
            </div>

            {/* 三类独立指标状态卡片（严格分栏、不合并总分） */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-1.5 text-base font-semibold text-indigo-ink">
                  <Layers size={16} className="text-accent" aria-hidden />
                  三类原始指标独立读取状态（严禁合并总分）
                </h3>
                <Link href="/metrics/" className="text-link text-xs font-medium">
                  前往指标体系页查看图表与同步表 →
                </Link>
              </div>

              <div className="grid gap-3 md:grid-cols-3">
                {analysis.indicatorBlocks.map((block) => {
                  const metricHref =
                    block.kind === "subjective"
                      ? "/metrics/subjective-similarity/"
                      : block.kind === "objective"
                        ? "/metrics/objective-similarity/"
                        : "/metrics/visual-complexity/";
                  return (
                    <article
                      key={block.kind}
                      className="flex flex-col justify-between gap-3 rounded-control border border-rule bg-paper p-4"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-sm font-semibold text-indigo-ink">{block.title}</h4>
                          <span className="font-mono text-xs text-secondary">
                            {block.recordCount} 条记录
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed text-ink">{block.summaryText}</p>
                        <p className="text-xs text-secondary">
                          <strong>口径定义：</strong>
                          {block.methodologyNote}
                        </p>
                        {block.missingNotice && (
                          <p className="rounded-control bg-warning-tint/60 px-2.5 py-1.5 text-xs text-warning">
                            {block.missingNotice}
                          </p>
                        )}
                      </div>
                      <Link href={metricHref} className="text-link text-xs font-semibold">
                        查看该类独立指标 →
                      </Link>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* 预置结构化观察与教学提示 */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-control border border-rule bg-paper p-4 space-y-2.5">
                <h3 className="flex items-center gap-1.5 text-sm font-semibold text-indigo-ink">
                  <Info size={15} className="text-indigo-ink" aria-hidden />
                  结构化资源特征说明（模拟演示）
                </h3>
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-ink">
                  {analysis.structuredObservations.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-control border border-rule bg-paper p-4 space-y-2.5">
                <h3 className="flex items-center gap-1.5 text-sm font-semibold text-indigo-ink">
                  <Cpu size={15} className="text-accent" aria-hidden />
                  面向教育活动设计的衔接建议（模拟演示）
                </h3>
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-ink">
                  {analysis.teachingUseHints.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
              <Link href={resourceHref(analysis.resourceId)} className="btn-secondary">
                返回四图对照详情页
              </Link>
              <Link
                href={`/application/activity-design/?concept=${encodeURIComponent(analysis.resourceId)}`}
                className="btn-primary"
              >
                以此概念进入情境化活动设计
                <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </section>
        )
      )}

      {/* 4. 二期规划占位：不可点击的置灰图片上传与视觉算法服务入口 */}
      <section
        aria-labelledby="planned-vision-heading"
        className="panel border-dashed bg-neutral-tint/45 space-y-4 text-secondary"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Lock size={17} aria-hidden />
            <h2 id="planned-vision-heading" className="text-base font-semibold text-ink">
              图片上传与实时视觉算法分析（算法服务待接入）
            </h2>
          </div>
          <StatusBadge status="planned" />
        </div>

        <p className="text-sm leading-relaxed">
          为确保结果真实可靠、不以模拟数据冒充实时计算机视觉或拓扑算法计算，第一版仅支持读取已校验的静态资源库数据。二期接入经团队确认的服务端视觉算法与多模态模型 API 后，将在此处开放授权图像上传与实时特征计算。
        </p>

        <div className="flex flex-col items-center justify-center gap-3 rounded-control border border-dashed border-rule bg-paper/70 px-6 py-8 text-center opacity-75">
          <ImagePlus size={28} aria-hidden />
          <div className="space-y-1">
            <p className="text-sm font-semibold text-ink">上传实物图或古文字符号图像（二期规划）</p>
            <p className="text-xs text-secondary">
              算法服务待接入 · 当前静态原型版本禁止前端直连第三方视觉 API 或暴露密钥
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2.5 pt-1">
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-control border border-rule bg-neutral-tint px-4 py-2 text-xs font-semibold text-secondary"
            >
              <Lock size={13} aria-hidden />
              选择图像文件（功能规划中 · 待接入）
            </button>
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-control border border-rule bg-neutral-tint px-4 py-2 text-xs font-semibold text-secondary"
            >
              <Lock size={13} aria-hidden />
              调用 CV / 拓扑实时计算（算法服务待接入）
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
