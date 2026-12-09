import concepts from "@/data/concepts.json";
import glyphs from "@/data/glyphs.json";
import mappings from "@/data/mappings.json";
import subjectiveRatings from "@/data/subjective-ratings.json";
import objectiveMetrics from "@/data/objective-metrics.json";
import complexityMetrics from "@/data/complexity-metrics.json";
import sources from "@/data/sources.json";
import { dataSchema } from "@/lib/validation/schemas";

export const data = dataSchema.parse({
  concepts,
  glyphs,
  mappings,
  "subjective-ratings": subjectiveRatings,
  "objective-metrics": objectiveMetrics,
  "complexity-metrics": complexityMetrics,
  sources,
});

export function getResource(conceptId: string) {
  const concept = data.concepts.find((row) => row.conceptId === conceptId);
  if (!concept) return undefined;

  return {
    concept,
    glyphs: data.glyphs.filter((row) => row.conceptId === conceptId),
    mappings: data.mappings.filter((row) => row.conceptId === conceptId),
    subjectiveRatings: data["subjective-ratings"].filter((row) => row.conceptId === conceptId),
    objectiveMetrics: data["objective-metrics"].filter((row) => row.conceptId === conceptId),
    complexityMetrics: data["complexity-metrics"].filter((row) => row.conceptId === conceptId),
  };
}
