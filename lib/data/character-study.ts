import { assetPath } from "@/lib/paths";
import { MISSING_VALUE } from "./vocabulary";

export const groups = { all: "全体", grade2: "中班", grade3: "大班" } as const;
export type ResearchGroup = keyof typeof groups;
type Study = {
  concept: string;
  source: string;
  teacherMean: number;
  teacherCount: number;
  photoSemanticMean: number | null;
  drawingSemanticMean: number | null;
  records: {
    label: string;
    code: string;
    original: string;
    displayImage?: string;
    displayAlt?: string;
    rating: Record<ResearchGroup, number | null>;
    complexity: {
      black_pixel_ratio: number | null;
      perimeter_px: number | null;
      perimeter_area_ratio: number | null;
      connected_components: number | null;
      holes_count: number | null;
    };
  }[];
};

// Bind each illustration to its own study before it reaches the charts or the game.
export function createStudy(data: Study, folder: string, objectAlt: string) {
  const image = (file: string) => assetPath("/assets/" + folder + "/" + file);
  const { concept, source, teacherMean, teacherCount } = data;
  const materials = data.records.map((m) => ({
    ...m,
    originalPhoto: {
      src: image(m.code + ".webp"),
      label: m.code === "object" ? "实物施测图" : m.label,
      alt: m.code === "object" ? objectAlt : m.label + "「" + concept + "」施测用图",
    },
    reference: m.displayImage && m.displayAlt
      ? { src: image(m.displayImage), label: "实物参照图", alt: m.displayAlt }
      : null,
    objective: m.code === "object" ? data.photoSemanticMean
      : m.code === "drawing" ? data.drawingSemanticMean : null,
  }));
  return { concept, source, teacherMean, teacherCount, materials, image };
}

export type CharacterStudy = ReturnType<typeof createStudy>;
export type StudyMaterial = CharacterStudy["materials"][number];

export function materialPhoto(item: StudyMaterial, original = false) {
  return original ? item.originalPhoto : item.reference ?? item.originalPhoto;
}

export function objectiveIndex(item: StudyMaterial) {
  return item.objective;
}

export function indexText(value: number | null) {
  return value == null ? MISSING_VALUE : value.toFixed(2);
}
