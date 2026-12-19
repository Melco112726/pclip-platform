import Link from "next/link";
import { ChevronRight, BookOpen, Search, MessagesSquare } from "lucide-react";
import { Field, Stream } from "@/components/layout/motifs";
import { HeroPhoto } from "@/components/home/hero-photo";
import { labName } from "@/lib/routes";
import { assetPath } from "@/lib/paths";
export const metadata = { title: "团队" };

const roles = [
  ["课题负责人", "统筹课题的研究方向，协调资料整理、实验与教学活动。"],
  ["古文字方向顾问", "核对字形、释义和出处，审核不同文字与同一概念的对应关系。"],
  ["儿童发展方向顾问", "指导儿童认知研究与适合幼儿的活动设计。"],
];

const work = [
  {
    title: "字形资料整理",
    body: "整理实物图、甲骨文、东巴文和简体汉字，核对每份材料的版本。",
    href: "/resources/",
    icon: Search,
  },
  {
    title: "儿童认知实验",
    body: "研究幼儿怎样判断字形与实物的相似程度。",
    href: "/application/#analysis",
    icon: MessagesSquare,
  },
  {
    title: "教学活动设计",
    body: "把字形观察融入绘本共读、造字故事和配对游戏。",
    href: "/application/#activity",
    icon: BookOpen,
  },
];

export default function TeamPage() {
  return (
    <div className="site-container paper-page team">
      <header className="team-spread">
        <div className="team-copy">
          <span className="page-flag">研究团队</span>
          <h1 className="paper-title">{labName}</h1>
          <p className="paper-lead">
            孩子看到甲骨文里的弯线，会想到一条河吗？我们研究孩子如何通过熟悉的事物理解字形，也把这些问题带进幼儿园，和孩子一起读绘本、做游戏。
          </p>
          <a className="go" href="#join">
            加入我们
            <ChevronRight aria-hidden />
          </a>
        </div>
        <figure>
          <HeroPhoto className="team-photo">
            <img
              src={assetPath("/assets/illustrations/worktable.webp")}
              alt="研究工作台示意插画，桌上摊开了田野与溪流绘本，旁边是图卡和彩笔"
              width={1536}
              height={1024}
              fetchPriority="high"
            />
          </HeroPhoto>
        </figure>
      </header>
      <section className="team-roles" aria-labelledby="team-roles">
        <h2 id="team-roles" className="paper-heading">
          课题组与学术指导
        </h2>
        <dl>
          {roles.map(([name, desc]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{desc}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Stream />
      <section className="study-index">
        <div>
          <h2 className="paper-heading">研究与实验工作</h2>
          <p className="paper-lead">从资料整理到课堂活动，了解团队正在研究的问题。</p>
        </div>
        <div className="research-links">
          {work.map(({ title, body, href, icon: Icon }, i) => (
            <Link key={title} href={href}>
              <span className={"ink-icon tone-" + i}>
                <Icon aria-hidden />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
              <ChevronRight size={20} aria-hidden />
            </Link>
          ))}
        </div>
      </section>
      <section className="folio tape team-join" id="join" tabIndex={-1}>
        <h2 className="paper-heading">加入我们</h2>
        <p>欢迎对古文字、儿童发展与教育实践感兴趣的同学和研究者参与。</p>
        <p className="paper-note">成员名单与联系渠道将在确认后统一公布。</p>
        <div className="field-art">
          <Field />
        </div>
      </section>
    </div>
  );
}
