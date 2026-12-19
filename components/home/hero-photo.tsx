"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";

type Ripple = { x: number; y: number; time: number };
const motionQuery = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export function HeroPhoto({
  children,
  className = "hero-photo",
}: {
  children: ReactNode;
  className?: string;
}) {
  const last = useRef<Ripple | null>(null);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  function ripple(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const previous = last.current;
    const time = event.timeStamp;
    if (previous && time - previous.time < 240) return;
    if (!window.matchMedia(motionQuery).matches) return;

    const { left, top } = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - left;
    const y = event.clientY - top;
    if (previous && Math.hypot(x - previous.x, y - previous.y) < 72) return;

    const point = { x, y, time };
    last.current = point;
    setRipples((points) => [...points.slice(-2), point]);
  }

  return (
    <div className={className} onPointerMove={ripple} onPointerLeave={() => { last.current = null; }}>
      {children}
      {ripples.map(({ x, y, time }) => (
        <span
          key={time}
          aria-hidden
          className="photo-ripple"
          style={{ left: x, top: y }}
          onAnimationEnd={() => setRipples((points) => points.filter((point) => point.time !== time))}
        />
      ))}
    </div>
  );
}
