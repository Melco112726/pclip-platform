import type { Metadata } from "next";
import { Suspense } from "react";
import { ActivityDesignClient } from "@/components/application/activity-design-client";
import { PageShell } from "@/components/layout/page-shell";
import { applicationPages, kindergarten } from "@/lib/routes";

const title = applicationPages[1].label;
export const metadata: Metadata = {
  title,
  description: "依据年龄段（3–7 岁）、学校/家庭/社会教育场景与学习目标生成预置情境化象形文字教育活动方案。",
};

export default function ActivityDesignPage() {
  return (
    <PageShell
      title={title}
      description="选择年龄段、教学场景、活动时长和学习目标，查看对应的活动方案。"
      parent={kindergarten}
      status="simulated"
    >
      <Suspense fallback={<section className="panel text-sm text-secondary">正在加载活动设计参数…</section>}>
        <ActivityDesignClient />
      </Suspense>
    </PageShell>
  );
}
