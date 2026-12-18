import water from "@/data/application/water.json";
import { assetPath } from "@/lib/paths";
import { MISSING_VALUE } from "./vocabulary";

export const materials = water.records;
export type WaterMaterial = (typeof materials)[number];
export const groups = { all: "全体", grade2: "中班", grade3: "大班" } as const;
export type ResearchGroup = keyof typeof groups;
export const teacherMean = water.teacherMean;
export const teacherCount = water.teacherCount;
export const researchSource = water.source;
export const materialImage = (file: string) => assetPath("/assets/water/" + file);

export function materialPhoto(item: WaterMaterial, original = false) {
  const reference = !original && item.displayImage;
  return {
    src: materialImage(reference || item.code + ".webp"),
    label: reference ? "实物参照图" : item.code === "object" ? "实物施测图" : item.label,
    alt: reference
      ? item.displayAlt!
      : item.code === "object"
        ? "原施测图中的水花"
        : item.label + "「水」施测用图",
  };
}

export function objectiveIndex(item: WaterMaterial): number | null {
  if (item.code === "object") return water.photoSemanticMean;
  if (item.code === "drawing") return water.drawingSemanticMean;
  return null;
}

export function indexText(value: number | null) {
  return value == null ? MISSING_VALUE : value.toFixed(2);
}

export const waterStory =
  '仓颉来到哗哗流水的小河，河水溅起亮晶晶的小水珠。他认真看着流水的模样，把弯弯的河水和小水珠画下来——"这就是水，它可以长这样"';
export const book = {
  src: materialImage("storybook.webp"),
  label: "水的造字故事",
  alt: "仓颉手拿树枝站在小河中，右上角标有「水」的字形",
};
export const gameCards = [
  { src: materialImage("card-river.webp"), label: "溪水照片卡", alt: "石头间流过的溪水" },
  { src: materialImage("card-oracle.webp"), label: "甲骨文字卡", alt: "甲骨文「水」字卡" },
  { src: materialImage("card-modern.webp"), label: "现代汉字卡", alt: "现代汉字「水」字卡" },
];
