import type { Metadata } from "next";
import { Suspense } from "react";
import { LearningDemoClient } from "@/components/application/learning-demo-client";
import { PageShell } from "@/components/layout/page-shell";
import { applicationPages, kindergarten } from "@/lib/routes";

const title = applicationPages[2].label;
export const metadata: Metadata = {
  title,
  description: "自动生成匿名演示编号，体验符号匹配、形态观察、跨符号辨认与情境迁移示范任务，不采集儿童可识别个人信息。",
};

export default function LearningDemoPage() {
  return (
    <div className="learning-demo">
      <PageShell
        title={title}
        description="通过四道示范题体验图片配对和字形观察。本次活动不收集儿童身份信息。"
        parent={kindergarten}
        status="simulated"
      >
        <Suspense fallback={<section className="panel text-sm text-secondary">正在准备匿名演示会话…</section>}>
          <LearningDemoClient />
        </Suspense>
      </PageShell>
    </div>
  );
}
