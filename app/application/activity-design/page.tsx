import type { Metadata } from "next";
import { Suspense } from "react";
import { ActivityDesignClient } from "@/components/application/activity-design-client";
import { PageShell } from "@/components/layout/page-shell";
import { applicationPages, navigation } from "@/lib/routes";

const title = applicationPages[1].label;
export const metadata: Metadata = {
  title,
  description: "依据年龄段（3–7 岁）、学校/家庭/社会教育场景与学习目标生成预置情境化象形文字教育活动方案。",
};

export default function ActivityDesignPage() {
  return (
    <PageShell
      title={title}
      description="按儿童年龄段、教育场景、时长与学习目标匹配预置活动模板，输出结构化活动方案；所有结果显式标注「模拟演示（预置结果）」。"
      parent={navigation[3]}
      status="simulated"
    >
      <Suspense fallback={<section className="panel text-sm text-secondary">正在加载活动设计参数…</section>}>
        <ActivityDesignClient />
      </Suspense>
    </PageShell>
  );
}
