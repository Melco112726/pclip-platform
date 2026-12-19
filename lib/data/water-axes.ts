import { objectiveIndex, type CharacterStudy, type ResearchGroup, type StudyMaterial } from "./character-study";
import { MISSING_VALUE } from "./vocabulary";

export const axisCounts = [5, 6, 7, 8] as const;
export type AxisCount = (typeof axisCounts)[number];
export type CountScale = "log" | "linear";
type ComplexityKey = keyof StudyMaterial["complexity"];
type Range = readonly [number, number | null];

type Axis = {
  id: "subjective" | "objective" | "familiarity" | ComplexityKey;
  label: string;
  range: Range;
  since?: AxisCount;
  count?: boolean;
  read: (record: StudyMaterial, group: ResearchGroup) => number | null;
  format?: (value: number) => string;
};

// The study-wide ranges do not change when the visitor switches groups or materials.
export const observedRanges = {
  familiarity: [1.1, 4.625],
  objective: [0.34, 1],
} as const;

export function studyAxes({ materials, teacherMean }: CharacterStudy): readonly Axis[] {
  function extent(key: ComplexityKey): Range {
    const values = materials.map((item) => item.complexity[key]).filter((v) => v != null);
    return [0, values.length ? Math.max(...values) : null];
  }
  const asCount = (v: number) => v + " 个";
  return [
    {
      id: "subjective",
      label: "主观象似性",
      range: [1, 5],
      read: (m, g) => m.rating[g],
      format: (v) => v.toFixed(2),
    },
    { id: "objective", label: "客观象似性", range: observedRanges.objective, read: objectiveIndex },
    {
      id: "connected_components",
      label: "连通分量数",
      range: extent("connected_components"),
      count: true,
      read: (m) => m.complexity.connected_components,
      format: asCount,
    },
    {
      id: "holes_count",
      label: "孔洞数",
      range: extent("holes_count"),
      since: 6,
      count: true,
      read: (m) => m.complexity.holes_count,
      format: asCount,
    },
    {
      id: "perimeter_px",
      label: "周长",
      range: extent("perimeter_px"),
      since: 7,
      read: (m) => m.complexity.perimeter_px,
      format: (v) => v + " px",
    },
    {
      id: "perimeter_area_ratio",
      label: "周长面积比",
      range: extent("perimeter_area_ratio"),
      since: 8,
      read: (m) => m.complexity.perimeter_area_ratio,
      format: (v) => v.toFixed(6),
    },
    {
      id: "black_pixel_ratio",
      label: "黑像素比例",
      range: [0, 1],
      read: (m) => m.complexity.black_pixel_ratio,
      format: (v) => (v * 100).toFixed(2) + "%",
    },
    { id: "familiarity", label: "概念熟悉度", range: observedRanges.familiarity, read: () => teacherMean },
  ];
}

export function visibleAxes(axes: readonly Axis[], count: AxisCount) {
  return axes.filter((a) => (a.since ?? 5) <= count);
}

export function describe(axis: Axis, value: number | null) {
  if (value == null) return MISSING_VALUE;
  return axis.format ? axis.format(value) : String(value);
}

export function axisFraction(axis: Axis, value: number | null, scale: CountScale) {
  const [min, max] = axis.range;
  if (value == null || max == null) return null;
  if (max === min) return value === min ? 0 : null;
  if (scale === "log" && axis.count) return Math.log1p(value) / Math.log1p(max);
  return (value - min) / (max - min);
}
