import type { ImageAsset } from "@/types/domain";

// Next Link handles route prefixes. Public files use this helper.
export function assetPath(path: ImageAsset["src"]): string {
  return (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path;
}
