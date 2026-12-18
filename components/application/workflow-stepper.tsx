import Link from "next/link";
import { applicationPages } from "@/lib/routes";

interface WorkflowStepperProps {
  currentStep: 0 | 1 | 2 | 3;
  conceptId?: string;
}

const steps = ["资源特征", "活动设计", "匿名任务", "学习报告"];

export function WorkflowStepper({ currentStep, conceptId }: WorkflowStepperProps) {
  const query = conceptId ? "?concept=" + encodeURIComponent(conceptId) : "";
  return (
    <nav aria-label="示范概念体验步骤">
      <div className="folio-row mb-3">
        <span className="paper-note">
          示范概念 · 第 {currentStep + 1} 步，共 {applicationPages.length} 步
        </span>
        <Link href="/application/" className="text-link text-sm">
          体验「水」的教学活动
        </Link>
      </div>
      <div className="folds subpage-tabs metric-tabs">
        {applicationPages.map(({ href, label }, idx) => (
          <Link
            key={href}
            href={href + query}
            title={label}
            aria-current={idx === currentStep ? "step" : undefined}
          >
            <small>0{idx + 1}</small>
            {steps[idx]}
          </Link>
        ))}
      </div>
    </nav>
  );
}
