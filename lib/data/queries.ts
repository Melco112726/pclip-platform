import { chartDemo } from "@/lib/data/chart-demo";
import { data } from "@/lib/data/store";
import {
  MISSING_VALUE,
  PENDING_METHOD_SPEC,
  UNPROVIDED_VALUE,
  comparisonSystems,
} from "@/lib/data/vocabulary";
import type {
  ComplexityMetric,
  Concept,
  DataStatus,
  Glyph,
  ImageAsset,
  IndicatorKind,
  Mapping,
  ObjectiveMetric,
  ScriptSystem,
  Source,
  SubjectiveRating,
} from "@/types/domain";

export type ComparisonSystem = (typeof comparisonSystems)[number];

export interface IndicatorSlotSummary {
  recordCount: number;
  verifiedValueCount: number;
  hasDemoChartPreview: boolean;
}

export interface ResourceSummary {
  concept: Concept;
  thumbnail: ImageAsset | null;
  glyphs: Glyph[];
  mappings: Mapping[];
  scriptSystemsWithImages: ScriptSystem[];
  missingComparisonSystems: ComparisonSystem[];
  indicatorSummary: Record<IndicatorKind, IndicatorSlotSummary>;
  completeness: {
    imageSlotsFilled: number;
    imageSlotsTotal: number;
    indicatorSlotsPresent: number;
    indicatorSlotsTotal: number;
    totalScore: number;
    maxScore: number;
  };
  searchText: string;
}

export interface IndicatorMethodologySpec {
  kind: IndicatorKind;
  title: string;
  subtitle: string;
  definition: string | null;
  scaleOrUnit: string | null;
  algorithmOrVersion: string | null;
  direction: string | null;
  sources: Source[];
  boundaryNote: string;
}

export interface PlatformStats {
  hasVerifiedResearchData: boolean;
  verifiedConceptCount: number;
  demoConceptCount: number;
  totalConceptCount: number;
  pendingReviewConceptCount: number;
  verifiedImageCount: number;
  demoImageCount: number;
  missingImageSlotCount: number;
  scriptSystemCount: number;
  indicatorCategoryCount: number;
  metricRecordCounts: Record<IndicatorKind, { verified: number; demo: number; total: number }>;
}

const sourceMap = new Map<string, Source>(data.sources.map((row) => [row.sourceId, row]));
const conceptMap = new Map<string, Concept>(data.concepts.map((row) => [row.conceptId, row]));
const glyphMap = new Map<string, Glyph>(data.glyphs.map((row) => [row.glyphId, row]));
const imageMap = new Map<string, ImageAsset>();

for (const concept of data.concepts) {
  for (const image of concept.objectImages ?? []) {
    imageMap.set(image.imageId, image);
  }
}
for (const glyph of data.glyphs) {
  for (const image of glyph.images ?? []) {
    imageMap.set(image.imageId, image);
  }
}

export function isVerifiedStatus(status: DataStatus): boolean {
  return status === "real" || status === "expert";
}

export function formatText(value: string | null | undefined, fallback = MISSING_VALUE): string {
  return value && value.trim().length > 0 ? value : fallback;
}

export function formatNumber(value: number | null | undefined, unit?: string | null): string {
  if (value === null || value === undefined) return MISSING_VALUE;
  return unit ? `${value} ${unit}` : String(value);
}

export function formatSampleSize(sampleSize: number | null | undefined): string {
  if (sampleSize === null || sampleSize === undefined) return UNPROVIDED_VALUE;
  return `n = ${sampleSize}`;
}

export function formatScaleRange(
  scoreMin: number | null | undefined,
  scoreMax: number | null | undefined,
): string {
  if (scoreMin === null || scoreMin === undefined || scoreMax === null || scoreMax === undefined) {
    return PENDING_METHOD_SPEC;
  }
  return `${scoreMin} – ${scoreMax}`;
}

export function getSourceById(sourceId: string): Source | undefined {
  return sourceMap.get(sourceId);
}

export function getConceptById(conceptId: string): Concept | undefined {
  return conceptMap.get(conceptId);
}

