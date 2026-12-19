import fish from "@/data/application/fish.json";
import { createStudy } from "./character-study";
import { waterStudy, waterBook, waterVideo, waterStory, gameCards } from "./water";
import { studyAxes } from "./water-axes";

const fishStudy = createStudy(fish, "fish", "原施测图中向右游的金鱼");
const fishImage = fishStudy.image;
const drop = { src: waterStudy.image("drawing.webp"), alt: "落入水中的水滴" };

export const lessons = {
  water: {
    href: "/application/",
    study: waterStudy,
    axes: studyAxes(waterStudy),
    glossary: "第 5 页「自然 / 水火」",
    schedule: { grade2: "10 月第 3、4 周", grade3: "10 月第 2、3 周，11 月第 1 周" },
    book: waterBook,
    video: waterVideo,
    story: [waterStory],
    game: {
      title: "给小河找字卡",
      prompt: "找出小河照片，把最像流水的字卡放在它旁边，再把今天的“水”字也摆过来吧！",
      cards: gameCards,
    },
    task: {
      targetAlt: "一个甲骨文字形，中间是弯线，两侧有短线",
      pictures: [
        { src: waterStudy.image("fire.webp"), alt: "火焰", correct: false },
        { ...drop, correct: true },
      ],
      success: "找对啦！水滴和这个字是一对。",
    },
  },
  fish: {
    href: "/application/fish/",
    study: fishStudy,
    axes: studyAxes(fishStudy),
    glossary: "第 7 页「第三课　动物」",
    schedule: { grade2: "10 月第 1 周", grade3: "11 月第 1 周" },
    book: {
      src: fishImage("storybook-hd.webp"),
      label: "鱼的造字故事",
      alt: "仓颉蹲在水边，看着游动的小鱼在沙地上画鱼。右上角并列展示图画、甲骨文和现代字。",
    },
    video: {
      src: fishImage("fish-story-clip.mp4"),
      poster: fishImage("story-poster.webp"),
      duration: "00:31",
    },
    story: [
      "走到水边，一条鱼正游着。它有尖尖的头、带着格子花纹的鱼鳞身子，下面还有分叉的尾巴。仓颉照着画下这条鱼——“这就是鱼，它可以长这样”。",
      "小朋友们，快看看现在鱼字的魔法。",
    ],
    game: {
      title: "给小鱼找字卡朋友",
      prompt: "找出小鱼图卡，看看哪张字卡也有分叉的尾巴。把它放在小鱼旁边，再找出今天的“鱼”字吧！",
      cards: [
        { src: fishImage("card-fish.webp"), label: "鱼图卡", alt: "一条头朝左、身上有斑点的小鱼" },
        {
          src: fishImage("card-oracle.webp"),
          label: "甲骨文字卡",
          alt: "甲骨文「鱼」字卡，鱼头朝左，分叉的尾巴朝右",
          rotateLeft: true,
        },
        { src: fishImage("card-kai.png"), label: "现代汉字卡", alt: "简体楷书「鱼」字卡" },
      ],
    },
    task: {
      targetAlt: "一个甲骨文字形，上面尖尖的，中间有格子，下面分叉",
      pictures: [
        { src: fishImage("drawing.webp"), alt: "一条小鱼", correct: true },
        { ...drop, correct: false },
      ],
      success: "找对啦！小鱼和这个字是一对。",
    },
  },
};

export type CharacterLesson = (typeof lessons)[keyof typeof lessons];

export function findLesson(query: string) {
  return Object.values(lessons).find(({ study }) => study.concept === query.trim());
}
