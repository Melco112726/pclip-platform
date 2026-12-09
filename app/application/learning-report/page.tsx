import type { Metadata } from "next";
import { Suspense } from "react";
import { LearningReportClient } from "@/components/application/learning-report-client";
import { PageShell } from "@/components/layout/page-shell";
import { applicationPages, navigation } from "@/lib/routes";

const title = applicationPages[3].label;
export const metadata: Metadata = {
  title,
  description: "展示匿名演示任务的前测/过程/后测示意对比结构、示例维度与教育支持建议，支持载入预置演示报告与一键回跳闭环。",
};

export default function LearningReportPage() {
  return (
    <PageShell
      title={title}
      description="基于本次匿名演示会话或一键载入的预置演示轨迹，呈现前/中/后测示意对比与教育支持建议；绝不输出任何临床诊断或个体发展定性结论。"
      parent={navigation[3]}
      status="simulated"
    >
      <Suspense fallback={<section className="panel text-sm text-secondary">正在准备学习表现报告…</section>}>
        <LearningReportClient />
      </Suspense>
    </PageShell>
  );
}
