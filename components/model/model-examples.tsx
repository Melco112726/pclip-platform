"use client";
import Link from "next/link";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { book, materials, materialImage } from "@/lib/data/water";
import { materialPhoto } from "@/lib/data/character-study";
import { dataStatusLabels } from "@/lib/data/vocabulary";

const steps = [
  {
    label: "字符分析",
    title: "对照材料，读懂字形特征",
    input: "实物图、简笔画、三种文字以及对应的研究记录。",
    output: "分别呈现主观象似性、客观象似性和视觉复杂度。缺失项在图中单独标明。",
    action: "查看字符特征分析",
    href: "/application/#analysis",
    status: "real",
  },
  {
    label: "活动设计",
    title: "为共读选择教学材料",
    input: "教学班级、年龄、识字量、已有经验和学习情境。",
    output: "展示预置的中班幼儿园案例，提供绘本、原声故事与三张配对字卡。",
    action: "查看活动与游戏",
    href: "/application/#activity",
    status: "simulated",
  },
  {
    label: "学习反馈",
    title: "从一次选图观察学习过程",
    input: "甲骨文字形、两个图片选项与本次匿名选择。",
    output: "点击验证后，按预置规则给出配对提示。前测、过程和后测使用独立的示例记录。",
    action: "体验学习评测",
    href: "/application/#assessment",
    status: "simulated",
  },
] as const;
const sampleImages = materials
  .filter((m) => ["object", "drawing", "oracle"].includes(m.code))
  .map((m) => materialPhoto(m));
const choices = [
  { src: materialImage("oracle.webp"), alt: "甲骨文「水」" },
  { src: materialImage("fire.webp"), alt: "火焰" },
  { src: materialImage("drawing.webp"), alt: "水滴" },
];

export function ModelExamples() {
  const [active, setActive] = useState(0);
  const step = steps[active];
  return (
    <>
      <div className="folds" role="group" aria-label="选择工作步骤">
        {steps.map(({ label }, i) => (
          <button key={label} aria-pressed={active === i} onClick={() => setActive(i)}>
            <small>0{i + 1}</small>
            {label}
          </button>
        ))}
      </div>
      <div className="folio model-sheet" aria-live="polite">
        <div className={"model-sample stage-" + active}>
          {active === 1 ? (
            <img src={book.src} alt={book.alt} />
          ) : (
            (active === 0 ? sampleImages : choices).map(({ src, alt }) => (
              <img key={src} src={src} alt={alt} />
            ))
          )}
        </div>
        <div>
          <h3>{step.title}</h3>
          <dl>
            <div>
              <dt>输入</dt>
              <dd>{step.input}</dd>
            </div>
            <div>
              <dt>输出</dt>
              <dd>{step.output}</dd>
            </div>
          </dl>
          <div className="folio-row">
            <Link href={step.href} className="go">
              {step.action}
              <ChevronRight aria-hidden />
            </Link>
            <span className="paper-note">{dataStatusLabels[step.status]}</span>
          </div>
        </div>
      </div>
    </>
  );
}
