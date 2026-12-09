"use client";

import { CheckCircle2, ChevronRight } from "lucide-react";
import Link from "next/link";
import { applicationPages } from "@/lib/routes";

interface WorkflowStepperProps {
  currentStep: 0 | 1 | 2 | 3;
  conceptId?: string;
}

const stepDescriptions = [
  "读取三类独立指标与图像覆盖",
  "按年龄与场景匹配预置方案",
  "匿名编号交互答题（无 PII）",
  "前/中/后测示意与教育支持建议",
] as const;

export function WorkflowStepper({ currentStep, conceptId }: WorkflowStepperProps) {
  const query = conceptId ? `?concept=${encodeURIComponent(conceptId)}` : "";

  return (
    <nav
      aria-label="应用闭环步骤导航"
      className="panel bg-paper/80 p-4 md:p-5"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold tracking-wide text-indigo-ink">
          端到端智能应用闭环 · 步骤 {currentStep + 1} / {applicationPages.length}
        </span>
        <Link href="/application/" className="text-link text-xs font-medium">
          返回应用体验总览
        </Link>
      </div>
      <ol className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {applicationPages.map((step, idx) => {
          const isCurrent = idx === currentStep;
          const isDone = idx < currentStep;
          return (
            <li key={step.href}>
              <Link
                href={`${step.href}${query}`}
                aria-current={isCurrent ? "step" : undefined}
                className={`flex h-full flex-col justify-between gap-1.5 rounded-control border px-3.5 py-2.5 transition-colors ${
                  isCurrent
                    ? "border-indigo-ink bg-indigo-tint text-indigo-ink"
                    : "border-rule bg-panel text-ink hover:border-accent"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold">
                    {isDone ? (
                      <CheckCircle2 size={14} className="text-accent" aria-hidden />
                    ) : (
                      <span
                        className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] ${
                          isCurrent
                            ? "bg-indigo-ink text-panel"
                            : "bg-indigo-tint text-indigo-ink"
                        }`}
                      >
                        {idx + 1}
                      </span>
                    )}
                    <span className="font-sans text-sm font-semibold">{step.label}</span>
                  </span>
                  <ChevronRight size={14} className="shrink-0 text-secondary" aria-hidden />
                </div>
                <p className="text-xs text-secondary">{stepDescriptions[idx]}</p>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
