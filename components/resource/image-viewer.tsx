"use client";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";

export type Slide = { src: string; alt: string; label: string; rotateLeft?: boolean };

export function ImageViewer({
  images,
  initial,
  onClose,
  book = false,
}: {
  images: Slide[];
  initial: number;
  onClose: () => void;
  book?: boolean;
}) {
  const [index, setIndex] = useState(initial);
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const pane = useRef<HTMLDivElement>(null);
  const image = images[index];

  useLayoutEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);
  const align = () => {
    if (!pane.current) return;
    const area = pane.current;
    area.scrollLeft = zoom ? (area.scrollWidth - area.clientWidth) * (book ? 1 : 0.5) : 0;
    area.scrollTop = 0;
  };
  useLayoutEffect(align, [zoom, index, book]);
  function turn(step: number) {
    setZoom(false);
    setIndex((i) => (i + step + images.length) % images.length);
  }
  return (
    <dialog
      className={"image-viewer" + (book ? " is-book" : "")}
      ref={dialog}
      aria-labelledby="viewer-title"
      onCancel={onClose}
      onClick={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        if (
          e.target === e.currentTarget &&
          (e.clientX < box.left ||
            e.clientX > box.right ||
            e.clientY < box.top ||
            e.clientY > box.bottom)
        )
          onClose();
      }}
      onKeyDown={(e) => {
        if (zoom || images.length < 2) return;
        if (e.key === "ArrowLeft") turn(-1);
        if (e.key === "ArrowRight") turn(1);
      }}
    >
      <div className="viewer-head">
        <strong id="viewer-title">{image.label}</strong>
        <button aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
          {zoom ? "还原" : "放大 2 倍"}
        </button>
        <button aria-label="关闭大图" onClick={onClose}>
          <X size={20} aria-hidden />
        </button>
      </div>
      <div
        className={"viewer-pane" + (zoom ? " zoomed" : "")}
        ref={pane}
        role="region"
        aria-label="图片浏览"
        tabIndex={zoom ? 0 : -1}
      >
        <img src={image.src} alt={image.alt} data-rotate-left={image.rotateLeft} onLoad={align} />
      </div>
      {images.length > 1 && (
        <div className="folio-row viewer-controls">
          <button onClick={() => turn(-1)}>
            <ChevronLeft aria-hidden size={18} />
            上一张
          </button>
          <span aria-live="polite">
            {index + 1} / {images.length}
          </span>
          <button onClick={() => turn(1)}>
            下一张
            <ChevronRight aria-hidden size={18} />
          </button>
        </div>
      )}
    </dialog>
  );
}
