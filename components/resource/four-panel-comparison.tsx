"use client";

import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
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

  const dialog = useRef<HTMLDialogElement>(null);
  const isOpen = Boolean(activeEntry);
  useLayoutEffect(() => {
    const modal = dialog.current;
    if (!isOpen || !modal) return;
    modal.showModal();
    return () => modal.close();
  }, [isOpen]);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {panels.map((panel) => {
          const isMissing = panel.entries.length === 0;
          return (
            <section
              key={panel.system}
              aria-label={`${conceptName} ${panel.label}`}
              className="comparison-card flex flex-col justify-between gap-3 rounded-lg border border-rule bg-white p-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-ink">{panel.label}</h3>
                  {isMissing && <span className="text-xs text-secondary">暂无图像</span>}
                </div>

                {isMissing ? (
                  <div className="space-y-3">
                    <SafeAssetImage
                      image={null}
                      resourceId={conceptId}
                      secondaryId={panel.missingGlyphId}
                      slotLabel={panel.label}
                    />
                    <dl className="space-y-1.5 border-t border-rule pt-3 text-xs">
                      <div className="flex justify-between gap-2">
                        <dt className="text-secondary">记录编号</dt>
                        <dd className="font-mono text-ink">
                          {panel.missingGlyphId ?? UNPROVIDED_VALUE}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-secondary">图像状态</dt>
                        <dd className="text-secondary">暂无（待补充）</dd>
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
                          <button
                            type="button"
                            onClick={() => setActiveImageId(image.imageId)}
                            aria-label={`放大查看来源与版本，${panel.label}`}
                            className="comparison-trigger group block w-full cursor-pointer text-left"
                          >
                            <SafeAssetImage
                              image={image}
                              resourceId={conceptId}
                              secondaryId={entry.glyphId}
                              slotLabel={panel.label}
                            />
                            <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-accent group-hover:underline">
                              <ZoomIn size={13} aria-hidden />
                              放大查看来源与版本
                            </span>
                          </button>

                          <figcaption className="space-y-1.5 border-t border-rule pt-2.5 text-xs">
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
                              {panel.system !== "object" && (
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
                              )}
                              <div className="flex flex-wrap justify-between gap-1">
                                <dt className="text-secondary">来源</dt>
                                <dd className="text-right text-ink">{entry.sourceTitle}</dd>
                              </div>
                              <div className="flex flex-wrap justify-between gap-1">
                                <dt className="text-secondary">许可状态</dt>
                                <dd className="text-right text-ink">{licenseLabel}</dd>
                              </div>
                              {entry.reviewStatus && (
                                <div className="pt-1">
                                  <dt className="sr-only">审核状态</dt>
                                  <dd><ReviewBadge status={entry.reviewStatus} /></dd>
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

      {/* 简洁放大查验模态窗 */}
      {activeEntry && (
        <dialog
          ref={dialog}
          role="dialog"
          aria-labelledby="lightbox-title"
          className="w-[94vw] max-w-4xl bg-transparent"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") showPrev();
            if (event.key === "ArrowRight") showNext();
          }}
          onCancel={closeModal}
          onClick={closeModal}
        >
          <div
            className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-rule bg-white p-5 shadow-lg md:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-rule pb-3">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 id="lightbox-title" className="text-lg font-semibold text-ink">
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
                className="btn-secondary px-3 py-1.5 text-xs"
              >
                <X size={14} aria-hidden />
                关闭（Esc）
              </button>
            </div>

            <div className="flex items-center justify-center rounded-lg border border-rule bg-white p-5">
              <img
                src={assetPath(activeEntry.image.src)}
                alt={activeEntry.image.alt}
                className="max-h-[56vh] w-auto max-w-full object-contain"
              />
            </div>

            <dl className="mt-4 grid gap-3 rounded-lg border border-rule bg-slate-50 p-4 text-xs sm:grid-cols-2 lg:grid-cols-3">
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
                <dt className="font-semibold text-secondary">预处理说明</dt>
                <dd className="mt-0.5 text-ink">
                  {activeEntry.image.preprocessing ?? UNPROVIDED_VALUE}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-secondary">替代文本</dt>
                <dd className="mt-0.5 text-ink">{activeEntry.image.alt}</dd>
              </div>
            </dl>

            {flatImages.length > 1 && (
              <div className="mt-4 flex items-center justify-between gap-3">
                <button type="button" onClick={showPrev} className="btn-secondary text-xs">
                  <ChevronLeft size={15} aria-hidden />
                  上一张
                </button>
                <span className="hidden text-xs text-secondary sm:block">支持键盘 ← / → 切换，Esc 关闭</span>
                <button type="button" onClick={showNext} className="btn-secondary text-xs">
                  下一张
                  <ChevronRight size={15} aria-hidden />
                </button>
              </div>
            )}
          </div>
        </dialog>
      )}
    </>
  );
}
