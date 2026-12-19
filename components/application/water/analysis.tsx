"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { LayoutGrid, Search, X } from "lucide-react";
import { groups, indexText, materialPhoto, type ResearchGroup } from "@/lib/data/character-study";
import { findLesson, type CharacterLesson } from "@/lib/data/character-lessons";
import { axisCounts, type AxisCount, type CountScale } from "@/lib/data/water-axes";
import { StatusBadge } from "@/components/status/status";
import { LearnerProfile } from "./learner-profile";
import { MaterialRadar, RadarComparison } from "./material-radar";
import { ReadingGuide } from "./reading-guide";

export function CharacterAnalysis({ lesson }: { lesson: CharacterLesson }) {
  const router = useRouter();
  const { materials, concept } = lesson.study;
  const [group, setGroup] = useState<ResearchGroup>("all");
  const [count, setCount] = useState<AxisCount>(8);
  const [scale, setScale] = useState<CountScale>("log");
  const [selected, setSelected] = useState("oracle");
  const [compare, setCompare] = useState(false);
  const searchInput = useRef<HTMLInputElement>(null);
  const [available, setAvailable] = useState(true);
  const searchPanel = useRef<HTMLDetailsElement>(null);
  const pictureList = useRef<HTMLDivElement>(null);
  const item = materials.find((m) => m.code === selected)!;
  const options = { lesson, group, count, scale };
  function showSingle(code: string) {
    setSelected(code);
    setCompare(false);
    requestAnimationFrame(() =>
      pictureList.current?.querySelector<HTMLButtonElement>("[aria-pressed=true]")?.focus(),
    );
  }
  const closeSearch = useCallback((restoreFocus = true) => {
    const panel = searchPanel.current!;
    panel.open = false;
    searchInput.current!.value = "";
    if (restoreFocus) panel.querySelector("summary")?.focus();
  }, []);
  useEffect(() => {
    function closeOutside(event: MouseEvent) {
      const panel = searchPanel.current;
      if (panel?.open && !event.composedPath().includes(panel)) closeSearch(false);
    }
    document.addEventListener("click", closeOutside, true);
    return () => document.removeEventListener("click", closeOutside, true);
  }, [closeSearch]);
  function restore() {
    setAvailable(true);
    closeSearch();
  }
  return (
    <div className="water-analysis">
      <div className="folio-row water-caption">
        <div className="water-heading">
          <h2>
            {available ? `「${concept}」的${compare ? "材料特征对比" : "主观象似性指数"}` : "查询字符"}
          </h2>
          {available && <StatusBadge status="real" />}
        </div>
        <div className="analysis-tools">
          <details
            className="query-panel"
            ref={searchPanel}
            onKeyDown={(e) => {
              if (e.key === "Escape" && !e.nativeEvent.isComposing) closeSearch();
            }}
          >
            <summary
              onClick={(e) => {
                e.preventDefault();
                searchPanel.current!.open = true;
                searchInput.current!.focus();
              }}
            >
              <Search size={16} aria-hidden />
              查字
            </summary>
            <form
              role="search"
              autoComplete="off"
              onSubmit={(e) => {
                e.preventDefault();
                const match = findLesson(searchInput.current!.value);
                if (!match) {
                  closeSearch();
                  setAvailable(false);
                } else if (match === lesson) {
                  restore();
                  setSelected("oracle");
                  setCompare(false);
                } else {
                  restore();
                  router.push(match.href);
                }
              }}
            >
              <input
                aria-label="查询字符"
                maxLength={8}
                ref={searchInput}
                placeholder="输入要查的字"
                enterKeyHint="search"
                required
              />
              <button className="btn-secondary" type="submit">查询</button>
              <button type="button" aria-label="收起查字" onClick={() => closeSearch()}>
                <X size={18} aria-hidden />
              </button>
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
          <p role="status">暂无数据。当前体验收录「水」和「鱼」。</p>
          <button className="btn-secondary" onClick={restore}>
            返回「{concept}」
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
              <h3>{item.label}「{concept}」</h3>
              <span className="paper-note">点击上方材料切换</span>
            </div>
            <div aria-live="polite">
              <MaterialRadar item={item} {...options} />
            </div>
            {selected === "object" && (
              <figure className="original-photo">
                <img src={item.originalPhoto.src} alt={item.originalPhoto.alt} />
                <figcaption>图像指标对应这张原施测图。</figcaption>
              </figure>
            )}
          </div>
          <LearnerProfile concept={concept} />
        </div>
        <div id="comparison-board" hidden={!compare}>
          {compare && <RadarComparison options={options} selected={selected} choose={showSingle} />}
        </div>
        <ReadingGuide {...options} setScale={setScale} />
      </div>
    </div>
  );
}
