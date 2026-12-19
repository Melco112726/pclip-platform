import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import test from "node:test";
import { axisCounts, axisFraction, describe, visibleAxes } from "../data/water-axes";
import { findLesson, lessons } from "../data/character-lessons";
import { groups, materialPhoto, objectiveIndex, type ResearchGroup } from "../data/character-study";
import { book, gameCards, materialImage, materials, waterStudy } from "../data/water";
import { MISSING_VALUE } from "../data/vocabulary";

test("「水」的材料与指标保持一一对应，公开来源不包含文件名和表格行号", () => {
  assert.deepEqual(
    materials.map((m) => m.code),
    ["object", "drawing", "dongba", "oracle", "modern"],
  );
  assert.doesNotMatch(waterStudy.source, /第\s*\d+\s*行|工作簿|\.xlsx?|\.docx?|[\\/]/i);
  const [waterPhoto, drawing, ...glyphs] = materials;
  assert.notEqual(materialPhoto(waterPhoto).src, materialPhoto(waterPhoto, true).src);
  assert.equal(objectiveIndex(waterPhoto), 0.87);
  assert.equal(objectiveIndex(drawing), 0.855);
  for (const m of glyphs) assert.equal(objectiveIndex(m), null);
  for (const group of Object.keys(groups) as ResearchGroup[])
    assert.equal(waterPhoto.rating[group], null);
});

for (const { study, axes: allAxes } of Object.values(lessons)) {
  test(study.concept + "的分组只影响主观评分，五至八轴的缺项保持为空", () => {
    const { materials } = study;
    for (const count of axisCounts) {
      const axes = visibleAxes(allAxes, count);
      assert.equal(axes.length, count);
      assert.equal(new Set(axes.map((a) => a.id)).size, count);
      assert.equal(
        axes.some((a) => a.id === "holes_count"),
        count >= 6,
      );
      assert.equal(
        axes.some((a) => a.id === "perimeter_px"),
        count >= 7,
      );
      assert.equal(
        axes.some((a) => a.id === "perimeter_area_ratio"),
        count >= 8,
      );
      for (const g of Object.keys(groups) as ResearchGroup[]) {
        for (const item of materials) {
          for (const a of axes) {
            const v = a.read(item, g);
            if (a.id === "subjective") assert.equal(v, item.rating[g]);
            else assert.equal(v, a.read(item, "all"));
            for (const scale of ["linear", "log"] as const) {
              const fraction = axisFraction(a, v, scale);
              if (v === null) {
                assert.equal(fraction, null);
                assert.equal(describe(a, v), MISSING_VALUE);
              } else {
                assert.ok(Number.isFinite(v));
                assert.ok(fraction !== null && fraction >= 0 && fraction <= 1);
                if (v === 0) assert.equal(fraction, 0);
                if (v === a.range[1]) assert.equal(fraction, 1);
                if (!a.count) assert.equal(fraction, axisFraction(a, v, "linear"));
              }
            }
          }
        }
      }
    }
  });
}

test("实测零落在中心", () => {
  const holes = visibleAxes(lessons.water.axes, 8).find((a) => a.id === "holes_count")!;
  assert.equal(holes.read(materials[3], "all"), 0);
  assert.equal(describe(holes, 0), "0 个");
});

test("字形、词表、绘本、视频和三张实拍字卡可用于根路径与带前缀的静态导出", () => {
  const prefix = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  assert.equal(gameCards.length, 3);
  const files = [
    ...materials.flatMap((m) => [materialPhoto(m).src, materialPhoto(m, true).src]),
    ...gameCards.map((c) => c.src),
    book.src,
    ...[
      "storybook-hd.webp",
      "story-poster.webp",
      "water-story-clip.mp4",
      "glossary.webp",
      "fire.webp",
    ].map(materialImage),
  ];
  for (const f of new Set(files)) {
    assert.ok(f.startsWith(prefix + "/assets/water/"), f);
    const info = statSync(join(process.cwd(), "public", f.slice(prefix.length)));
    assert.ok(info.isFile() && info.size > 0, f);
  }
});

