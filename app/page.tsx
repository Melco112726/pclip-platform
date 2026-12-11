import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PaperWorkflow } from "@/components/application/paper-workflow";
import { SpecimenGallery } from "@/components/home/hero-specimen-gallery";
import { FeatureCards } from "@/components/layout/feature-cards";
import { getResourceSummary } from "@/lib/data";
import { assetPath } from "@/lib/paths";
import { labName, resourceHref } from "@/lib/routes";

const entries = [
  { title: "测试集", description: "并排查看同一对象的实物图、甲骨文、东巴文和简体汉字，了解每类研究指标的含义。", href: "/resources/", action: "浏览材料" },
  { title: "模型", description: "了解平台怎样整理字形资料、解释研究指标，并将材料用于教学活动。", href: "/model/", action: "了解模型" },
  { title: "应用体验", description: "以「水」为例看字形、读造字故事，再试一试幼儿看图选字的任务。", href: "/application/", action: "体验活动" },
];

const scenes = [
  ["学校教育", "阅读、识字、主题活动与游戏化学习"],
  ["家庭教育", "亲子共读、生活观察与文化探索"],
  ["社会教育", "博物馆、文化馆与研学互动体验"],
];

export default function HomePage() {
  const horse = getResourceSummary("DEMO_A");

  return (
    <div className="site-container paper-page">
      <header className="paper-hero">
        <div className="hero-intro">
          <p className="hero-byline">{labName}</p>
          <h1 className="paper-title">从一个字形，<br />走进儿童的文化学习</h1>
          <p className="paper-lead">看看不同的字形怎样描绘同一个事物，为孩子挑选适合观察、讲故事和游戏的材料。</p>
          <div className="hero-entries">
            <Link className="hero-story" href="/application/">
              <img src={assetPath("/assets/water/story-entry.webp")} width={480} height={416} alt="" />
              <span className="hero-story-copy">
                <span className="hero-story-quote">仓颉来到哗哗流水的小河……</span>
                <span className="hero-story-title">体验「水」的教学活动 <ArrowRight size={18} aria-hidden /></span>
              </span>
            </Link>
            <Link className="hero-dataset text-link" href="/resources/">浏览测试集</Link>
          </div>
        </div>
        {horse && <Link className="hero-specimen" href={resourceHref(horse.concept.conceptId)} aria-label="查看「马」的四图对照与资源详情">
          <SpecimenGallery item={horse} desktopColumns={2} />
        </Link>}
      </header>
      <PaperWorkflow heading="从资源到学习，连起完整过程" showLinks />
      <FeatureCards heading="探索平台" entries={entries} />
      <section className="paper-section paper-split">
        <div>
          <h2 className="paper-heading">在不同情境中使用</h2>
          <p className="paper-lead">以幼儿园活动为起点，探索家庭与公共文化空间中的使用方式。</p>
        </div>
        <dl className="divide-y divide-rule">
          {scenes.map(([title, description]) => (
            <div key={title} className="grid gap-1 pb-3 pt-3 first:pt-0 md:grid-cols-[6rem_1fr]">
              <dt className="text-sm font-semibold">{title}</dt>
              <dd className="text-sm text-secondary">{description}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
