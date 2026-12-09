"use client";

import { ArrowUpRight, ImageOff, Plus, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ReviewBadge } from "@/components/status/status";
import { assetPath } from "@/lib/paths";
import { resourceHref } from "@/lib/routes";
import type { ReviewStatus, ScriptSystem } from "@/types/domain";

export interface HomeGallerySlot {
  system: ScriptSystem;
  label: string;
  indexLabel: string;
  imageSrc: string | null;
  imageAlt: string;
  imageId: string | null;
  caption: string;
  detailNote: string;
}

export interface HomeGalleryConcept {
  conceptId: string;
  conceptName: string;
  glyphBadge: string;
  subLabel: string;
  roleNote: string;
  reviewStatus: ReviewStatus | null;
  slots: HomeGallerySlot[];
}

export function HomeSpecimenGallery({ concepts }: { concepts: HomeGalleryConcept[] }) {
  const [activeId, setActiveId] = useState(concepts[0]?.conceptId ?? "DEMO_A");
  const [inspected, setInspected] = useState<HomeGallerySlot | null>(null);

  const active = concepts.find((c) => c.conceptId === activeId) ?? concepts[0];
  if (!active) return null;

  return (
    <section
      aria-labelledby="gallery-heading"
      className="border-b border-[#1a1512]/8 bg-gradient-to-b from-[#f6f4ef] to-[#efece5] py-10 md:py-12"
    >
      <div className="site-container space-y-5">
        {/* 顶栏：概念印记 + iOS 分段控制器 */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span
              aria-hidden
              className="font-kai inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-white text-2xl text-[#9e241b] shadow-[0_2px_10px_rgba(26,21,18,0.07),inset_0_0_0_1px_rgba(26,21,18,0.06)]"
            >
              {active.glyphBadge}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 id="gallery-heading" className="text-lg font-semibold tracking-tight text-[#1d1d1f] md:text-xl">
                  {active.conceptName}
                </h2>
                {active.reviewStatus && <ReviewBadge status={active.reviewStatus} />}
              </div>
              <p className="text-xs text-[#6e6e73]">{active.subLabel}</p>
            </div>
          </div>

          <div className="ios-segment" role="tablist" aria-label="切换示范概念">
            {concepts.map((item) => (
              <button
                key={item.conceptId}
                type="button"
                role="tab"
                aria-selected={item.conceptId === active.conceptId}
                onClick={() => {
                  setActiveId(item.conceptId);
                  setInspected(null);
                }}
                className="ios-segment-btn font-mono"
              >
                {item.conceptId}
              </button>
            ))}
          </div>
        </div>

        {/* Apple 官网级四图圆润光滑画廊 */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {active.slots.map((slot) => {
            const isMissing = !slot.imageSrc;
            return (
              <article
                key={slot.system}
                onClick={() => setInspected(slot)}
                className={
                  isMissing
                    ? "flex cursor-pointer flex-col gap-3 rounded-[22px] border-[1.5px] border-dashed border-[#6e6e73]/35 bg-white/55 p-2.5 pb-3.5 transition-colors hover:bg-white/80"
                    : "ios-specimen-card group flex cursor-pointer flex-col gap-3 p-2.5 pb-3.5"
                }
              >
                <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[16px] bg-white ring-1 ring-[#1d1d1f]/[0.05]">
                  {isMissing ? (
                    <div className="flex flex-col items-center gap-1.5 px-4 text-center text-[#6e6e73]">
                      <ImageOff size={20} aria-hidden />
                      <span className="font-mono text-xs font-medium">暂无图像 (null)</span>
                      <span className="text-[11px] opacity-80">不自动补齐</span>
                    </div>
                  ) : (
                    <>
                      <img
                        src={assetPath(slot.imageSrc!)}
                        alt={slot.imageAlt}
                        width={480}
                        height={360}
                        loading="lazy"
                        className="h-full w-full object-contain p-1.5 transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <span
                        aria-hidden
                        className="absolute right-2.5 bottom-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#1d1d1f]/70 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#1d1d1f]"
                      >
                        <Plus size={15} />
                      </span>
                    </>
                  )}
                </div>

                <div className="space-y-0.5 px-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[15px] font-semibold tracking-tight text-[#1d1d1f]">
                      {slot.label}
                    </h3>
                    <span className="rounded-full bg-[#f2f2f5] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#86868b]">
                      {isMissing ? "null" : slot.indexLabel}
                    </span>
                  </div>
                  <p className="text-xs text-[#86868b]">{slot.caption}</p>
                </div>
              </article>
            );
          })}
        </div>

        {/* iOS 毛玻璃圆角详情浮层 */}
        {inspected && (
          <div
            role="status"
            className="flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-white/95 bg-white/85 px-4 py-3 text-xs text-[#1d1d1f] shadow-[0_8px_24px_rgba(29,29,31,0.08)] backdrop-blur-xl"
          >
            <div className="space-y-0.5">
              <p>
                <strong className="font-semibold">图录详情（{inspected.label}）：</strong>
                <span className="text-[#515154]">{inspected.detailNote}</span>
              </p>
              {inspected.imageId && (
                <p className="font-mono text-[11px] text-[#86868b]">图像编号：{inspected.imageId}</p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={resourceHref(active.conceptId)}
                className="inline-flex items-center gap-1 rounded-full bg-[#f2f2f5] px-3 py-1 font-semibold text-[#1d1d1f] transition-colors hover:bg-[#e5e5ea]"
              >
                查看完整详情
                <ArrowUpRight size={13} aria-hidden />
              </Link>
              <button
                type="button"
                onClick={() => setInspected(null)}
                aria-label="收起图录详情"
                className="inline-flex items-center gap-1 rounded-full bg-[#1d1d1f] px-3 py-1 font-semibold text-white transition-opacity hover:opacity-85"
              >
                <X size={12} aria-hidden />
                收起
              </button>
            </div>
          </div>
        )}

        {/* 底部口径红线提示 + 完整详情入口 */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[#6e6e73]">
          <p>{active.roleNote}</p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-semibold text-[#186458]">三类指标独立建表，不合总分</span>
            <Link
              href={resourceHref(active.conceptId)}
              className="text-link inline-flex items-center gap-1 font-semibold"
            >
              进入 {active.conceptId} 完整四图对照与指标页
              <ArrowUpRight size={14} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
