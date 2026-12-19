import water from "@/data/application/water.json";
import { createStudy } from "./character-study";

export const waterStudy = createStudy(water, "water", "原施测图中的水花");
export const { materials, image: materialImage } = waterStudy;

export const waterStory =
  '仓颉来到哗哗流水的小河，河水溅起亮晶晶的小水珠。他认真看着流水的模样，把弯弯的河水和小水珠画下来——"这就是水，它可以长这样"';
export const book = {
  src: materialImage("storybook.webp"),
  label: "水的造字故事",
  alt: "仓颉手拿树枝站在小河中，右上角标有「水」的字形",
};
export const waterBook = { ...book, src: materialImage("storybook-hd.webp") };
export const waterVideo = {
  src: materialImage("water-story-clip.mp4"),
  poster: materialImage("story-poster.webp"),
  duration: "00:23",
};
export const gameCards = [
  { src: materialImage("card-river.webp"), label: "溪水照片卡", alt: "石头间流过的溪水" },
  { src: materialImage("card-oracle.webp"), label: "甲骨文字卡", alt: "甲骨文「水」字卡" },
  { src: materialImage("card-modern.webp"), label: "现代汉字卡", alt: "现代汉字「水」字卡" },
];
