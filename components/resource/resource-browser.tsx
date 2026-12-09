"use client";

import { ArrowRight, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { SafeAssetImage } from "@/components/resource/safe-asset-image";
import { EmptyState, ReviewBadge, StatusBadge } from "@/components/status/status";
import type { ResourceSummary } from "@/lib/data";
import {
  comparisonSystems,
  dataStatusLabels,
  indicatorLabels,
  scriptLabels,
} from "@/lib/data/vocabulary";
import { resourceHref } from "@/lib/routes";
import type { DataStatus, IndicatorKind, ScriptSystem } from "@/types/domain";

type SortMode = "id" | "name" | "completeness";
type ReviewFilter = "all" | "pending" | "reviewed" | "unprovided";

const indicatorKeys: IndicatorKind[] = ["subjective", "objective", "complexity"];
const scriptFilterOptions: ScriptSystem[] = [
  "object",
  "oracle_bone",
  "dongba",
  "simplified_hanzi",
  "other",
];
const statusFilterOptions = Object.keys(dataStatusLabels) as DataStatus[];

export function ResourceBrowser({ items }: { items: ResourceSummary[] }) {
  const [query, setQuery] = useState("");
  const [selectedScript, setSelectedScript] = useState<"all" | ScriptSystem>("all");
  const [selectedIndicator, setSelectedIndicator] = useState<"all" | IndicatorKind>("all");
  const [selectedStatus, setSelectedStatus] = useState<"all" | DataStatus>("all");
  const [selectedReview, setSelectedReview] = useState<ReviewFilter>("all");
  const [sortBy, setSortBy] = useState<SortMode>("id");

  const hasActiveFilter =
    query.trim().length > 0 ||
    selectedScript !== "all" ||
    selectedIndicator !== "all" ||
    selectedStatus !== "all" ||
    selectedReview !== "all";

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const matched = items.filter((item) => {
      if (normalizedQuery && !item.searchText.includes(normalizedQuery)) {
        return false;
      }
      if (selectedScript !== "all" && !item.scriptSystemsWithImages.includes(selectedScript)) {
        return false;
      }
      if (selectedIndicator !== "all" && item.indicatorSummary[selectedIndicator].recordCount === 0) {
        return false;
      }
      if (selectedStatus !== "all" && item.concept.dataStatus !== selectedStatus) {
        return false;
      }
      if (selectedReview === "pending" && item.concept.expertReviewStatus !== "pending") {
        return false;
      }
      if (selectedReview === "reviewed" && item.concept.expertReviewStatus !== "reviewed") {
        return false;
      }
      if (selectedReview === "unprovided" && item.concept.expertReviewStatus !== null) {
        return false;
      }
      return true;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === "name") {
        return a.concept.conceptName.localeCompare(b.concept.conceptName, "zh-CN");
      }
      if (sortBy === "completeness") {
        if (b.completeness.totalScore !== a.completeness.totalScore) {
          return b.completeness.totalScore - a.completeness.totalScore;
        }
        return a.concept.conceptId.localeCompare(b.concept.conceptId);
      }
      return a.concept.conceptId.localeCompare(b.concept.conceptId);
    });
  }, [items, query, selectedScript, selectedIndicator, selectedStatus, selectedReview, sortBy]);

  function resetAll() {
    setQuery("");
    setSelectedScript("all");
    setSelectedIndicator("all");
    setSelectedStatus("all");
    setSelectedReview("all");
    setSortBy("id");
  }

  return (
    <div className="space-y-6">
      {/* 检索与多维筛选面板 */}
      <section aria-label="资源检索与筛选" className="panel space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={17} className="text-indigo-ink" aria-hidden />
            <h2 className="text-base font-semibold text-indigo-ink">搜索、筛选与排序</h2>
          </div>
          <p className="text-xs text-secondary">
            排序仅支持资源编号、名称或资料完整度，不按“教育价值”排序。
          </p>
        </div>

        {/* 关键词搜索 + 排序 */}
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_220px]">
          <div className="relative">
            <label htmlFor="resource-search" className="sr-only">
              搜索概念名称、符号名称或资源编号
            </label>
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-secondary"
              aria-hidden
            />
            <input
              id="resource-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="输入概念名称、符号名称或资源编号（如 DEMO_A、示范概念）"
              className="w-full rounded-control border border-rule bg-paper py-2.5 pl-9 pr-9 text-sm text-ink placeholder:text-secondary focus:border-accent"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="清除搜索关键词"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-secondary hover:bg-indigo-tint hover:text-indigo-ink"
              >
                <X size={14} aria-hidden />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="resource-sort" className="shrink-0 text-sm font-medium text-secondary">
              排序
            </label>
            <select
              id="resource-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              className="w-full rounded-control border border-rule bg-paper px-3 py-2.5 text-sm text-ink"
            >
              <option value="id">资源编号（升序）</option>
              <option value="name">概念名称（A–Z）</option>
              <option value="completeness">资料完整度（高 → 低）</option>
            </select>
          </div>
        </div>

        {/* 维度筛选行 */}
        <div className="grid gap-4 border-t border-rule pt-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-1.5">
            <label htmlFor="filter-script" className="block text-xs font-semibold text-secondary">
              按文字系统（已收录图像）
            </label>
            <select
              id="filter-script"
              value={selectedScript}
              onChange={(e) => setSelectedScript(e.target.value as "all" | ScriptSystem)}
              className="w-full rounded-control border border-rule bg-paper px-3 py-2 text-sm text-ink"
            >
              <option value="all">全部文字系统</option>
              {scriptFilterOptions.map((sys) => (
                <option key={sys} value={sys}>
                  {scriptLabels[sys]}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="filter-indicator" className="block text-xs font-semibold text-secondary">
              按指标类型（具备记录）
            </label>
            <select
              id="filter-indicator"
              value={selectedIndicator}
              onChange={(e) => setSelectedIndicator(e.target.value as "all" | IndicatorKind)}
              className="w-full rounded-control border border-rule bg-paper px-3 py-2 text-sm text-ink"
            >
              <option value="all">全部指标类型</option>
              {indicatorKeys.map((kind) => (
                <option key={kind} value={kind}>
                  {indicatorLabels[kind]}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="filter-status" className="block text-xs font-semibold text-secondary">
              按数据状态
            </label>
            <select
              id="filter-status"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as "all" | DataStatus)}
              className="w-full rounded-control border border-rule bg-paper px-3 py-2 text-sm text-ink"
            >
              <option value="all">全部数据状态</option>
              {statusFilterOptions.map((st) => (
                <option key={st} value={st}>
                  {dataStatusLabels[st]}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="filter-review" className="block text-xs font-semibold text-secondary">
              按专家审核状态
            </label>
            <select
              id="filter-review"
              value={selectedReview}
              onChange={(e) => setSelectedReview(e.target.value as ReviewFilter)}
              className="w-full rounded-control border border-rule bg-paper px-3 py-2 text-sm text-ink"
            >
              <option value="all">全部审核状态</option>
              <option value="reviewed">已审核</option>
              <option value="pending">待专家审核</option>
              <option value="unprovided">审核状态未提供</option>
            </select>
          </div>
        </div>

        {/* 快捷状态栏 */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-3 text-sm">
          <p className="text-secondary">
            当前显示 <strong className="text-indigo-ink">{filteredItems.length}</strong> / 共{" "}
            <strong className="text-indigo-ink">{items.length}</strong> 条概念资源
          </p>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetAll}
              className="btn-secondary px-3 py-1.5 text-xs"
            >
              <RotateCcw size={13} aria-hidden />
              重置筛选条件
            </button>
          )}
        </div>
      </section>

      {/* 资源卡片网格 */}
      {filteredItems.length ? (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const { concept, thumbnail, scriptSystemsWithImages, indicatorSummary, completeness } = item;
            const href = resourceHref(concept.conceptId);

            return (
              <li
                key={concept.conceptId}
                className="panel flex flex-col justify-between gap-4 transition-colors hover:border-accent"
              >
                <div className="space-y-4">
                  {/* 顶部状态标签 */}
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={concept.dataStatus} />
                    {concept.expertReviewStatus && (
                      <ReviewBadge status={concept.expertReviewStatus} />
                    )}
                  </div>

                  {/* 实物图缩略图 */}
                  <Link href={href} className="block focus:outline-none">
                    <SafeAssetImage
                      image={thumbnail}
                      resourceId={concept.conceptId}
                      slotLabel="实物图"
                      preferThumbnail
                    />
                  </Link>

                  {/* 概念名称与编号 */}
                  <div className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-lg font-semibold text-indigo-ink">
                        <Link href={href} className="text-link">
                          {concept.conceptName}
                        </Link>
                      </h3>
                      <span className="shrink-0 font-mono text-xs text-secondary">
                        {concept.conceptId}
                      </span>
                    </div>
                    <p className="text-sm text-secondary">
                      {concept.description ?? "概念说明暂无数据（待专业人员提供）"}
                    </p>
                  </div>

                  {/* 已收录文字系统（四类明确列出，不依赖颜色单独表达） */}
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-secondary">
                      四类图像对照覆盖（{completeness.imageSlotsFilled}/{completeness.imageSlotsTotal}）
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {comparisonSystems.map((sys) => {
                        const available = scriptSystemsWithImages.includes(sys);
                        return (
                          <span
                            key={sys}
                            className={
                              available
                                ? "chip chip-active text-xs"
                                : "chip border-dashed bg-paper text-xs text-secondary"
                            }
                          >
                            {scriptLabels[sys]}
                            {!available && " · 缺图"}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {/* 三类独立可用指标 */}
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-secondary">可用指标类型（各自独立）</p>
                    <ul className="space-y-1 text-xs">
                      {indicatorKeys.map((kind) => {
                        const slot = indicatorSummary[kind];
                        const stateText =
                          slot.verifiedValueCount > 0
                            ? `已有实测值（${slot.verifiedValueCount} 条）`
                            : slot.recordCount > 0
                              ? "模板结构（数值 null）"
                              : "暂无记录";

                        return (
                          <li
                            key={kind}
                            className="flex items-center justify-between gap-2 rounded-control border border-rule bg-paper px-2.5 py-1.5"
                          >
                            <span className="font-medium text-indigo-ink">
                              {indicatorLabels[kind]}
                            </span>
                            <span
                              className={
                                slot.verifiedValueCount > 0
                                  ? "font-semibold text-accent"
                                  : "text-secondary"
                              }
                            >
                              {stateText}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>

                {/* 底部操作与结构完整度 */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-3 text-xs">
                  <span className="text-secondary">
                    资料完整度：{completeness.totalScore}/{completeness.maxScore} 项
                  </span>
                  <Link
                    href={href}
                    className="text-link inline-flex items-center gap-1 text-sm font-semibold"
                  >
                    查看四图与指标详情
                    <ArrowRight size={14} aria-hidden />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="space-y-3">
          <EmptyState
            title="未找到匹配的概念资源"
            reason="当前搜索关键词或筛选组合下无符合条件的记录。请放宽筛选条件或重置筛选。"
          />
          <div>
            <button type="button" onClick={resetAll} className="btn-secondary text-sm">
              <RotateCcw size={14} aria-hidden />
              重置全部筛选条件
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
