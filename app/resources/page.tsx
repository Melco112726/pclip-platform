import Link from "next/link";
import { ChevronRight, ScanLine, Shapes, Eye } from "lucide-react";
import { ResourceBrowser } from "@/components/resource/resource-browser";
import { getAllResourceSummaries } from "@/lib/data";
import { metricsPages } from "@/lib/routes";
import { Stream } from "@/components/layout/motifs";
export const metadata = { title: "测试集" };

const topics = [
  { icon: Eye, description: "孩子觉得图画或文字与实物有多像？按研究分组和量表查看幼儿的判断。" },
  { icon: ScanLine, description: "图像之间有哪些相似特征？对照计算方法、输入图像和算法版本。" },
  {
    icon: Shapes,
    description: "一幅图里有多少独立的部分？分别查看黑像素比例、连通分量数和孔洞数等指标。",
  },
];

export default function ResourcesPage() {
  return (
    <div className="site-container paper-page collection">
      <header className="collection-intro">
        <div>
          <h1 className="paper-title">测试集</h1>
          <p className="paper-lead">同一个事物，在不同的文字中是什么样的？</p>
        </div>
        <nav aria-label="测试集专题">
          <Link href="/evaluation/">领域测试</Link>
          <Link href="/cases/">应用案例</Link>
        </nav>
      </header>
      <ResourceBrowser items={getAllResourceSummaries()} />
      <Stream />
      <section className="study-index">
        <div>
          <h2 className="paper-heading">从三个角度看字形</h2>
          <p className="paper-lead">三类指标各有量尺，分别解读。</p>
          <Link className="go" href="/metrics/">
            查看指标总览 <ChevronRight aria-hidden />
          </Link>
        </div>
        <div className="research-links">
          {metricsPages.map(({ label, href }, i) => {
            const { icon: Icon, description } = topics[i];
            return (
              <Link key={href} href={href}>
                <span className={"ink-icon tone-" + i}>
                  <Icon aria-hidden />
                </span>
                <div>
                  <h3>{label}</h3>
                  <p>{description}</p>
                </div>
                <ChevronRight aria-hidden size={20} />
              </Link>
            );
          })}
        </div>
      </section>
      <aside className="collection-end">
        <strong>榜单</strong>
        <span>敬请期待</span>
      </aside>
    </div>
  );
}