test("查字区分水、鱼和未收录的字符，两个示例有独立的教学与评测材料", () => {
  const { water, fish } = lessons;
  assert.equal(findLesson(" 水 "), water);
  assert.equal(findLesson("鱼"), fish);
  assert.equal(findLesson("雨"), undefined);
  assert.equal(findLesson(""), undefined);
  assert.equal(findLesson("水鱼"), undefined);
  assert.notEqual(water.href, fish.href);
  assert.ok(fish.video);
  assert.equal(fish.video.duration, "00:31");
  assert.ok(water.video);
  for (const lesson of [fish, water]) {
    assert.equal(lesson.task.pictures.filter((p) => p.correct).length, 1);
    assert.equal(lesson.task.pictures.find((p) => p.correct)?.src, lesson.study.image("drawing.webp"));
    assert.equal(lesson.game.cards.length, 3);
    assert.match(lesson.game.cards[1].alt, new RegExp("甲骨文「" + lesson.study.concept + "」"));
  }
});

test("鱼的五种施测材料、原值与刻度独立，游戏字卡和绘本可加载", () => {
  const { study, axes, book: fishBook, video: fishVideo, game } = lessons.fish;
  const [photo, drawing, dongba, oracle, modern] = study.materials;
  assert.deepEqual(study.materials.map((m) => m.original), [
    "image/yu/yu6.jpg", "image/yu/yu2.jpg", "image/yu/yu3.jpg", "image/yu/yu4.jpg", "image/yu/yu5.png",
  ]);
  assert.deepEqual(oracle.rating, { grade2: 2.448, grade3: 2.37, all: 2.411 });
  assert.deepEqual(photo.rating, { grade2: null, grade3: null, all: null });
  assert.deepEqual(study.materials.map(objectiveIndex), [0.98, 0.995, null, null, null]);
  assert.deepEqual([drawing, dongba, modern].map((m) => m.rating.all), [4.339, 3.196, 2.893]);
  assert.equal(study.teacherCount, 10);
  assert.equal(axes.find((a) => a.id === "familiarity")!.read(oracle, "all"), 3.4);
  assert.equal(axes.find((a) => a.id === "holes_count")!.range[1], 82);
  assert.equal(axes.find((a) => a.id === "perimeter_px")!.range[1], 3306);
  assert.notEqual(materialPhoto(photo).src, materialPhoto(photo, true).src);
  const prefix = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const files = [
    ...study.materials.flatMap((m) => [materialPhoto(m).src, materialPhoto(m, true).src]),
    ...game.cards.map((card) => card.src),
    fishBook.src,
    fishVideo.src,
    fishVideo.poster,
    study.image("glossary.webp"),
  ];
  for (const src of new Set(files)) {
    assert.ok(src.startsWith(prefix + "/assets/fish/"), src);
    assert.ok(statSync(join(process.cwd(), "public", src.slice(prefix.length))).size > 0, src);
  }
});

test("只有游戏中的甲骨文鱼朝左，简体字卡使用指定的楷书原图", () => {
  const { game, study } = lessons.fish;
  assert.deepEqual(game.cards.map((card) => !!card.rotateLeft), [false, true, false]);
  assert.equal(game.cards[1].src, study.image("card-oracle.webp"));
  const oracle = study.materials.find((m) => m.code === "oracle")!;
  assert.notEqual(game.cards[1].src, materialPhoto(oracle).src);
  assert.equal(game.cards[2].src, study.image("card-kai.png"));
  const png = readFileSync(join(process.cwd(), "public/assets/fish/card-kai.png"));
  assert.equal(
    createHash("sha256").update(png).digest("hex"),
    "4d2838c56f45659365eec96e65ae942497d443ccef76b3fdd176f839e70c7a57",
  );
});
