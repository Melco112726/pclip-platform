"use client";

import { useEffect, useRef, useState } from "react";
import { WaterAnalysis } from "./analysis";
import { WaterActivity } from "./activity";
import { WaterAssessment } from "./assessment";

const steps = [
  { id: "analysis", label: "字符分析", title: "字符特征分析" },
  { id: "activity", label: "活动与游戏", title: "活动设计与游戏安排" },
  { id: "assessment", label: "效果评测", title: "学习效果评测" },
];

export function WaterExperience() {
  const [active, setActive] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    function followHash() {
      const index = steps.findIndex(step => "#" + step.id === window.location.hash);
      setActive(Math.max(0, index));
    }
    function navigate() {
      followHash();
      requestAnimationFrame(() => {
        heading.current?.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    }
    followHash();
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  return (
    <div className="site-container paper-page water-page">
      <nav aria-label="应用体验步骤" className="water-steps">
        {steps.map((step,i) => <a key={step.id} href={"#" + step.id} aria-current={i===active ? "step" : undefined}>
          <span>{i+1}</span> {step.label}</a>)}
      </nav>
      <h1 className="paper-title" ref={heading} tabIndex={-1}>{steps[active].title}</h1>
      <div hidden={active!==0}><WaterAnalysis /></div>
      {active===1 && <WaterActivity />}
      <div hidden={active!==2}><WaterAssessment /></div>
      <div className="water-footer">
        {active>0 && <a className="text-link" href={"#" + steps[active-1].id}>返回{steps[active-1].label}</a>}
        {active<2 && <a className="btn-primary" href={"#" + steps[active+1].id}>进入{steps[active+1].label}</a>}
      </div>
    </div>
  );
}
