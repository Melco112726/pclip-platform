"use client";

import { useRef, useState } from "react";
import { dataStatusLabels, MISSING_VALUE } from "@/lib/data/vocabulary";
import { materialImage } from "@/lib/data/water";
import { Joy, Ponder } from "./buddies";

const example = [
  { stage: "前测", completed: 1, aligned: 0 },
  { stage: "过程", completed: 2, aligned: 2 },
  { stage: "后测 / 迁移", completed: 1, aligned: 1 },
];
const pictures = [
  { code: "fire", alt: "火焰" },
  { code: "drawing", alt: "落入水中的水滴" },
];

function ExampleReport() {
  return (
    <details className="example-report">
      <summary>
        <span className="text-link">查看前测、过程与后测示例</span>
        <span className="paper-note">{dataStatusLabels.simulated}</span>
      </summary>
      <p>以下为独立的固定示例，和刚才的作答无关。</p>
      <table className="data-table">
        <caption className="sr-only">预置示例的分阶段计数</caption>
        <thead>
          <tr>
            <th scope="col">阶段</th>
            <th scope="col">已完成题数</th>
            <th scope="col">示例一致项数</th>
          </tr>
        </thead>
        <tbody>
          {example.map(({ stage, completed, aligned }) => (
            <tr key={stage}>
              <th scope="row">{stage}</th>
              {[completed, aligned].map((value, i) => (
                <td key={i}>
                  <div className="example-count">
                    <i aria-hidden style={{ width: (value / 2) * 65 + "%" }} />
                    {value}
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="paper-note">标准化分数　{MISSING_VALUE}</p>
    </details>
  );
}

export function WaterAssessment() {
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const buttons = useRef<HTMLDivElement>(null);
  const correct = choice !== null && pictures[choice].code === "drawing";
  function verify() {
    if (choice === null) return;
    if (checked) {
      buttons.current
        ?.querySelector<HTMLButtonElement>("[aria-pressed=true]")
        ?.focus({ preventScroll: true });
      setChoice(null);
    }
    setChecked(!checked);
  }
  return (
    <section className="task">
      <h2 id="question">哪张图和这个字是一对？</h2>
      <img
        className="target"
        alt="一个甲骨文字形，中间是弯线，两侧有短线"
        src={materialImage("oracle.webp")}
        width={155}
        height={155}
      />
      <div className="options" role="group" ref={buttons} aria-labelledby="question">
        {pictures.map(({ code, alt }, i) => (
          <button
            key={code}
            aria-pressed={choice === i}
            className={checked && choice === i ? (correct ? "correct" : "retry") : undefined}
            onClick={() => {
              if (choice !== i) {
                setChoice(i);
                setChecked(false);
              }
            }}
          >
            <img src={materialImage(code + ".webp")} alt={alt} width={156} height={156} />
            <span className="spot" aria-hidden />
            {checked &&
              choice === i &&
              (correct ? (
                <>
                  <span className="reactor" aria-hidden />
                  <span className="buddy joy" aria-hidden>
                    <span className="party">
                      {Array.from({ length: 12 }, (_, n) => (
                        <i key={n} />
                      ))}
                    </span>
                    <Joy />
                  </span>
                </>
              ) : (
                <span className="buddy wonder" aria-hidden>
                  <Ponder />
                </span>
              ))}
          </button>
        ))}
      </div>
      <div className="reaction" role="status" aria-live="polite" aria-atomic="true">
        {checked ? (
          <p id="ans" className={correct ? "good" : undefined}>
            {correct ? "找对啦！水滴和这个字是一对。" : "再看看，换一张图试试吧！"}
          </p>
        ) : (
          <p id="hint">{choice === null ? "选一张图，再点“验证”" : "选好啦，点“验证”看一看"}</p>
        )}
      </div>
      <button id="verify" className="btn-primary" onClick={verify} disabled={choice === null}>
        {checked ? (correct ? "再玩一次" : "重新选择") : "验证"}
      </button>
      <ExampleReport />
    </section>
  );
}
