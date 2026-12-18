import { ArrowUpRight, CalendarDays, ZoomIn } from "lucide-react";
import { useState } from "react";
import { StoryPlayer } from "./story-player";
import { Stream } from "@/components/layout/motifs";
import { StatusBadge } from "@/components/status/status";
import { ImageViewer } from "@/components/resource/image-viewer";
import { gameCards, waterStory } from "@/lib/data/water";

export function WaterActivity({ active }: { active: boolean }) {
  const [slide, setSlide] = useState<number | null>(null);
  return (
    <div className="water-activity">
      <div className="folio-row water-heading">
        <h2>「水」的活动设计与游戏安排</h2>
        <StatusBadge status="simulated" />
      </div>
      <section className="water-schedule">
        <h3>
          <CalendarDays aria-hidden size={21} />
          教学安排
        </h3>
        <p>
          <b>中班</b>10 月第 3、4 周
        </p>
        <p>
          <b>大班</b>10 月第 2、3 周，11 月第 1 周
        </p>
        <a
          className="go"
          href="https://zika-ku.pages.dev/"
          rel="noopener noreferrer"
          target="_blank"
          aria-label="查看字卡库课次，新窗口打开"
        >
          字卡库课次
          <ArrowUpRight aria-hidden />
        </a>
      </section>
      <StoryPlayer active={active} />
      <section className="story-text">
        <h3>水的造字故事</h3>
        <p>{waterStory}</p>
      </section>
      <Stream />
      <section className="water-game" id="game" tabIndex={-1}>
        <div className="game-copy">
          <p className="page-flag">自主游戏任务</p>
          <h3>给小河找字卡</h3>
          <p>找出小河照片，把最像流水的字卡放在它旁边，再把今天的“水”字也摆过来吧！</p>
        </div>
        <div className="game-pictures" role="group" aria-label="自主游戏字卡">
          {gameCards.map((card, i) => (
            <button
              key={card.label}
              onClick={() => setSlide(i)}
              aria-label={"放大查看" + card.label}
              aria-haspopup="dialog"
            >
              <img alt={card.alt} src={card.src} width={300} height={300} />
              <span>
                {card.label}
                <ZoomIn aria-hidden size={16} />
              </span>
            </button>
          ))}
        </div>
        {active && slide !== null && (
          <ImageViewer images={gameCards} initial={slide} onClose={() => setSlide(null)} />
        )}
      </section>
    </div>
  );
}
