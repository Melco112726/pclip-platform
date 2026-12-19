"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import Link from "next/link";
import { ImageViewer } from "./image-viewer";
import { SafeAssetImage } from "./safe-asset-image";
import { ReviewBadge, StatusBadge } from "@/components/status/status";
import type { ResourceSummary } from "@/lib/data";
import { comparisonSystems, scriptLabels } from "@/lib/data/vocabulary";
import { materials } from "@/lib/data/water";
import { materialPhoto } from "@/lib/data/character-study";
import { assetPath } from "@/lib/paths";
import { resourceHref } from "@/lib/routes";

export function ResourceBrowser({ items }: { items: ResourceSummary[] }) {
  const [index, setIndex] = useState(0);
  const [research, setResearch] = useState(false);
  const [slide, setSlide] = useState<number | null>(null);
  const item = items[index];
  if (!item) return <p className="paper-section">暂无数据</p>;
  const { concept } = item;
  const title = research
    ? "「水」的五种材料"
    : concept.conceptId === "DEMO_A"
      ? "「马」的四图对照"
      : concept.conceptName;
  const entries = comparisonSystems.map((system) => {
    const pictures =
      system === "object"
        ? concept.objectImages
        : item.glyphs.find((g) => g.scriptSystem === system)?.images;
    return { picture: pictures?.[0] ?? null, label: scriptLabels[system] };
  });
  const water = materials.map((m) => materialPhoto(m, true));
  const slides = research
    ? water
    : entries.flatMap(({ picture, label }) =>
        picture ? [{ label, src: assetPath(picture.src), alt: picture.alt }] : [],
      );
  return (
    <section aria-labelledby="comparison-heading">
      <div className="folds" role="group" aria-label="选择材料集">
        <button aria-pressed={!research} onClick={() => setResearch(false)}>
          示范概念
        </button>
        <button aria-pressed={research} onClick={() => setResearch(true)}>
          研究材料
        </button>
      </div>
      <div className="folio collection-sheet">
        <div className="folio-row">
          <div className="collection-title" aria-live="polite" aria-atomic="true">
            <h2 id="comparison-heading" className="paper-heading">
              {title}
            </h2>
            <StatusBadge status={research ? "real" : concept.dataStatus} />
            {!research && concept.expertReviewStatus && (
              <ReviewBadge status={concept.expertReviewStatus} />
            )}
          </div>
          <Link
            className="go"
            href={research ? "/application/#analysis" : resourceHref(concept.conceptId)}
          >
            {research ? "查看完整分析" : "查看概念详情"}
            <ChevronRight aria-hidden />
          </Link>
        </div>
        <div className={"collection-plates" + (research ? " five" : "")}>
          {research
            ? water.map(({ src, label, alt }, i) => (
                <button
                  key={src}
                  aria-haspopup="dialog"
                  onClick={() => setSlide(i)}
                  aria-label={"放大查看" + label}
                >
                  <img className="collection-image" src={src} alt={alt} />
                  <span>
                    {label}
                    <ZoomIn size={16} aria-hidden />
                  </span>
                </button>
              ))
            : entries.map(({ picture, label }) =>
                picture ? (
                  <button
                    key={label}
                    aria-haspopup="dialog"
                    onClick={() => setSlide(slides.findIndex((s) => s.label === label))}
                    aria-label={"放大查看" + label}
                  >
                    <SafeAssetImage
                      image={picture}
                      slotLabel={label}
                      resourceId={concept.conceptId}
                      compact
                      className="collection-image"
                    />
                    <span>
                      {label}
                      <ZoomIn size={16} aria-hidden />
                    </span>
                  </button>
                ) : (
                  <div key={label}>
                    <SafeAssetImage
                      image={null}
                      slotLabel={label}
                      resourceId={concept.conceptId}
                      compact
                      className="collection-image"
                    />
                    <span>{label}</span>
                  </div>
                ),
              )}
        </div>
        {slide !== null && (
          <ImageViewer images={slides} initial={slide} onClose={() => setSlide(null)} />
        )}
        <div className="collection-meta">
          <div className="paper-note">
            <p>
              {research
                ? "实物图为原施测图。图像指标与施测材料一一对应。"
                : "四图按概念对应并列展示，排列顺序不表示文字的历史演变。"}
            </p>
            {!research && item.indicatorSummary.objective.recordCount === 0 && (
              <p>客观象似性指标暂无数据。</p>
            )}
          </div>
          {research ? (
            <Link href="/application/#activity" className="btn-primary">
              体验「水」的教学活动
            </Link>
          ) : (
            <div className="pager" role="group" aria-label="概念翻页">
              <button disabled={!index} onClick={() => setIndex(index - 1)}>
                <ChevronLeft size={19} aria-hidden />
                上一个
              </button>
              <span aria-live="polite" aria-atomic="true">
                {index + 1} / {items.length}
              </span>
              <button disabled={index === items.length - 1} onClick={() => setIndex(index + 1)}>
                下一个
                <ChevronRight size={19} aria-hidden />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
