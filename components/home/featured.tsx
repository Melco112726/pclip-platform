"use client";

import { useState } from "react";
import { ChevronRight, Plus, Minus } from "lucide-react";
import Link from "next/link";
import { ResourceSymbol } from "./resource-symbols";

const features = [
  [
    "材料分析",
    "孩子眼中的「水」是什么样？",
    "对照一张溪水照片，",
    "孩子们觉得哪种图画或文字最像水？",
    "查看字形对照",
    "#indices",
  ],
  [
    "绘本故事",
    "仓颉怎样画下水流？",
    "读一读水的造字故事，",
    "找找画面里的河流和小水珠。",
    "一起读绘本",
    "/application/#activity",
  ],
  [
    "课堂游戏",
    "给溪水照片找一张字卡",
    "摆出三张卡片，",
    "把最像流水的字卡放在照片旁边。",
    "看看怎么玩",
    "/application/#game",
  ],
];

export function Featured() {
  const [active, setActive] = useState<number | null>(0);
  return (
    <section className="home-featured" aria-labelledby="resources-label">
      <h2 id="resources-label">精选资源</h2>
      {features.map(([type, title, intro, question, action, href], i) => {
        const current = active === i;
        return (
          <article key={title}>
            <h3>
              <button
                aria-expanded={current}
                aria-controls={"feature-" + i}
                onClick={() => setActive(current ? null : i)}
              >
                <ResourceSymbol index={i} />
                <span>
                  <small>{type}</small>
                  {title}
                </span>
                <span className="toggle">{current ? <Minus aria-hidden /> : <Plus aria-hidden />}</span>
              </button>
            </h3>
            <div id={"feature-" + i} hidden={!current}>
              <p>
                {intro}
                <span>{question}</span>
              </p>
              <Link className="go" href={href}>
                {action}
                <ChevronRight aria-hidden />
              </Link>
            </div>
          </article>
        );
      })}
    </section>
  );
}
