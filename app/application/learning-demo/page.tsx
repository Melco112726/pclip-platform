import type { Metadata } from "next";
import { Suspense } from "react";
import { LearningDemoClient } from "@/components/application/learning-demo-client";
import { PageShell } from "@/components/layout/page-shell";
import { applicationPages, navigation } from "@/lib/routes";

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
        description="采用放大字号、圆角卡片与温和交互反馈，面向演示体验匿名儿童学习任务流程；不采集姓名、学校、班级、照片或录音。"
        parent={navigation[3]}
        status="simulated"
      >
        <Suspense fallback={<section className="panel text-sm text-secondary">正在准备匿名演示会话…</section>}>
          <LearningDemoClient />
        </Suspense>
      </PageShell>
    </div>
  );
}
