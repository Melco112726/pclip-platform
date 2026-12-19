import type { Metadata } from "next";
import { Suspense } from "react";
import { LearningReportClient } from "@/components/application/learning-report-client";
import { PageShell } from "@/components/layout/page-shell";
import { applicationPages, kindergarten } from "@/lib/routes";

const title = applicationPages[3].label;
export const metadata: Metadata = {
  title,
  description: "展示匿名演示任务的前测/过程/后测示意对比结构、示例维度与教育支持建议，支持载入预置演示报告与一键回跳闭环。",
};

export default function LearningReportPage() {
  return (
    <PageShell
      title={title}
      description="查看本次匿名作答或载入示例报告，了解前测、过程与后测记录，以及可参考的教学建议。"
      parent={kindergarten}
      status="simulated"
    >
      <Suspense fallback={<section className="panel text-sm text-secondary">正在准备学习表现报告…</section>}>
        <LearningReportClient />
      </Suspense>
    </PageShell>
  );
}
