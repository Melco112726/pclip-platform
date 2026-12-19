import { ArrowUpRight, CalendarDays, ZoomIn } from "lucide-react";
import { useState } from "react";
import { StoryPlayer } from "./story-player";
import { Stream } from "@/components/layout/motifs";
import { StatusBadge } from "@/components/status/status";
import { ImageViewer, type Slide } from "@/components/resource/image-viewer";
import type { CharacterLesson } from "@/lib/data/character-lessons";

export function CharacterActivity({ active, lesson }: { active: boolean; lesson: CharacterLesson }) {
  const { study, schedule, book, video, story, game } = lesson;
  const [slide, setSlide] = useState<number | null>(null);
  return (
    <div className="water-activity">
      <div className="folio-row water-heading">
        <h2>「{study.concept}」的活动设计与游戏安排</h2>
        <StatusBadge status="simulated" />
      </div>
      <section className="water-schedule">
        <h3>
          <CalendarDays aria-hidden size={21} />
          教学安排
        </h3>
        <p>
          <b>中班</b>{schedule.grade2}
        </p>
        <p>
          <b>大班</b>{schedule.grade3}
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
      <StoryPlayer active={active} fullBook={book} videoClip={video} />
      <section className="story-text">
        <h3>{book.label}</h3>
        <div>
          {story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>
      <Stream />
      <section className="water-game" id="game" tabIndex={-1}>
        <div className="game-copy">
          <p className="page-flag">自主游戏任务</p>
          <h3>{game.title}</h3>
          <p>{game.prompt}</p>
        </div>
        <div className="game-pictures" role="group" aria-label="自主游戏字卡">
          {game.cards.map((card: Slide, i) => (
            <button
              key={card.label}
              onClick={() => setSlide(i)}
              aria-label={"放大查看" + card.label}
              aria-haspopup="dialog"
            >
              <img
                alt={card.alt}
                src={card.src}
                data-rotate-left={card.rotateLeft}
                width={300}
                height={300}
              />
              <span>
                {card.label}
                <ZoomIn aria-hidden size={16} />
              </span>
            </button>
          ))}
        </div>
        {active && slide !== null && (
          <ImageViewer images={game.cards} initial={slide} onClose={() => setSlide(null)} />
        )}
      </section>
    </div>
  );
}
