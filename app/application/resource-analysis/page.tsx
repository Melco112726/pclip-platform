import type { Metadata } from "next";
import { Suspense } from "react";
import { ResourceAnalysisClient } from "@/components/application/resource-analysis-client";
import { PageShell } from "@/components/layout/page-shell";
import { applicationPages, kindergarten } from "@/lib/routes";

const title = applicationPages[0].label;
export const metadata: Metadata = {
  title,
  description: "选择示范概念读取三类独立指标与图像覆盖情况，输出预置资源特征说明，并保留二期视觉算法待接入占位。",
};

export default function ResourceAnalysisPage() {
  return (
    <PageShell
      title={title}
      description="选择一个示范概念，对照实物与字形，查看已有材料、指标和缺失项。"
      parent={kindergarten}
      status="simulated"
    >
      <Suspense fallback={<section className="panel text-sm text-secondary">正在加载资源分析体验…</section>}>
        <ResourceAnalysisClient />
      </Suspense>
    </PageShell>
  );
}
