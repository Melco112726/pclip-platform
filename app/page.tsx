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
  [
    "主题墙",
    "在丰收的田野里找甲骨文",
    "从稻田找到池塘。哪一张字卡，最像穿过田野的小河？",
    "/application/#game",
  ],
  [
    "同伴游戏",
    "谁和谁是一对？",
    "两人一组，一人选字卡，另一人找出相配的图片。",
    "/application/#assessment",
  ],
  [
    "白板绘画",
    "画在小白板上的字",
    "画一条弯弯的线，再在两旁添上几滴水珠。你想到了哪个字？",
    "/application/#activity",
  ],
];

function Classroom() {
  const illustrations = [
    <img
      key="field"
      loading="lazy"
      src={assetPath("/assets/illustrations/field.webp")}
      alt="秋日主题墙示意图，小河穿过稻田流向池塘"
      width={1536}
      height={1024}
    />,
    <div className="card-table" key="match" aria-hidden>
      {gameCards.map((card) => (
        <img key={card.label} src={card.src} loading="lazy" alt="" />
      ))}
    </div>,
    <div className="drawing-board" key="draw" aria-hidden>
      <span>
        <img src={materialImage("drawing.webp")} alt="" loading="lazy" />
        <img src={materialImage("oracle.webp")} alt="" loading="lazy" />
      </span>
    </div>,
  ];
  return (
    <section className="site-container home-class tape">
      <h2 className="paper-heading">幼儿园里的甲骨文</h2>
      <p className="paper-note">课堂情境示意</p>
      <div className="classroom-activities">
        {activities.map(([kind, title, body, href], i) => (
          <article key={kind}>
            <div className="activity-art">{illustrations[i]}</div>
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
        <img
          className="hero-scene"
          src={assetPath("/assets/illustrations/classroom.webp")}
          alt="教学情境插画，两个孩子在白板前观察弯曲的水流和水滴"
          fetchPriority="high"
          width={2079}
          height={756}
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
