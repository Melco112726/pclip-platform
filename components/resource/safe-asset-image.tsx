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
  compact?: boolean;
}

export function SafeAssetImage({
  image,
  resourceId,
  slotLabel,
  secondaryId,
  className = "",
  preferThumbnail = false,
  compact = false,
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
        className={`flex aspect-[4/3] w-full flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-rule bg-slate-50 px-4 py-6 text-center ${className}`}
      >
        <ImageOff size={20} className="text-secondary" aria-hidden />
        <p className="text-sm font-medium text-ink">暂无图像</p>
        {!compact && (
          <p className="text-xs text-secondary">{slotLabel} · {secondaryId ?? resourceId}</p>
        )}
        {hasError && (
          <p className="text-xs text-warning">图像资源加载失败，已切换为编号占位框</p>
        )}
      </div>
    );
  }

  return (
    <div
      className={`flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg border border-rule bg-white p-3 ${className}`}
    >
      <img
        src={resolvedSrc}
        alt={image.alt}
        width={480}
        height={360}
        loading="lazy"
        onError={() => setFailedSrc(resolvedSrc)}
        className="h-full w-full object-contain"
      />
    </div>
  );
}