export function getGlyphById(glyphId: string): Glyph | undefined {
  return glyphMap.get(glyphId);
}

export function getImageById(imageId: string): ImageAsset | undefined {
  return imageMap.get(imageId);
}

export function hasSubjectiveNumericValue(row: SubjectiveRating): boolean {
  return row.scoreMean !== null || row.standardizedScore !== null || row.distribution !== null;
}

export function hasComputedNumericValue(row: ObjectiveMetric | ComplexityMetric): boolean {
  return row.value !== null || row.standardizedValue !== null;
}

export function getResourceSummary(conceptId: string): ResourceSummary | undefined {
  const concept = conceptMap.get(conceptId);
  if (!concept) return undefined;

  const glyphs = data.glyphs.filter((row) => row.conceptId === conceptId);
  const mappings = data.mappings.filter((row) => row.conceptId === conceptId);
  const subjectiveRows = data["subjective-ratings"].filter((row) => row.conceptId === conceptId);
  const objectiveRows = data["objective-metrics"].filter((row) => row.conceptId === conceptId);
  const complexityRows = data["complexity-metrics"].filter((row) => row.conceptId === conceptId);

  const systemSet = new Set<ScriptSystem>();
  if ((concept.objectImages?.length ?? 0) > 0) {
    systemSet.add("object");
  }
  for (const glyph of glyphs) {
    if ((glyph.images?.length ?? 0) > 0) {
      systemSet.add(glyph.scriptSystem);
    }
  }

  const scriptSystemsWithImages = [...systemSet];
  const missingComparisonSystems = comparisonSystems.filter((sys) => !systemSet.has(sys));
  const imageSlotsFilled = comparisonSystems.length - missingComparisonSystems.length;

  const indicatorSummary: Record<IndicatorKind, IndicatorSlotSummary> = {
    subjective: {
      recordCount: subjectiveRows.length,
      verifiedValueCount: subjectiveRows.filter((row) => isVerifiedStatus(row.dataStatus) && hasSubjectiveNumericValue(row)).length,
      hasDemoChartPreview: conceptId === chartDemo.conceptId,
    },
    objective: {
      recordCount: objectiveRows.length,
      verifiedValueCount: objectiveRows.filter((row) => isVerifiedStatus(row.dataStatus) && hasComputedNumericValue(row)).length,
      hasDemoChartPreview: conceptId === chartDemo.conceptId,
    },
    complexity: {
      recordCount: complexityRows.length,
      verifiedValueCount: complexityRows.filter((row) => isVerifiedStatus(row.dataStatus) && hasComputedNumericValue(row)).length,
      hasDemoChartPreview: conceptId === chartDemo.conceptId,
    },
  };

  const indicatorSlotsPresent = (["subjective", "objective", "complexity"] as const).filter(
    (kind) => indicatorSummary[kind].recordCount > 0,
  ).length;

  const searchTokens = [
    concept.conceptId,
    concept.conceptName,
    concept.description ?? "",
    ...glyphs.flatMap((g) => [g.glyphId, g.displayName ?? "", g.meaning ?? ""]),
  ];

  return {
    concept,
    thumbnail: concept.objectImages?.[0] ?? null,
    glyphs,
    mappings,
    scriptSystemsWithImages,
    missingComparisonSystems,
    indicatorSummary,
    completeness: {
      imageSlotsFilled,
      imageSlotsTotal: comparisonSystems.length,
      indicatorSlotsPresent,
      indicatorSlotsTotal: 3,
      totalScore: imageSlotsFilled + indicatorSlotsPresent,
      maxScore: comparisonSystems.length + 3,
    },
    searchText: searchTokens.join(" ").toLowerCase(),
  };
}

export function getAllResourceSummaries(): ResourceSummary[] {
  return data.concepts
    .map((concept) => getResourceSummary(concept.conceptId))
    .filter((item): item is ResourceSummary => Boolean(item));
}

