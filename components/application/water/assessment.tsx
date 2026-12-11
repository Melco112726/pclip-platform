"use client";

import { useState } from "react";
import { BarChart, Bar, CartesianGrid, Legend, ResponsiveContainer, XAxis, YAxis, LabelList } from "recharts";
import { dataStatusLabels, MISSING_VALUE } from "@/lib/data/vocabulary";
import { assetPath } from "@/lib/paths";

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
    <details className="water-disclosure water-report"><summary>查看前测、过程与后测示例</summary>
      <p className="water-note">{dataStatusLabels.simulated} · 以下为一组固定演示记录，供了解报告格式。</p>
      <div className="water-chart" aria-hidden="true">
        <ResponsiveContainer width="100%" height={235}><BarChart data={example} margin={{top: 18,right: 8,left: -22,bottom: 0}}>
          <CartesianGrid vertical={false} strokeDasharray="3 4" />
          <XAxis dataKey="stage" tick={{fontSize: 12}} /><YAxis domain={[0,3]} allowDecimals={false} tick={{fontSize: 12}} />
          <Legend wrapperStyle={{ fontSize: 13 }} />
          <Bar dataKey="completed" name="已完成示范题数" fill="#303f60" maxBarSize={42} isAnimationActive={false}><LabelList dataKey="completed" position="top" /></Bar>
          <Bar dataKey="aligned" name="示例引导一致项数" fill="#237166" maxBarSize={42} isAnimationActive={false}><LabelList dataKey="aligned" position="top" /></Bar>
        </BarChart></ResponsiveContainer>
      </div>
      <table><caption className="sr-only">预置示例的分阶段计数</caption><thead><tr><th>阶段</th><th>已完成题数</th><th>示例一致项数</th></tr></thead>
        <tbody>{example.map(row => <tr key={row.stage}><th scope="row">{row.stage}</th><td>{row.completed}</td><td>{row.aligned}</td></tr>)}</tbody>
      </table>
      <small>标准化分数　{MISSING_VALUE}</small>
    </details>
  );
}

export function WaterAssessment() {
  const [choice, setChoice] = useState("");
  const [checked, setChecked] = useState("");
  const correct = checked === "drawing";
  return (
    <>
      <section className="water-question"><h2>哪张图和这个字是一对？</h2>
        <img className="water-target" src={assetPath("/assets/water/oracle.webp")} alt="一个甲骨文字形，中间是弯线，两侧有短线" />
        <fieldset><legend className="sr-only">从两张图片中选择一张</legend>
          {pictures.map(pic => <label key={pic.code} className="water-option">
            <input type="radio" name="water-answer" value={pic.code} checked={choice===pic.code}
              onChange={() => { setChoice(pic.code); setChecked(""); }} />
            <img src={assetPath("/assets/water/" + pic.code + ".webp")} alt={pic.alt} />
          </label>)}
        </fieldset>
        <button className="btn-primary" disabled={!choice} onClick={() => setChecked(choice)}>验证</button>
        <p className="water-feedback" aria-live="polite">{checked && <span key={checked} className={correct ? "water-success" : "water-retry"}>
          {correct ? "✓ 找到了！这滴水和甲骨文“水”是一对。" : "再看看，哪张图里有水滴？选好后再验证。"}
        </span>}</p>
      </section>
      <ExampleReport />
    </>
  );
}
