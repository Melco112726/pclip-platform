"use client";

import { ChevronLeft, ChevronRight, Plus, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { SafeAssetImage } from "@/components/resource/safe-asset-image";
import { MissingValue, ReviewBadge, StatusBadge } from "@/components/status/status";
import { assetPath } from "@/lib/paths";
import {
  MISSING_VALUE,
  UNPROVIDED_VALUE,
  licenseStatusLabels,
  scriptLabels,
} from "@/lib/data/vocabulary";
import type { DataStatus, ImageAsset, ReviewStatus, ScriptSystem } from "@/types/domain";

export interface ComparisonImageEntry {
  image: ImageAsset;
  sourceTitle: string;
  glyphId?: string;
  glyphDisplayName?: string | null;
  meaning?: string | null;
  pronunciation?: string | null;
  period?: string | null;
  variantLabel?: string | null;
  versionLabel?: string | null;
  reviewStatus?: ReviewStatus | null;
}

export interface ComparisonPanelSlot {
  system: ScriptSystem;
  label: string;
  entries: ComparisonImageEntry[];
  missingGlyphId?: string;
  missingReviewStatus?: ReviewStatus | null;
}

interface FourPanelComparisonProps {
  conceptId: string;
  conceptName: string;
  conceptStatus: DataStatus;
  panels: ComparisonPanelSlot[];
}

export function FourPanelComparison({
  conceptId,
  conceptName,
  conceptStatus,
  panels,
}: FourPanelComparisonProps) {
  const flatImages = useMemo(
    () =>
      panels.flatMap((panel) =>
        panel.entries.map((entry) => ({
          ...entry,
          panelLabel: panel.label,
        })),
      ),
    [panels],
  );

  const [activeImageId, setActiveImageId] = useState<string | null>(null);

  const activeIndex = useMemo(
    () => (activeImageId ? flatImages.findIndex((item) => item.image.imageId === activeImageId) : -1),
    [activeImageId, flatImages],
  );

  const activeEntry = activeIndex >= 0 ? flatImages[activeIndex] : null;

  const closeModal = useCallback(() => setActiveImageId(null), []);

  const showPrev = useCallback(() => {
    if (flatImages.length <= 1 || activeIndex < 0) return;
    const prevIdx = (activeIndex - 1 + flatImages.length) % flatImages.length;
    setActiveImageId(flatImages[prevIdx].image.imageId);
  }, [activeIndex, flatImages]);

  const showNext = useCallback(() => {
    if (flatImages.length <= 1 || activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % flatImages.length;
    setActiveImageId(flatImages[nextIdx].image.imageId);
  }, [activeIndex, flatImages]);

  useEffect(() => {
    if (!activeEntry) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeEntry, closeModal, showNext, showPrev]);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {panels.map((panel, panelIdx) => {
          const isMissing = panel.entries.length === 0;
          const idxBadge = String(panelIdx + 1).padStart(2, "0");

          return (
            <section
              key={panel.system}
              aria-label={`${conceptName} ${panel.label}`}
              className={
                isMissing
                  ? "flex flex-col justify-between gap-3 rounded-[22px] border-[1.5px] border-dashed border-[#6e6e73]/35 bg-white/60 p-3 pb-4"
                  : "ios-specimen-card flex flex-col justify-between gap-3 p-3 pb-4"
              }
            >
              <div className="space-y-3">
                {isMissing ? (
                  <div className="space-y-3">
                    <SafeAssetImage
                      image={null}
                      resourceId={conceptId}
                      secondaryId={panel.missingGlyphId}
                      slotLabel={panel.label}
                    />
                    <div className="flex items-center justify-between gap-2 px-1">
                      <h3 className="text-[15px] font-semibold tracking-tight text-ink">
                        {panel.label}
                      </h3>
                      <span className="rounded-full bg-[#f2f2f5] px-2 py-0.5 font-mono text-[11px] font-semibold text-secondary">
                        null
                      </span>
                    </div>
                    <dl className="space-y-1.5 border-t border-rule/70 px-1 pt-2.5 text-xs">
                      <div className="flex justify-between gap-2">
                        <dt className="text-secondary">记录编号</dt>
                        <dd className="font-mono text-ink">
                          {panel.missingGlyphId ?? UNPROVIDED_VALUE}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-secondary">图像字段</dt>
                        <dd className="text-secondary">null（待补充）</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-secondary">审核状态</dt>
                        <dd>
                          {panel.missingReviewStatus ? (
                            <ReviewBadge status={panel.missingReviewStatus} />
                          ) : (
                            <MissingValue label={UNPROVIDED_VALUE} />
                          )}
                        </dd>
                      </div>
                    </dl>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {panel.entries.map((entry) => {
                      const { image } = entry;
                      const licenseLabel = image.licenseStatus
                        ? licenseStatusLabels[image.licenseStatus]
                        : UNPROVIDED_VALUE;

                      return (
                        <figure key={image.imageId} className="space-y-3">
                          <div className="group relative">
                            <button
                              type="button"
                              onClick={() => setActiveImageId(image.imageId)}
                              aria-label={`放大查看 ${panel.label}`}
                              className="block w-full cursor-pointer text-left"
                            >
                              <SafeAssetImage
                                image={image}
                                resourceId={conceptId}
                                secondaryId={entry.glyphId}
                                slotLabel={panel.label}
                              />
                              <span
                                aria-hidden
                                className="absolute right-2.5 bottom-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#1d1d1f]/70 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#1d1d1f]"
                              >
                                <Plus size={15} />
                              </span>
                            </button>
                          </div>

                          <div className="flex items-center justify-between gap-2 px-1">
                            <h3 className="text-[15px] font-semibold tracking-tight text-ink">
                              {panel.label}
                            </h3>
                            <span className="rounded-full bg-[#f2f2f5] px-2 py-0.5 font-mono text-[11px] font-semibold text-secondary">
                              {idxBadge}
                            </span>
                          </div>

                          <figcaption className="space-y-1.5 border-t border-rule/70 px-1 pt-2.5 text-xs">
                            {image.dataStatus !== conceptStatus && (
                              <div className="pb-1">
                                <StatusBadge status={image.dataStatus} />
                              </div>
                            )}
                            <dl className="space-y-1.5">
                              <div className="flex flex-wrap justify-between gap-1">
                                <dt className="text-secondary">图像编号</dt>
                                <dd className="break-all font-mono text-[11px] text-ink">
                                  {image.imageId}
                                </dd>
                              </div>
                              <div className="flex flex-wrap justify-between gap-1">
                                <dt className="text-secondary">版本 / 变体</dt>
                                <dd className="font-mono text-[11px] text-ink">
                                  {image.version} / {image.variant}
                                </dd>
                              </div>
                              {panel.system !== "object" && (
                                <>
                                  <div className="flex flex-wrap justify-between gap-1">
                                    <dt className="text-secondary">符号名称</dt>
                                    <dd className="text-ink">
                                      {entry.glyphDisplayName ?? <MissingValue />}
                                    </dd>
                                  </div>
                                  <div className="flex flex-wrap justify-between gap-1">
                                    <dt className="text-secondary">释义 / 时期</dt>
                                    <dd className="text-ink">
                                      {entry.meaning || entry.period ? (
                                        `${entry.meaning ?? MISSING_VALUE} / ${entry.period ?? UNPROVIDED_VALUE}`
                                      ) : (
                                        <MissingValue />
                                      )}
                                    </dd>
                                  </div>
                                </>
                              )}
                              <div className="flex flex-wrap justify-between gap-1">
                                <dt className="text-secondary">来源</dt>
                                <dd className="text-right text-ink">{entry.sourceTitle}</dd>
                              </div>
                              <div className="flex flex-wrap justify-between gap-1">
                                <dt className="text-secondary">版权许可</dt>
                                <dd className="text-right text-ink">{licenseLabel}</dd>
                              </div>
                              {entry.reviewStatus && (
                                <div className="pt-1">
                                  <ReviewBadge status={entry.reviewStatus} />
                                </div>
                              )}
                            </dl>
                          </figcaption>
                        </figure>
                      );
                    })}
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      {/* Apple 毛玻璃圆润放大查验模态窗（Lightbox） */}
      {activeEntry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1a1512]/75 p-4 backdrop-blur-md"
          onClick={closeModal}
        >
          <div
            className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[24px] border border-white/80 bg-[#fbfaf7]/95 p-5 shadow-2xl backdrop-blur-xl md:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-rule pb-3.5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 id="lightbox-title" className="font-song text-lg font-bold text-ink">
                    {conceptName}（{scriptLabels[activeEntry.image.scriptSystem]}）
                  </h3>
                  <StatusBadge status={activeEntry.image.dataStatus} />
                </div>
                <p className="mt-1 font-mono text-xs text-secondary">
                  {activeEntry.image.imageId}（第 {activeIndex + 1} / {flatImages.length} 张）
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="关闭放大窗口"
                className="btn-secondary px-3.5 py-1.5 text-xs"
              >
                <X size={14} aria-hidden />
                关闭（Esc）
              </button>
            </div>

            <div className="flex items-center justify-center rounded-[18px] bg-white p-5 shadow-[inset_0_0_0_1px_rgba(29,29,31,0.06)]">
              <img
                src={assetPath(activeEntry.image.src)}
                alt={activeEntry.image.alt}
                className="max-h-[56vh] w-auto max-w-full object-contain"
              />
            </div>

            <dl className="mt-4 grid gap-3 rounded-[16px] bg-white p-4 text-xs shadow-[inset_0_0_0_1px_rgba(29,29,31,0.06)] sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <dt className="font-semibold text-secondary">类型与资源编号</dt>
                <dd className="mt-0.5 font-mono text-ink">
                  {scriptLabels[activeEntry.image.scriptSystem]} / {conceptId}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-secondary">版本与变体</dt>
                <dd className="mt-0.5 font-mono text-ink">
                  {activeEntry.image.version} / {activeEntry.image.variant}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-secondary">数据来源</dt>
                <dd className="mt-0.5 text-ink">
                  {activeEntry.sourceTitle}（{activeEntry.image.sourceId}）
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-secondary">版权许可状态</dt>
                <dd className="mt-0.5 text-ink">
                  {activeEntry.image.licenseStatus
                    ? licenseStatusLabels[activeEntry.image.licenseStatus]
                    : UNPROVIDED_VALUE}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-secondary">裁切 / 预处理说明</dt>
                <dd className="mt-0.5 text-ink">
                  {activeEntry.image.preprocessing ?? UNPROVIDED_VALUE}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-secondary">替代文本（Alt）</dt>
                <dd className="mt-0.5 text-ink">{activeEntry.image.alt}</dd>
              </div>
            </dl>

            {flatImages.length > 1 && (
              <div className="mt-4 flex items-center justify-between gap-3">
                <button type="button" onClick={showPrev} className="btn-secondary text-xs">
                  <ChevronLeft size={15} aria-hidden />
                  上一张
                </button>
                <span className="text-xs text-secondary">支持键盘 ← / → 切换，Esc 关闭</span>
                <button type="button" onClick={showNext} className="btn-secondary text-xs">
                  下一张
                  <ChevronRight size={15} aria-hidden />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