export function getResourceSources(conceptId: string): Source[] {
  const concept = conceptMap.get(conceptId);
  if (!concept) return [];

  const ids = new Set<string>([concept.sourceId]);
  for (const img of concept.objectImages ?? []) ids.add(img.sourceId);

  for (const glyph of data.glyphs) {
    if (glyph.conceptId !== conceptId) continue;
    ids.add(glyph.sourceId);
    for (const img of glyph.images ?? []) ids.add(img.sourceId);
  }
  for (const row of data.mappings) {
    if (row.conceptId === conceptId) ids.add(row.sourceId);
  }
  for (const row of data["subjective-ratings"]) {
    if (row.conceptId === conceptId) ids.add(row.sourceId);
  }
  for (const row of data["objective-metrics"]) {
    if (row.conceptId === conceptId) ids.add(row.sourceId);
  }
  for (const row of data["complexity-metrics"]) {
    if (row.conceptId === conceptId) ids.add(row.sourceId);
  }

  return [...ids]
    .map((id) => sourceMap.get(id))
    .filter((src): src is Source => Boolean(src));
}

function uniqueStrings(values: (string | null | undefined)[]): string[] {
  return [...new Set(values.filter((v): v is string => Boolean(v && v.trim().length > 0)))];
}

export function getIndicatorMethodology(kind: IndicatorKind, conceptId?: string): IndicatorMethodologySpec {
  if (kind === "subjective") {
    const rows = conceptId
      ? data["subjective-ratings"].filter((r) => r.conceptId === conceptId)
      : data["subjective-ratings"];

    const definitions = uniqueStrings(rows.map((r) => r.definition));
    const scales = uniqueStrings(
      rows.map((r) => (r.scoreMin !== null && r.scoreMax !== null ? `${r.scoreMin}–${r.scoreMax}` : null)),
    );
    const versions = uniqueStrings(
      rows.map((r) => {
        if (r.measureName && r.version) return `${r.measureName}（${r.version}）`;
        return r.measureName ?? r.version;
      }),
    );
    const directions = uniqueStrings(rows.map((r) => r.direction));
    const sources = uniqueStrings(rows.map((r) => r.sourceId))
      .map((id) => sourceMap.get(id))
      .filter((s): s is Source => Boolean(s));

    return {
      kind,
      title: "幼儿主观象似性评分",
      subtitle: "记录幼儿对文字符号或符号—对象关系的主观评分，按原研究量表与年龄组独立呈现。",
      definition: definitions.length ? definitions.join("；") : null,
      scaleOrUnit: scales.length ? scales.join("；") : null,
      algorithmOrVersion: versions.length ? versions.join("；") : null,
      direction: directions.length ? directions.join("；") : null,
      sources,
      boundaryNote:
        "不同年龄组、不同任务与不同量表的数据严禁直接合并；保留原始均值与离散指标（SD/SE），不将主观象似性评分直接等同于儿童学习能力高低。",
    };
  }

  if (kind === "objective") {
    const rows = conceptId
      ? data["objective-metrics"].filter((r) => r.conceptId === conceptId)
      : data["objective-metrics"];

    const definitions = uniqueStrings(rows.map((r) => r.definition));
    const units = uniqueStrings(rows.map((r) => r.unit));
    const versions = uniqueStrings(
      rows.map((r) => {
        if (r.algorithmName && r.algorithmVersion) return `${r.algorithmName} ${r.algorithmVersion}`;
        return r.algorithmName ?? r.algorithmVersion;
      }),
    );
    const directions = uniqueStrings(rows.map((r) => r.direction));
    const sources = uniqueStrings(rows.map((r) => r.sourceId))
      .map((id) => sourceMap.get(id))
      .filter((s): s is Source => Boolean(s));

    return {
      kind,
      title: "客观象似性指标（计算机视觉 / 拓扑）",
      subtitle: "记录基于计算机视觉或拓扑方法计算得到的客观指标，保留原始名称、算法版本、单位与输入图像。",
      definition: definitions.length ? definitions.join("；") : null,
      scaleOrUnit: units.length ? units.join("；") : null,
      algorithmOrVersion: versions.length ? versions.join("；") : null,
      direction: directions.length ? directions.join("；") : null,
      sources,
      boundaryNote:
        "不同算法或不同算法版本产生的客观指标不得默认放在同一量尺直接比较；未确认数值方向前不作优劣或红绿灯评价，且不与主观评分合并。",
    };
  }

  const rows = conceptId
    ? data["complexity-metrics"].filter((r) => r.conceptId === conceptId)
    : data["complexity-metrics"];

  const definitions = uniqueStrings(rows.map((r) => r.definition ?? r.methodDescription));
  const units = uniqueStrings(rows.map((r) => r.unit));
  const versions = uniqueStrings(
    rows.map((r) => {
      if (r.algorithmName && r.algorithmVersion) return `${r.algorithmName} ${r.algorithmVersion}`;
      return r.algorithmName ?? r.algorithmVersion;
    }),
  );
  const directions = uniqueStrings(rows.map((r) => r.direction));
  const sources = uniqueStrings(rows.map((r) => r.sourceId))
    .map((id) => sourceMap.get(id))
    .filter((s): s is Source => Boolean(s));

  return {
    kind,
    title: "视觉复杂度指标",
    subtitle: "描述文字符号视觉复杂程度的单项或多项指标，每项指标独立存储与可视化。",
    definition: definitions.length ? definitions.join("；") : null,
    scaleOrUnit: units.length ? units.join("；") : null,
    algorithmOrVersion: versions.length ? versions.join("；") : null,
    direction: directions.length ? directions.join("；") : null,
    sources,
    boundaryNote:
      "视觉复杂度可包含多个独立子指标，不默认理解为单一分数，严禁将多项复杂度指标或与其他两类象似性指标擅自合成为单一总分。",
  };
}

