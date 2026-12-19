import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Featured } from "@/components/home/featured";
import { Indices } from "@/components/home/indices";
import { StoryPlayer } from "@/components/application/water/story-player";
import { Field, River } from "@/components/layout/motifs";
import { assetPath } from "@/lib/paths";
import { gameCards, materialImage } from "@/lib/data/water";
import { dataStatusLabels } from "@/lib/data/vocabulary";
import "./home.css";

const activities = [
  {
    kind: "主题墙",
    title: "在丰收的田野里找甲骨文",
    body: "从田野找到池塘，看看「土」「水」和「鱼」的字卡分别藏在哪里。",
    href: "/application/#game",
    photo: "/assets/classroom/harvest.jpg",
    alt: "丰收主题墙的池塘下方挂着土、水、鱼的字卡",
    width: 1148,
    height: 736,
  },
  {
    kind: "同伴游戏",
    title: "谁和谁是一对？",
    body: "两人一组，一人选字卡，另一人找出相配的图片。",
    href: "/application/#assessment",
    photo: "/assets/classroom/pairing.jpg",
    alt: "两只手分别指向桌上的甲骨文字卡和实物图片",
    width: 748,
    height: 528,
  },
  {
    kind: "幼儿作品",
    title: "画在小白板上的字",
    body: "画一条弯弯的线，再在两旁添上几滴水珠。你还能认出哪些字？",
    href: "/application/#activity",
    photo: "/assets/classroom/drawings.jpg",
    alt: "小白板上用黑笔画着水、田、鱼等字形",
    width: 1312,
    height: 926,
  },
] as const;

function Classroom() {
  return (
    <section className="site-container home-class tape">
      <h2 className="paper-heading">幼儿园里的甲骨文</h2>
      <div className="classroom-activities">
        {activities.map(({ kind, title, body, href, photo, alt, width, height }) => (
          <article key={kind}>
            <img
              className="activity-art"
              src={assetPath(photo)}
              alt={alt}
              width={width}
              height={height}
              loading="lazy"
            />
            <div>
              <small>{kind}</small>
              <h3>
                <Link className="go" href={href}>
                  {title}
                  <ChevronRight aria-hidden />
                </Link>
              </h3>
              <p>{body}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="field-art">
        <Field />
      </div>
      <Link className="btn-primary" href="/application/">
        走进应用体验
      </Link>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="home-page">
      <header className="home-hero">
        <svg width="0" height="0" aria-hidden="true" className="absolute">
          <defs>
            <filter id="board-detail" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="1.25" edgeMode="duplicate" result="soft" />
              <feComposite in="SourceGraphic" in2="soft" operator="arithmetic" k2="1.6" k3="-0.6" />
            </filter>
          </defs>
        </svg>
        <img
          className="hero-scene"
          src={assetPath("/assets/classroom/whiteboard.jpg") + "?w=1456"}
          alt="两个孩子背对镜头，正在白板前对照图卡观察和描画字形"
          fetchPriority="high"
          width={1456}
          height={840}
        />
        <div className="site-wide">
          <Featured />
        </div>
      </header>
      <div className="home-join" aria-hidden>
        <River />
        <div>
          <img src={gameCards[0].src} alt="" />
          <img src={materialImage("oracle.webp")} alt="" />
        </div>
      </div>
      <section className="site-container home-welcome">
        <h1 className="paper-heading">在孩子眼中，文字与实物有多像？</h1>
        <p>
          我们把文字象似性研究带进幼儿园，<span>和孩子一起读绘本、认字卡、玩配对游戏。</span>
        </p>
        <div className="home-actions">
          <Link className="btn-primary" href="/resources/">
            浏览测试集
          </Link>
          <Link className="btn-primary" href="/model/">
            了解模型
          </Link>
          <Link className="btn-primary" href="/application/">
            体验「水」的教学活动
          </Link>
        </div>
      </section>
      <section className="site-container home-indices" id="indices">
        <Indices />
        <div className="home-practice">
          <div className="folio-row">
            <h3>怎样和孩子一起探索「水」？</h3>
            <span>{dataStatusLabels.simulated}</span>
          </div>
          <div className="home-actions">
            <Link href="/application/#activity">听造字故事</Link>
            <Link href="/application/#game">玩图字配对</Link>
            <Link href="/application/#assessment">进入学习评测</Link>
          </div>
        </div>
      </section>
      <section className="site-container home-book">
        <StoryPlayer cover />
        <div className="book-copy">
          <span className="bookmark">绘本共读</span>
          <h2 className="paper-heading">水的造字故事</h2>
          <p>
            仓颉来到哗哗流水的小河，河水溅起亮晶晶的小水珠。他认真看着流水的模样，把弯弯的河水和小水珠画下来。
          </p>
          <p>请孩子对照甲骨文「水」找一找，哪一笔像河水，哪几笔像水珠？</p>
          <Link className="go" href="/application/#activity">
            查看这节课的活动设计
            <ChevronRight aria-hidden />
          </Link>
        </div>
      </section>
      <Classroom />
    </div>
  );
}
