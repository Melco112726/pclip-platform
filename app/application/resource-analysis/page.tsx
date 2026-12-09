import type { Metadata } from "next";
import { Suspense } from "react";
import { ResourceAnalysisClient } from "@/components/application/resource-analysis-client";
import { PageShell } from "@/components/layout/page-shell";
import { applicationPages, navigation } from "@/lib/routes";

const title = applicationPages[0].label;
export const metadata: Metadata = {
  title,
  description: "选择示范概念读取三类独立指标与图像覆盖情况，输出预置资源特征说明，并保留二期视觉算法待接入占位。",
};

export default function ResourceAnalysisPage() {
  return (
    <PageShell
      title={title}
      description="从静态数据层读取选定示范概念的跨符号覆盖状态与三类独立指标，呈现预置特征摘要；不冒充 AI 实时识图。"
      parent={navigation[3]}
      status="simulated"
    >
      <Suspense fallback={<section className="panel text-sm text-secondary">正在加载资源分析体验…</section>}>
        <ResourceAnalysisClient />
      </Suspense>
    </PageShell>
  );
}