export function getPlatformStats(): PlatformStats {
  const summaries = getAllResourceSummaries();
  const verifiedConceptCount = data.concepts.filter((c) => isVerifiedStatus(c.dataStatus)).length;
  const demoConceptCount = data.concepts.filter((c) => c.dataStatus === "demo").length;
  const pendingReviewConceptCount = data.concepts.filter((c) => c.expertReviewStatus === "pending").length;

  const allImages = [...imageMap.values()];
  const verifiedImageCount = allImages.filter((img) => isVerifiedStatus(img.dataStatus)).length;
  const demoImageCount = allImages.filter((img) => img.dataStatus === "demo").length;
  const missingImageSlotCount = summaries.reduce(
    (sum, item) => sum + item.missingComparisonSystems.length,
    0,
  );

  const subVerified = data["subjective-ratings"].filter(
    (r) => isVerifiedStatus(r.dataStatus) && hasSubjectiveNumericValue(r),
  ).length;
  const objVerified = data["objective-metrics"].filter(
    (r) => isVerifiedStatus(r.dataStatus) && hasComputedNumericValue(r),
  ).length;
  const cmpVerified = data["complexity-metrics"].filter(
    (r) => isVerifiedStatus(r.dataStatus) && hasComputedNumericValue(r),
  ).length;

  return {
    hasVerifiedResearchData:
      verifiedConceptCount > 0 || subVerified > 0 || objVerified > 0 || cmpVerified > 0,
    verifiedConceptCount,
    demoConceptCount,
    totalConceptCount: data.concepts.length,
    pendingReviewConceptCount,
    verifiedImageCount,
    demoImageCount,
    missingImageSlotCount,
    scriptSystemCount: comparisonSystems.length,
    indicatorCategoryCount: 3,
    metricRecordCounts: {
      subjective: {
        verified: subVerified,
        demo: data["subjective-ratings"].length - subVerified,
        total: data["subjective-ratings"].length,
      },
      objective: {
        verified: objVerified,
        demo: data["objective-metrics"].length - objVerified,
        total: data["objective-metrics"].length,
      },
      complexity: {
        verified: cmpVerified,
        demo: data["complexity-metrics"].length - cmpVerified,
        total: data["complexity-metrics"].length,
      },
    },
  };
}
