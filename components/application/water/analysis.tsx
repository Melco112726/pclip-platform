"use client";

import { useState, type FormEvent } from "react";
import water from "@/data/application/water.json";
import { dataStatusLabels, MISSING_VALUE } from "@/lib/data/vocabulary";
import { assetPath } from "@/lib/paths";
import { MaterialRadar, observedRanges } from "./material-radar";

const groups = { grade2: "中班", grade3: "大班", all: "全体" } as const;
type Group = keyof typeof groups;
const complexityFields = {
  black_pixel_ratio: "黑像素比例",
  perimeter_px: "周长（像素）",
  perimeter_area_ratio: "周长面积比",
  connected_components: "连通分量数",
  holes_count: "孔洞数",
} as const;
const objectiveByMaterial: Partial<Record<string, number | null>> = {
  object: water.photoSemanticMean,
  drawing: water.drawingSemanticMean,
};

function Materials() {
  const [group, setGroup] = useState<Group>("grade2");
  const scores = water.records.flatMap(record => {
    const score = record.rating[group];
    return score == null ? [] : [record.label + " " + score.toFixed(2)];
  });
  return (
    <>
      <div className="water-caption">
        <div><h2>实物、字形与指标</h2><small>{dataStatusLabels.real}</small></div>
        <label>主观象似性评分组别 <select value={group} onChange={e => setGroup(e.target.value as Group)}>
          {Object.entries(groups).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select></label>
      </div>
      <p className="water-group-scores" aria-live="polite" aria-atomic="true">
        <strong>{groups[group]}均值（满分 5 分）</strong>　{scores.join("　·　") || MISSING_VALUE}
      </p>
      <p className="water-note water-radar-note">客观象似性和黑像素比例取自材料记录，概念熟悉度取教师对「水」的评价。缺一项时，虚线连接缺项两侧的实测点。</p>
      <div className="water-symbols">
        {water.records.map(record => (
          <article key={record.code} className={record.code === "object" ? "water-reference" : undefined}>
            <figure><img src={assetPath("/assets/water/" + (record.displayImage ?? record.code + ".webp"))} alt={record.displayAlt ?? record.label + "「水」施测用图"} />
              <figcaption>{record.label}</figcaption></figure>
            {record.code === "object" && <p className="water-note text-center">实物图暂无幼儿主观评分。此处展示字库参照图，复杂度对应原施测图 shui6.png。</p>}
            <MaterialRadar material={record.label} group={groups[group]} subjective={record.rating[group]}
              objective={objectiveByMaterial[record.code] ?? null}
              blackPixelRatio={record.complexity.black_pixel_ratio} familiarity={water.teacherMean} />
            <details><summary>查看原始指标</summary>
              <dl className="water-values">
                <div><dt>{groups[group]}评分均值</dt><dd>{record.rating[group] ?? MISSING_VALUE}</dd></div>
                <div><dt>客观象似性</dt><dd>{objectiveByMaterial[record.code] ?? MISSING_VALUE}</dd></div>
                <div><dt>概念熟悉度（教师均值）</dt><dd>{water.teacherMean ?? MISSING_VALUE}</dd></div>
                {Object.entries(complexityFields).map(([key, label]) => (
                  <div key={key}><dt>{label}</dt><dd>{record.complexity[key as keyof typeof complexityFields] ?? MISSING_VALUE}</dd></div>
                ))}
              </dl>
              <small>施测图片编号　{record.original.split("/").pop()}</small>
            </details>
          </article>
        ))}
      </div>
      <details className="water-disclosure">
        <summary>雷达图刻度、数据来源及词表字形</summary>
        <p className="water-note">五张图的同名轴使用相同刻度。从中心到外圈，主观象似性为 1–5 分，黑像素比例为 0–100%。客观象似性采用实物图、简笔画两列的观测范围（{observedRanges.objective.join("–")}），概念熟悉度采用教师均值列的观测范围（{observedRanges.familiarity.join("–")}）。缺值处留空。</p>
        <p>教师评定的概念熟悉度均值为 {water.teacherMean}（{water.teacherCount} 位教师）。</p>
        <p className="water-note">{dataStatusLabels.real} · {water.source}。客观象似性按实物图和简笔画分别取值。三类指标使用独立量尺。</p>
        <figure className="water-glossary"><img src={assetPath("/assets/water/glossary.webp")} alt="词表中「水」的东巴文字形" />
          <figcaption>词表另形 · 《Glossaire-Dongba》第 5 页「自然 / 水火」。上方研究指标对应施测图 shui3.png。</figcaption></figure>
      </details>
    </>
  );
}

function LearnerProfile({ available }: { available: boolean }) {
  const [grade, setGrade] = useState("中班");
  const [age, setAge] = useState("4.5");
  const [literacy, setLiteracy] = useState("5");
  const [experience, setExperience] = useState("1");
  const [scene, setScene] = useState("学校（幼儿园）");
  const [matched, setMatched] = useState(false);
  const sampleClass = grade === "中班" && scene === "学校（幼儿园）";
  return (
    <aside className="water-profile">
      <h2>学习者与情境</h2>
      <form onChange={() => setMatched(false)} onSubmit={e => { e.preventDefault(); setMatched(true); }}>
        <div className="water-pair">
          <label>班级<select aria-label="班级" value={grade} onChange={e => setGrade(e.target.value)}>{["托班","小班","中班","大班"].map(x => <option key={x}>{x}</option>)}</select></label>
          <label>年龄（岁）<input type="number" step="0.1" min="0.1" required value={age} onChange={e => setAge(e.target.value)} /></label>
        </div>
        <label>识字量（个）<input type="number" min="0" step="1" required value={literacy} onChange={e => setLiteracy(e.target.value)} /></label>
        <label>已有经验 <b>{experience} / 5</b><input type="range" min="1" max="5" value={experience} onChange={e => setExperience(e.target.value)} /></label>
        <label>学习情境<select aria-label="学习情境" value={scene} onChange={e => setScene(e.target.value)}>{["学校（幼儿园）","家庭","社会"].map(x => <option key={x}>{x}</option>)}</select></label>
        <button className="btn-secondary" disabled={!available}>查看匹配结果</button>
      </form>
      {available && matched && <div aria-live="polite" className="water-match">
        <small>{dataStatusLabels.simulated}</small>
        <h3>{sampleClass ? "本次学习" : "可参考案例"} · 甲骨文「水」</h3>
        <p>{grade}，{age} 岁，识字量 {literacy} 个，已有经验 {experience} 档，{scene}。</p>
        <p className="water-note">{sampleClass ? "本次体验使用中班幼儿园预置案例。" : "当前提供中班幼儿园案例，可继续查看其材料和活动。"}</p>
      </div>}
    </aside>
  );
}

export function WaterAnalysis() {
  const [query, setQuery] = useState("水");
  const [searched, setSearched] = useState("水");
  const available = searched === "水";
  function search(event: FormEvent) {
    event.preventDefault();
    setSearched(query.trim());
  }
  return (
    <div className="water-columns">
      <div>
        <form onSubmit={search} className="water-search" role="search">
          <input aria-label="查询字符" value={query} onChange={e => setQuery(e.target.value)} placeholder="输入汉字" />
          <button className="btn-secondary">查询</button>
        </form>
        {available ? <Materials /> : <p role="status" className="water-empty">当前体验收录「水」。请输入「水」后查询。</p>}
      </div>
      <LearnerProfile key={searched} available={available} />
    </div>
  );
}
