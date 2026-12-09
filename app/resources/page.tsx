import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { ResourceBrowser } from "@/components/resource/resource-browser";
import { EmptyState } from "@/components/status/status";
import { getAllResourceSummaries } from "@/lib/data";

export const metadata: Metadata = {
  title: "专业资源库",
  description: "按现实对象/概念检索与筛选实物图、甲骨文、东巴文、简体汉字跨符号对照资源与三类独立指标状态。",
};

export default function ResourcesPage() {
  const summaries = getAllResourceSummaries();

  return (
    <PageShell
      title="专业资源库"
      description="按现实概念浏览同一对象下的实物图、甲骨文、东巴文与简体汉字跨符号对照，支持多维筛选与进入详情查验来源、四图放大和三类独立指标。"
      status={summaries.every((s) => s.concept.dataStatus === "demo") ? "demo" : undefined}
    >
      <div className="rounded-control border border-rule bg-indigo-tint/60 px-4 py-3 text-sm text-indigo-ink">
        <strong>学术与数据口径提示：</strong>
        站内各文字系统按「同一概念/对象下的跨符号对照」组织，不自动表述为历史演变关系；缺失图像或缺失指标字段统一保留{" "}
        <code className="font-mono">null</code> 并展示规范空态。{" "}
        <Link href="/metrics/" className="text-link font-medium">
          查看三类指标总览 →
        </Link>
      </div>

      {summaries.length ? (
        <ResourceBrowser items={summaries} />
      ) : (
        <EmptyState reason="当前资源库尚无已录入的概念记录，待实验室导入数据后自动展示。" />
      )}
    </PageShell>
  );
}
