import { SafeAssetImage } from "@/components/resource/safe-asset-image";
import type { ResourceSummary } from "@/lib/data";
import { comparisonSystems, dataStatusLabels, scriptLabels } from "@/lib/data/vocabulary";

export function SpecimenGallery({
  item,
  desktopColumns = 4,
}: {
  item: ResourceSummary;
  desktopColumns?: 2 | 4;
}) {
  const wide = desktopColumns === 4;

  return (
    <figure className={`rounded-[9px] bg-accent-tint p-2.5 md:p-3.5 ${wide ? "specimen-wide" : ""}`}>
      <div className={`grid grid-cols-2 gap-2.5 ${wide ? "md:grid-cols-4" : ""}`}>
        {comparisonSystems.map((system) => {
          const images = system === "object" ? item.concept.objectImages
            : item.glyphs.find((glyph) => glyph.scriptSystem === system)?.images;
          const label = scriptLabels[system];

          return (
            <div key={system} className="min-w-0 rounded-sm bg-white px-2 py-2.5 md:py-3">
              <SafeAssetImage
                image={images?.[0] ?? null}
                resourceId={item.concept.conceptId}
                slotLabel={label}
                compact
                className="specimen-image rounded-none border-0 !p-0"
              />
              <p className="mt-1 text-center text-sm font-semibold">{label}</p>
            </div>
          );
        })}
      </div>
      <figcaption className="paper-note mt-2 text-center">
        同一概念的四图对照 · {dataStatusLabels[item.concept.dataStatus]}
      </figcaption>
    </figure>
  );
}
