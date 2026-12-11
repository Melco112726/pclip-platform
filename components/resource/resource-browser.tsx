"use client";

import Link from "next/link";
import { useState } from "react";
import { SpecimenGallery } from "@/components/home/hero-specimen-gallery";
import type { ResourceSummary } from "@/lib/data";
import { reviewStatusLabels } from "@/lib/data/vocabulary";
import { resourceHref } from "@/lib/routes";

export function ResourceBrowser({ items }: { items: ResourceSummary[] }) {
  const [index, setIndex] = useState(0);
  const item = items[index];
  if (!item) return <p className="paper-section">暂无数据</p>;

  const { concept } = item;
  const title = concept.conceptId === "DEMO_A" ? "马的四图对照" : concept.conceptName;
  const review = concept.expertReviewStatus;

  return (
    <section className="paper-section" aria-labelledby="comparison-heading">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-x-4">
        <div aria-live="polite" aria-atomic="true">
          {concept.conceptId === "DEMO_A" && <p className="paper-kicker">示范概念 A</p>}
          <h2 id="comparison-heading" className="mt-1 text-xl font-semibold md:text-[23px]">{title}</h2>
          {review && <p className="paper-note mt-1">{reviewStatusLabels[review]}</p>}
        </div>
        <Link className="text-link inline-flex min-h-11 items-center text-sm" href={resourceHref(concept.conceptId)}>
          查看概念详情
        </Link>
      </div>
      <SpecimenGallery item={item} />
      <div className="mt-4 flex items-center justify-center gap-3 md:gap-6" aria-label="概念翻页">
        <button type="button" className="btn-secondary" disabled={index === 0} onClick={() => setIndex(index - 1)}>上一个</button>
        <p className="paper-note whitespace-nowrap tabular-nums" aria-live="polite">
          <span aria-hidden>{index + 1} / {items.length}</span>
          <span className="sr-only">第 {index + 1} 个，共 {items.length} 个</span>
        </p>
        <button type="button" className="btn-secondary" disabled={index + 1 >= items.length} onClick={() => setIndex(index + 1)}>下一个</button>
      </div>
      <p className="paper-note mt-3">图像按概念对应关系并列呈现，排列顺序不表示文字的历史演变。</p>
      {item.indicatorSummary.objective.recordCount === 0 && <p className="paper-note mt-1">客观象似性指标暂无数据。</p>}
    </section>
  );
}
