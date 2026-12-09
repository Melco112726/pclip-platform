import type { z } from "zod";
import type { dataStatusLabels, indicatorLabels, reviewStatusLabels, scriptLabels } from "@/lib/data/vocabulary";
import type {
  complexityMetricSchema,
  conceptSchema,
  dataSchema,
  glyphSchema,
  imageAssetSchema,
  mappingSchema,
  objectiveMetricSchema,
  sourceSchema,
  subjectiveRatingSchema,
} from "@/lib/validation/schemas";

export type DataStatus = keyof typeof dataStatusLabels;
export type ScriptSystem = keyof typeof scriptLabels;
export type ReviewStatus = keyof typeof reviewStatusLabels;
export type IndicatorKind = keyof typeof indicatorLabels;
export type Concept = z.infer<typeof conceptSchema>;
export type Glyph = z.infer<typeof glyphSchema>;
export type ImageAsset = z.infer<typeof imageAssetSchema>;
export type Mapping = z.infer<typeof mappingSchema>;
export type SubjectiveRating = z.infer<typeof subjectiveRatingSchema>;
export type ObjectiveMetric = z.infer<typeof objectiveMetricSchema>;
export type ComplexityMetric = z.infer<typeof complexityMetricSchema>;
export type Source = z.infer<typeof sourceSchema>;
export type DataTables = z.infer<typeof dataSchema>;
