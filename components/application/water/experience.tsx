"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { lessons } from "@/lib/data/character-lessons";
import { CharacterAnalysis } from "./analysis";
import { CharacterActivity } from "./activity";
import { CharacterAssessment } from "./assessment";

const steps = [
  { id: "analysis", label: "字符分析" },
  { id: "activity", label: "活动与游戏" },
  { id: "assessment", label: "学习评测" },
] as const;

export function CharacterExperience({ character }: { character: keyof typeof lessons }) {
  const lesson = lessons[character];
  const [route, setRoute] = useState("");
  const active =
    route === "#game"
      ? 1
      : Math.max(
          0,
          steps.findIndex((step) => "#" + step.id === route),
        );
  const [visitedActivity, setVisitedActivity] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    function navigate() {
      const hash = window.location.hash;
      if (hash === "#top" || hash === "#main-content") return;
      setRoute(hash);
      if (hash === "#game" || hash === "#activity") setVisitedActivity(true);
    }
    navigate();
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);

  // The game anchor is available only after React commits the activity panel.
  useLayoutEffect(() => {
    if (!route) return;
    const target = route === "#game" ? document.getElementById("game") : heading.current;
    const frame = requestAnimationFrame(() => {
      if (route === "#game") target?.scrollIntoView({ block: "center" });
      else window.scrollTo(0, 0);
      target?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [route]);
  return (
    <div className="site-container water-page">
      <nav aria-label="应用体验步骤" className="folds water-steps">
        {steps.map(({ id, label }, i) => (
          <a key={id} aria-current={i === active ? "step" : undefined} href={"#" + id}>
            <small>0{i + 1}</small>
            {label}
          </a>
        ))}
      </nav>
      <h1 className="sr-only" ref={heading} tabIndex={-1}>
        「{lesson.study.concept}」的应用体验 · {steps[active].label}
      </h1>
      <div className="folio water-sheet">
        <div hidden={active !== 0}>
          <CharacterAnalysis lesson={lesson} />
        </div>
        <div hidden={active !== 1}>{visitedActivity && <CharacterActivity lesson={lesson} active={active === 1} />}</div>
        <div hidden={active !== 2}>
          <CharacterAssessment lesson={lesson} />
        </div>
        <div className="water-footer">
          {active > 0 && (
            <a className="go" href={"#" + steps[active - 1].id}>
              <ChevronLeft aria-hidden />
              返回{steps[active - 1].label}
            </a>
          )}
          {active < 2 && (
            <a className="btn-primary" href={"#" + steps[active + 1].id}>
              进入{steps[active + 1].label}
              <ChevronRight size={18} aria-hidden />
            </a>
          )}
          {active === 2 && (
            <a className="go" href="#analysis">
              回到字符分析
              <ChevronRight aria-hidden />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
