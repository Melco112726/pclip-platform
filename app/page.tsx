import { PaperWorkflow } from "@/components/application/paper-workflow";
import { SpecimenGallery } from "@/components/home/hero-specimen-gallery";
import { getResourceSummary } from "@/lib/data";
import { labName } from "@/lib/routes";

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
        <div>
          <p className="paper-kicker">{labName}</p>
          <h1 className="paper-title">从一个字形，<br />走进儿童的文化学习</h1>
          <p className="paper-lead">连接古文字资源、情境化教育与学习反馈。为教师选择材料、组织活动提供支持。</p>
        </div>
        {horse && <SpecimenGallery item={horse} desktopColumns={2} />}
      </header>
      <PaperWorkflow heading="从资源到学习，连起完整过程" showLinks />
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
