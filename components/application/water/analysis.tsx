"use client";

import { useRef, useState } from "react";
import { LayoutGrid, Search } from "lucide-react";
import { groups, indexText, materials, materialPhoto, type ResearchGroup } from "@/lib/data/water";
import { axisCounts, type AxisCount, type CountScale } from "@/lib/data/water-axes";
import { StatusBadge } from "@/components/status/status";
import { LearnerProfile } from "./learner-profile";
import { MaterialRadar, RadarComparison } from "./material-radar";
import { ReadingGuide } from "./reading-guide";

export function WaterAnalysis() {
  const [group, setGroup] = useState<ResearchGroup>("all");
  const [count, setCount] = useState<AxisCount>(8);
  const [scale, setScale] = useState<CountScale>("log");
  const [selected, setSelected] = useState("oracle");
  const [compare, setCompare] = useState(false);
  const [query, setQuery] = useState("水");
  const [available, setAvailable] = useState(true);
  const searchPanel = useRef<HTMLDetailsElement>(null);
  const pictureList = useRef<HTMLDivElement>(null);
  const item = materials.find((m) => m.code === selected)!;
  const options = { group, count, scale };
  function showSingle(code: string) {
    setSelected(code);
    setCompare(false);
    requestAnimationFrame(() =>
      pictureList.current?.querySelector<HTMLButtonElement>("[aria-pressed=true]")?.focus(),
    );
  }
  function restore() {
    setAvailable(true);
    setQuery("水");
    const panel = searchPanel.current!;
    panel.open = false;
    panel.querySelector("summary")?.focus();
  }
  return (
    <div className="water-analysis">
      <div className="folio-row water-caption">
        <div className="water-heading">
          <h2>
            {!available ? "查询字符" : compare ? "「水」的材料特征对比" : "「水」的主观象似性指数"}
          </h2>
          {available && <StatusBadge status="real" />}
        </div>
        <div className="analysis-tools">
          <details className="query-panel" ref={searchPanel}>
            <summary>
              <Search size={16} aria-hidden />
              查字
            </summary>
            <form
              role="search"
              autoComplete="off"
              onSubmit={(e) => {
                e.preventDefault();
                if (query.trim() === "水") restore();
                else setAvailable(false);
              }}
            >
              <input
                aria-label="查询字符"
                maxLength={8}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="输入汉字"
                required
              />
              <button className="btn-secondary">查询</button>
            </form>
          </details>
          {available && (
            <label className="water-select">
              研究分组
              <select value={group} onChange={(e) => setGroup(e.target.value as ResearchGroup)}>
                {Object.entries(groups).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      </div>
      {!available && (
        <div className="water-empty">
          <p role="status">暂无数据。当前体验收录「水」。</p>
          <button className="btn-secondary" onClick={restore}>
            返回「水」
          </button>
        </div>
      )}
      <div hidden={!available}>
        <div
          ref={pictureList}
          hidden={compare}
          role="group"
          aria-label="选择材料"
          className="water-materials"
        >
          {materials.map((m) => {
            const { src, label, alt } = materialPhoto(m);
            return (
              <button
                key={m.code}
                aria-pressed={selected === m.code}
                onClick={() => setSelected(m.code)}
              >
                <img src={src} alt={alt} width={128} height={128} />
                <span>{label}</span>
                <b className={m.rating[group] == null ? "missing" : undefined}>
                  {indexText(m.rating[group])}
                </b>
              </button>
            );
          })}
        </div>
        <div className="folio-row radar-tools">
          <div className="dimension-controls" role="group" aria-label="选择雷达图轴数">
            {axisCounts.map((n) => (
              <button key={n} aria-pressed={count === n} onClick={() => setCount(n)}>
                {n} 轴
              </button>
            ))}
          </div>
          <button
            className="btn-secondary compare-button"
            aria-pressed={compare}
            aria-controls="comparison-board"
            onClick={() => setCompare(!compare)}
          >
            <LayoutGrid size={19} aria-hidden />
            {compare ? "返回单图" : "五图对比"}
          </button>
        </div>
        <div className="analysis-split" hidden={compare}>
          <div>
            <div className="folio-row">
              <h3>{item.label}「水」</h3>
              <span className="paper-note">点击上方材料切换</span>
            </div>
            <div aria-live="polite">
              <MaterialRadar item={item} {...options} />
            </div>
            {selected === "object" && (
              <figure className="original-photo">
                <img src={materialPhoto(item, true).src} alt="原施测图中的水花" />
                <figcaption>图像指标对应这张原施测图。</figcaption>
              </figure>
            )}
          </div>
          <LearnerProfile />
        </div>
        <div id="comparison-board" hidden={!compare}>
          {compare && <RadarComparison options={options} selected={selected} choose={showSingle} />}
        </div>
        <ReadingGuide {...options} setScale={setScale} />
      </div>
    </div>
  );
}
