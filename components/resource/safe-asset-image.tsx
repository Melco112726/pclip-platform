"use client";

import { ImageOff } from "lucide-react";
import { useState } from "react";
import { assetPath } from "@/lib/paths";
import type { ImageAsset } from "@/types/domain";

interface SafeAssetImageProps {
  image: ImageAsset | null;
  resourceId: string;
  slotLabel: string;
  secondaryId?: string;
  className?: string;
  preferThumbnail?: boolean;
}

export function SafeAssetImage({
  image,
  resourceId,
  slotLabel,
  secondaryId,
  className = "",
  preferThumbnail = false,
}: SafeAssetImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const rawSrc = image ? (preferThumbnail && image.thumbnailSrc ? image.thumbnailSrc : image.src) : null;
  const resolvedSrc = rawSrc ? assetPath(rawSrc) : null;
  const hasError = Boolean(resolvedSrc && failedSrc === resolvedSrc);

  if (!image || !resolvedSrc || hasError) {
    return (
      <div
        role="img"
        aria-label={`${slotLabel}暂无图像，资源编号 ${resourceId}`}
        className={`flex aspect-[4/3] w-full flex-col items-center justify-center gap-1.5 rounded-[16px] border border-dashed border-[#6e6e73]/30 bg-[#f6f4ef] px-4 py-6 text-center ${className}`}
      >
        <ImageOff size={20} className="text-secondary" aria-hidden />
        <p className="text-sm font-semibold text-ink">暂无图像 / 待补充</p>
        <p className="text-xs text-secondary">{slotLabel}</p>
        <p className="font-mono text-[11px] text-secondary">
          {secondaryId ? `${resourceId} / ${secondaryId}` : resourceId}
        </p>
        {hasError && (
          <p className="text-xs text-warning">图像资源加载失败，已切换为编号占位框</p>
        )}
      </div>
    );
  }

  return (
    <div
      className={`flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[16px] bg-white p-2 ring-1 ring-[#1d1d1f]/[0.05] ${className}`}
    >
      <img
        src={resolvedSrc}
        alt={image.alt}
        width={480}
        height={360}
        loading="lazy"
        onError={() => setFailedSrc(resolvedSrc)}
        className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
      />
    </div>
  );
}
