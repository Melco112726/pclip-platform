"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { materials } from "@/lib/data/water";
import {
  materialPhoto,
  objectiveIndex,
  indexText,
  type StudyMaterial,
} from "@/lib/data/character-study";
import { StatusBadge } from "@/components/status/status";

const topics = [
  {
    label: "主观象似性",
    title: "「水」的主观象似性指数",
    note: "指数越高，孩子们觉得这幅图或这个字越像水。",
  },
  {
    label: "客观象似性",
    title: "「水」的客观象似性指数",
    note: "目前只有实物施测图和简笔画提供了计算结果。",
  },
  {
    label: "视觉复杂度",
    title: "「水」的黑像素比例",
    note: "黑色像素占整幅图像的比例，是描述视觉复杂度的一项指标。",
  },
];

function measure(item: StudyMaterial, topic: number) {
  if (topic === 0) {
    const value = item.rating.all;
    return value == null ? null : { label: indexText(value), percent: (value - 1) * 25 };
  }
  if (topic === 1) {
    const value = objectiveIndex(item);
    return value == null ? null : { label: String(value), percent: value * 100 };
  }
  const value = item.complexity.black_pixel_ratio;
  return value == null ? null : { label: (value * 100).toFixed(2) + "%", percent: value * 100 };
}

export function Indices() {
  const [selected, setSelected] = useState(0);
  const current = topics[selected];
  return (
    <>
      <div role="group" aria-label="切换研究指标" className="folds">
        {topics.map(({ label }, i) => (
          <button key={label} aria-pressed={selected === i} onClick={() => setSelected(i)}>
            {label}
          </button>
        ))}
      </div>
      <div className="folio home-sheet">
        <div className="folio-row">
          <h2 className="paper-heading" aria-live="polite">
            {current.title}
          </h2>
          <Link className="go" href="/application/#analysis">
            查看完整分析
            <ChevronRight aria-hidden />
          </Link>
        </div>
        <div className="home-note">
          <StatusBadge status="real" />
          <p>{current.note}</p>
        </div>
        <div className="home-plot">
          {materials.map((item) => {
            const { src, label, alt } = materialPhoto(item, selected !== 0);
            const score = measure(item, selected);
            return (
              <figure key={item.code}>
                <img src={src} alt={alt} width={130} height={130} />
                <figcaption>{label}</figcaption>
                {score ? (
                  <div className="home-score">
                    <span aria-hidden="true">
                      <i style={{ width: score.percent + "%" }} />
                    </span>
                    <strong>{score.label}</strong>
                  </div>
                ) : (
                  <small>指数暂无数据</small>
                )}
              </figure>
            );
          })}
        </div>
      </div>
    </>
  );
}
