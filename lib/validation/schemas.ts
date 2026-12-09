import { z } from "zod";
import { dataStatusLabels, reviewStatusLabels, scriptLabels } from "../data/vocabulary";

const text = z.string().min(1).refine((value) => value === value.trim(), "请用 null 表示缺失，文字首尾不留空白");
const id = z.string().regex(/^[A-Za-z0-9][A-Za-z0-9_-]*$/, "编号必须为字母、数字、下划线或连字符");
const filePart = z.string().regex(/^[A-Za-z0-9][A-Za-z0-9-]*$/);
const dataStatus = z.enum(Object.keys(dataStatusLabels) as (keyof typeof dataStatusLabels)[]);
const reviewStatus = z.enum(Object.keys(reviewStatusLabels) as (keyof typeof reviewStatusLabels)[]);
const scriptSystem = z.enum(Object.keys(scriptLabels) as (keyof typeof scriptLabels)[]);
const licenseStatus = z.enum(["placeholder", "confirmed", "pending", "restricted"]).nullable();
const provenance = { dataStatus, sourceId: id };

export const imageAssetSchema = z.strictObject({
  ...provenance,
  imageId: id,
  scriptSystem,
  variant: filePart,
  version: filePart,
  src: text,
  thumbnailSrc: text.nullable(),
  alt: text,
  licenseStatus,
  preprocessing: text.nullable(),
  derivedFromImageId: id.nullable(),
});

export const conceptSchema = z.strictObject({
  ...provenance,
  conceptId: id,
  conceptName: text,
  description: text.nullable(),
  objectImages: z.array(imageAssetSchema).nullable(),
  expertReviewStatus: reviewStatus.nullable(),
  updatedAt: z.iso.date().nullable(),
});

export const glyphSchema = z.strictObject({
  ...provenance,
  glyphId: id,
  conceptId: id,
  scriptSystem: scriptSystem.exclude(["object"]),
  displayName: text.nullable(),
  meaning: text.nullable(),
  pronunciation: text.nullable(),
  period: text.nullable(),
  variant: text.nullable(),
  version: text.nullable(),
  images: z.array(imageAssetSchema).nullable(),
  expertReviewStatus: reviewStatus.nullable(),
  updatedAt: z.iso.date().nullable(),
});

export const mappingSchema = z.strictObject({
  ...provenance,
  mappingId: id,
  conceptId: id,
  glyphId: id,
  relationType: z.enum(["concept_correspondence", "object_correspondence", "semantic_correspondence", "form_association"]).nullable(),
  explanation: text.nullable(),
  expertReviewStatus: reviewStatus.nullable(),
});

const measure = {
  ...provenance,
  conceptId: id,
  glyphId: id.nullable(),
  definition: text.nullable(),
  direction: text.nullable(),
};

export const subjectiveRatingSchema = z.strictObject({
  ...measure,
  recordId: id,
  measureName: text.nullable(),
  taskName: text.nullable(),
  ageGroup: text.nullable(),
  sampleSize: z.number().int().positive().nullable(),
  scoreMean: z.number().nullable(),
  scoreSD: z.number().nonnegative().nullable(),
  scoreSE: z.number().nonnegative().nullable(),
  scoreMin: z.number().nullable(),
  scoreMax: z.number().nullable(),
  standardizedScore: z.number().nullable(),
  distribution: z.array(z.strictObject({ score: z.number(), count: z.number().int().nonnegative() })).nullable(),
  version: text.nullable(),
  updatedAt: z.iso.date().nullable(),
});

const parameterValue = z.union([z.string(), z.number(), z.boolean(), z.null()]);
const computedMeasure = {
  ...measure,
  metricId: id,
  metricName: text.nullable(),
  algorithmName: text.nullable(),
  algorithmVersion: text.nullable(),
  value: z.number().nullable(),
  standardizedValue: z.number().nullable(),
  unit: text.nullable(),
  normalization: text.nullable(),
  inputImageId: id.nullable(),
  parameters: z.record(text, z.union([parameterValue, z.array(parameterValue)])).nullable(),
  computedAt: z.iso.date().nullable(),
};

export const objectiveMetricSchema = z.strictObject({
  ...computedMeasure,
  methodFamily: z.enum(["computer_vision", "topology", "other"]).nullable(),
});

export const complexityMetricSchema = z.strictObject({
  ...computedMeasure,
  methodDescription: text.nullable(),
});

export const sourceSchema = z.strictObject({
  sourceId: id,
  dataStatus,
  sourceType: z.enum(["literature", "collection", "study", "algorithm", "placeholder", "other"]),
  title: text,
  description: text.nullable(),
  url: z.url({ protocol: /^https?$/ }).nullable(),
  reference: text.nullable(),
  licenseStatus,
  updatedAt: z.iso.date().nullable(),
});

export const dataSchema = z.strictObject({
  concepts: z.array(conceptSchema),
  glyphs: z.array(glyphSchema),
  mappings: z.array(mappingSchema),
  "subjective-ratings": z.array(subjectiveRatingSchema),
  "objective-metrics": z.array(objectiveMetricSchema),
  "complexity-metrics": z.array(complexityMetricSchema),
  sources: z.array(sourceSchema),
});
