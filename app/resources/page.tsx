import Link from "next/link";
import { ResourceBrowser } from "@/components/resource/resource-browser";
import { getAllResourceSummaries, getPlatformStats } from "@/lib/data";
import { PENDING_METHOD_SPEC } from "@/lib/data/vocabulary";
import { metricsPages } from "@/lib/routes";

export const metadata = { title: "测试集" };
const metrics = [
  { ...metricsPages[0], title: "幼儿主观象似性", description: "儿童觉得字形与实物有多像。按年龄组与原量表分别呈现。" },
  { ...metricsPages[1], title: "客观象似性", description: "从计算机视觉与拓扑特征观察图形关系，注明算法版本。" },
  { ...metricsPages[2], title: "视觉复杂度", description: "单独记录字形的视觉结构与复杂程度，保留原始单位。" },
];

export default function ResourcesPage() {
  const items = getAllResourceSummaries();
  const { metricRecordCounts } = getPlatformStats();
  const hasVerifiedValues = Object.values(metricRecordCounts).some(({ verified }) => verified > 0);

  return (
    <div className="site-container paper-page">
      <header>
        <p className="paper-kicker">资源与测评</p>
        <h1 className="paper-title">先看字形，再读指标</h1>
        <p className="paper-lead">从同一个对象出发，比较不同符号如何呈现它。三类指标各自解释，不合并为综合分数。</p>
      </header>
      <section className="paper-section">
        <h2 className="paper-heading">三个独立的观察角度</h2>
        <div className="grid gap-4 md:grid-cols-3 md:gap-7">
          {metrics.map(({ href, title, description }) => (
            <article key={href} className="paper-ruled">
              <h3 className="mb-2 text-[17px] font-semibold">{title}</h3>
              <p className="text-sm text-secondary">{description}</p>
              <Link href={href} className="text-link inline-flex min-h-11 items-center text-sm" aria-label={`查看${title}的口径与方法`}>
                查看口径与方法
              </Link>
            </article>
          ))}
        </div>
      </section>
      <ResourceBrowser items={items} />
      {!hasVerifiedValues && (
        <section className="paper-section paper-split">
          <div>
            <h2 className="paper-heading">研究数据状态</h2>
            <p className="paper-lead">本页用于展示资源与测评的组织方式。</p>
          </div>
          <div className="space-y-2 text-sm text-secondary">
            <p>已核验的研究数值：暂无数据</p>
            <p>量尺、单位、算法版本与来源：{PENDING_METHOD_SPEC}</p>
          </div>
        </section>
      )}
      <section className="paper-section">
        <h2 className="paper-heading">榜单</h2>
        <p className="text-sm text-secondary">敬请期待</p>
      </section>
    </div>
  );
}
