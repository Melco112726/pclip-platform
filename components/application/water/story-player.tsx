"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, CirclePlay, Maximize, Play, RotateCcw } from "lucide-react";
import { book, waterBook, waterVideo } from "@/lib/data/water";
import { ImageViewer, type Slide } from "@/components/resource/image-viewer";

type StoryProps =
  | { cover: true; active?: boolean }
  | { cover?: false; active: boolean; fullBook: Slide; videoClip: typeof waterVideo | null };

export function StoryPlayer(props: StoryProps) {
  const { cover, active = true } = props;
  const fullBook = props.cover ? waterBook : props.fullBook;
  const clip = props.cover ? waterVideo : props.videoClip;
  const video = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const pause = () => player.pause();
    const hide = () => {
      if (document.hidden) pause();
    };
    window.addEventListener("pagehide", pause);
    document.addEventListener("visibilitychange", hide);
    return () => {
      pause();
      window.removeEventListener("pagehide", pause);
      document.removeEventListener("visibilitychange", hide);
    };
  }, [clip]);
  useEffect(() => {
    if (!active) {
      video.current?.pause();
      setOpen(false);
    }
  }, [active]);
  function play() {
    const player = video.current;
    if (!player) return;
    setVisible(true);
    if (player.ended) player.currentTime = 0;
    // Keep play() inside the user gesture so mobile Safari can play with sound.
    player.play().catch((e) => {
      if (e.name === "NotSupportedError") setFailed(true);
    });
  }
  function read() {
    video.current?.pause();
    setVisible(false);
  }
  const label = ended ? "重播" : playing ? "暂停" : hasStarted ? "继续播放" : "播放";
  return (
    <div className={cover ? "story-cover" : "story-reader"}>
      {!cover && (
        <div className="reader-controls">
          {clip ? (
            <>
              <button aria-pressed={!visible} onClick={read}>
                <BookOpen aria-hidden />
                绘本共读
              </button>
              <button aria-pressed={visible} onClick={() => (playing ? video.current?.pause() : play())}>
                {ended ? <RotateCcw aria-hidden /> : <CirclePlay aria-hidden />}
                {label}视频 <small>{clip.duration}</small>
              </button>
            </>
          ) : (
            <h3 className="reader-heading"><BookOpen aria-hidden />绘本共读</h3>
          )}
          <button
            className="reader-zoom"
            aria-haspopup="dialog"
            onClick={() => {
              read();
              setOpen(true);
            }}
          >
            <Maximize aria-hidden />
            放大绘本
          </button>
        </div>
      )}
      <div className="story-stage">
        {cover ? (
          <button className="cover-art" hidden={visible} onClick={play}>
            <img src={book.src} alt={book.alt} loading="lazy" />
            <span>
              <Play size={22} aria-hidden fill="currentColor" />
              {label}故事　{waterVideo.duration}
            </span>
          </button>
        ) : (
          <button
            hidden={visible}
            className="reader-art"
            aria-label="打开绘本大图"
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
          >
            <img src={fullBook.src} alt={fullBook.alt} width={1920} height={1080} />
          </button>
        )}
        {clip && (
          <video
            hidden={!visible || failed}
            ref={video}
            controls
            playsInline
            preload="none"
            poster={clip.poster}
            aria-label={fullBook.label + "，原声视频"}
            src={clip.src}
            onPlay={() => {
              setHasStarted(true);
              setPlaying(true);
              setEnded(false);
            }}
            onPause={() => setPlaying(false)}
            onEnded={() => {
              setPlaying(false);
              setEnded(true);
            }}
            onError={() => setFailed(true)}
          />
        )}
        {clip && visible && failed && (
          <p role="status">
            此设备暂时无法播放。
            <a className="text-link" href={clip.src}>
              打开原声视频
            </a>
          </p>
        )}
        {cover && visible && (
          <button className="cover-return" onClick={read}>
            <BookOpen size={18} aria-hidden />
            返回绘本
          </button>
        )}
      </div>
      {open && active && (
        <ImageViewer images={[fullBook]} initial={0} onClose={() => setOpen(false)} book />
      )}
    </div>
  );
}
