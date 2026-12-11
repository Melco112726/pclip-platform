import { MISSING_VALUE } from "@/lib/data/vocabulary";

// 对齐主表: teacher_mean and the pooled photo_semantic_mean / drawing_semantic_mean range.
export const observedRanges = {
  familiarity: [1.1, 4.625],
  objective: [0.34, 1],
} as const;

const axes = [
  { label: "主观象似性", range: [1, 5], dx: 0, dy: -1, x: 160, y: 15 },
  { label: "客观象似性", range: observedRanges.objective, dx: 1, dy: 0, x: 263, y: 85 },
  { label: "视觉复杂度", range: [0, 1], dx: 0, dy: 1, x: 160, y: 165 },
  { label: "概念熟悉度", range: observedRanges.familiarity, dx: -1, dy: 0, x: 57, y: 85 },
] as const;

const radius = 52;
function point(axis: (typeof axes)[number], fraction: number) {
  return { x: 160 + axis.dx * radius * fraction, y: 92 + axis.dy * radius * fraction };
}

type Props = {
  material: string;
  group: string;
  subjective: number | null;
  objective: number | null;
  blackPixelRatio: number | null;
  familiarity: number | null;
};

export function MaterialRadar({ material, group, subjective, objective, blackPixelRatio, familiarity }: Props) {
  const values = [subjective, objective, blackPixelRatio, familiarity];
  const labels = [
    subjective == null ? MISSING_VALUE : subjective.toFixed(2) + " / 5",
    objective ?? MISSING_VALUE,
    blackPixelRatio == null ? MISSING_VALUE : (blackPixelRatio * 100).toFixed(2) + "%",
    familiarity ?? MISSING_VALUE,
  ];
  const points = axes.map((axis, index) => {
    const value = values[index];
    const [min, max] = axis.range;
    return value == null ? null : point(axis, (value - min) / (max - min));
  });
  const knownPoints = points.filter(p => p !== null);
  const description = axes.map((axis, index) => axis.label + " " + labels[index]).join("，");
  return (
    <svg className="water-radar" viewBox="0 0 320 188" role="img"
      aria-label={material + "属性雷达图，" + group + "评分组，" + description}>
      {[0.25, 0.5, 0.75, 1].map(fraction => (
        <polygon key={fraction} className="water-radar-grid" points={axes.map(axis => {
          const { x, y } = point(axis, fraction);
          return x + "," + y;
        }).join(" ")} />
      ))}
      {axes.map(axis => {
        const end = point(axis, 1);
        return <line key={axis.label} className="water-radar-grid" x1={160} y1={92} x2={end.x} y2={end.y} />;
      })}
      {knownPoints.length >= 3 && (
        <polygon className="water-radar-area" points={knownPoints.map(p => p.x + "," + p.y).join(" ")} />
      )}
      {points.map((p, index) => {
        if (!p) return null;
        const adjacent = points[(index + 1) % points.length];
        const next = adjacent ?? (knownPoints.length === 3 ? points[(index + 2) % points.length] : null);
        return <g key={axes[index].label} className="water-radar-series">
          {next && <line x1={p.x} y1={p.y} x2={next.x} y2={next.y} strokeDasharray={adjacent ? undefined : "3 3"} />}
          <circle cx={p.x} cy={p.y} r={2} stroke="none" />
        </g>;
      })}
      {axes.map((axis, index) => (
        <text key={axis.label} x={axis.x} y={axis.y} textAnchor="middle">
          {axis.label}<tspan x={axis.x} dy={17} className="water-radar-value">{labels[index]}</tspan>
        </text>
      ))}
    </svg>
  );
}
