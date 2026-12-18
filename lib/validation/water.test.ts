import assert from "node:assert/strict";
import { statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { axisCounts, axisFraction, describe, visibleAxes } from "../data/water-axes";
import {
  book,
  gameCards,
  groups,
  materialImage,
  materialPhoto,
  materials,
  objectiveIndex,
  researchSource,
  type ResearchGroup,
} from "../data/water";
import { MISSING_VALUE } from "../data/vocabulary";

test("「水」的材料与指标保持一一对应，公开来源不包含文件名和表格行号", () => {
  assert.deepEqual(
    materials.map((m) => m.code),
    ["object", "drawing", "dongba", "oracle", "modern"],
  );
  assert.doesNotMatch(researchSource, /第\s*\d+\s*行|工作簿|\.xlsx?|\.docx?|[\\/]/i);
  const [waterPhoto, drawing, ...glyphs] = materials;
  assert.notEqual(materialPhoto(waterPhoto).src, materialPhoto(waterPhoto, true).src);
  assert.equal(objectiveIndex(waterPhoto), 0.87);
  assert.equal(objectiveIndex(drawing), 0.855);
  for (const m of glyphs) assert.equal(objectiveIndex(m), null);
  for (const group of Object.keys(groups) as ResearchGroup[])
    assert.equal(waterPhoto.rating[group], null);
});

test("研究分组只影响主观象似性。五至八轴的缺项留空，实测零落在中心", () => {
  for (const count of axisCounts) {
    const axes = visibleAxes(count);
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
  const holes = visibleAxes(8).find((a) => a.id === "holes_count")!;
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
