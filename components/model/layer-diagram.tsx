"use client";

import { useState } from "react";
import { BookOpen, Workflow, Images } from "lucide-react";

const layers = [
  {
    label: "应用层",
    description: "活动、任务与学习报告",
    icon: BookOpen,
    color: "#810f30",
    edge: "#590f28",
    paper: "#f4dce1",
  },
  {
    label: "规则层",
    description: "资料校验与教学模板",
    icon: Workflow,
    color: "#8c5229",
    edge: "#b08660",
    paper: "#f2e3cd",
  },
  {
    label: "资料层",
    description: "字形、指标与来源",
    icon: Images,
    color: "#276754",
    edge: "#609585",
    paper: "#d6e9e3",
  },
];

export function LayerDiagram() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <figure
      className="model-diagram"
      data-has-active={active !== null ? "true" : undefined}
      onPointerLeave={() => setActive(null)}
    >
      <svg viewBox="0 0 306 284" fill="none" aria-hidden="true">
        <path
          d="M40 89v113m100-61v125M235 88v117"
          stroke="#bbaba8"
          strokeDasharray="3 5"
          strokeWidth="1.5"
        />
        {[...layers].reverse().map(({ label, icon: Icon, color, edge, paper }, i) => {
          const index = 2 - i;
          return (
            <g
              key={label}
              className="diagram-layer"
              data-active={active === index ? "true" : undefined}
              transform={"translate(0 " + index * 78 + ")"}
              onPointerEnter={() => setActive(index)}
            >
              <g className="diagram-slab">
                <path
                  d="M9 56v8q0 5 7 8l98 45q12 6 24 1l113-46q7-3 7-8v-9"
                  fill={edge}
                  stroke={edge}
                  strokeWidth="2"
                />
                <path
                  d="M16 50 124 6q10-4 20 0l107 44q14 6 0 12L138 110q-12 5-24-1L16 63Q2 56 16 50Z"
                  fill={paper}
                  stroke={edge}
                  strokeWidth="2"
                />
                <path
                  d="m30 56 98-40q6-2 12 0l98 40-103 44q-7 3-14 0z"
                  stroke={edge}
                  strokeWidth="1.1"
                  opacity=".72"
                />
                <g transform="translate(133 62) scale(1.14 .69) rotate(-15) translate(-29 -29)">
                  <Icon width={58} height={58} color={color} strokeWidth={1.45} />
                </g>
              </g>
              <path
                className="diagram-leader"
                d="M223 52h77"
                stroke={color}
                strokeDasharray="4 4"
                strokeWidth="1.6"
              />
              <circle className="diagram-dot" cx="223" cy="52" fill={color} r="4" />
            </g>
          );
        })}
      </svg>
      <dl>
        {layers.map(({ label, description }, index) => (
          <div
            key={label}
            data-active={active === index ? "true" : undefined}
            onPointerEnter={() => setActive(index)}
          >
            <dt>{label}</dt>
            <dd>{description}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="sr-only">资料、规则与应用的三层支持结构</figcaption>
    </figure>
  );
}
