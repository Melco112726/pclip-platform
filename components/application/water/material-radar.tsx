import {
  groups,
  materialPhoto,
  type ResearchGroup,
  type StudyMaterial,
} from "@/lib/data/character-study";
import type { CharacterLesson } from "@/lib/data/character-lessons";
import {
  visibleAxes,
  describe,
  axisFraction,
  type AxisCount,
  type CountScale,
} from "@/lib/data/water-axes";

type Options = { lesson: CharacterLesson; group: ResearchGroup; count: AxisCount; scale: CountScale };
const labelPositions = {
  5: [
    [211, 16],
    [368, 116],
    [320, 282],
    [102, 282],
    [54, 116],
  ],
  6: [
    [211, 16],
    [360, 87],
    [360, 221],
    [211, 296],
    [62, 221],
    [62, 87],
  ],
  7: [
    [211, 16],
    [351, 70],
    [368, 181],
    [304, 283],
    [118, 283],
    [54, 181],
    [71, 70],
  ],
  8: [
    [211, 16],
    [344, 56],
    [370, 155],
    [344, 251],
    [211, 296],
    [78, 251],
    [52, 155],
    [78, 56],
  ],
};

export function MaterialRadar({
  item,
  lesson,
  group,
  count,
  scale,
  mini = false,
}: Options & { item: StudyMaterial; mini?: boolean }) {
  const axes = visibleAxes(lesson.axes, count);
  const [cx, cy, r] = mini ? [64, 64, 45] : [211, 160, 109];
  function position(i: number, length: number) {
    const theta = (2 * Math.PI * i) / count;
    return [
      (cx + r * length * Math.sin(theta)).toFixed(3),
      (cy - r * length * Math.cos(theta)).toFixed(3),
    ];
  }
  const readings = axes.map((axis, i) => {
    const value = axis.read(item, group);
    const fraction = axisFraction(axis, value, scale);
    return {
      label: axis.label,
      text: describe(axis, value),
      point: fraction == null ? null : position(i, fraction),
      i,
    };
  });
  const present = readings.filter((v) => v.point !== null);
  const description = readings.map((x) => x.label + " " + x.text).join("，");
  return (
    <svg
      className={mini ? "water-mini" : "water-radar"}
      viewBox={mini ? "0 0 128 128" : "0 0 422 320"}
      role="img"
      aria-label={materialPhoto(item, true).label + "，" + groups[group] + "，" + description}
    >
      <g stroke="#d9d1ce" strokeWidth={mini ? 1.1 : 1.3} fill="none">
        {[0.25, 0.5, 0.75, 1].map((f) => (
          <polygon key={f} points={axes.map((_, i) => position(i, f).join(",")).join(" ")} />
        ))}
        {axes.map((a, i) => (
          <path key={a.id} d={"M" + cx + "," + cy + "L" + position(i, 1)} />
        ))}
      </g>
      {present.length >= 3 && (
        <polygon
          fill="currentColor"
          fillOpacity={0.1}
          points={present.map((v) => v.point!.join(",")).join(" ")}
        />
      )}
      <g stroke="currentColor" strokeWidth={mini ? 1.75 : 2.4} fill="none">
        {present.length > 1 &&
          present.map(({ point, i }, j) => {
            const next = present[(j + 1) % present.length];
            const gap = next.i !== (i + 1) % count;
            return (
              <path
                key={i}
                d={"M" + point + "L" + next.point}
                strokeDasharray={gap ? (mini ? "3 3" : "5 4") : undefined}
              />
            );
          })}
      </g>
      {present.map(({ point, i }) => (
        <circle key={i} cx={point![0]} cy={point![1]} r={mini ? 2.15 : 2.95} fill="currentColor" />
      ))}
      <g textAnchor="middle" fill="#352b2f">
        {readings.map(({ label, text, point, i }) => {
          const [x, y] = mini ? position(i, 1.25) : labelPositions[count][i];
          return mini ? (
            <text key={label} x={x} y={Number(y) + 4} fontSize={12.8} fontWeight={550}>
              {i + 1}
            </text>
          ) : (
            <text key={label} x={x} y={y} fontSize={17.5} fontWeight={500}>
              {label}
              <tspan
                x={x}
                dy={20.5}
                fontWeight={620}
                fontSize={17}
                fill={point ? "var(--color-accent)" : "#75696b"}
              >
                {text}
              </tspan>
            </text>
          );
        })}
      </g>
    </svg>
  );
}

export function RadarComparison({
  options,
  selected,
  choose,
}: {
  options: Options;
  selected: string;
  choose: (code: string) => void;
}) {
  const { group, count, lesson } = options;
  const { materials, concept } = lesson.study;
  const chosen = (code: string) => (code === selected ? "chosen" : undefined);
  return (
    <>
      <div className="folio-row compare-label">
        <h3>五种材料</h3>
        <p className="paper-note">
          点选图表查看单图<span>，左右滑动看全表</span>
        </p>
      </div>
      <div
        className="sheet-scroller"
        tabIndex={0}
        role="region"
        aria-label="五种材料的指标对照，可横向滚动"
      >
        <table className="radar-comparison">
          <caption className="sr-only">「{concept}」五图对比，图上编号对应每一行的指标</caption>
          <thead>
            <tr>
              <th scope="col">
                {count} 轴 · {groups[group]}
              </th>
              {materials.map((item) => {
                const { src, label } = materialPhoto(item, true);
                return (
                  <th key={item.code} className={chosen(item.code)} scope="col">
                    <button onClick={() => choose(item.code)} aria-label={"查看" + label + "单图"}>
                      <img src={src} alt="" />
                      {label}
                      <MaterialRadar {...options} item={item} mini />
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {visibleAxes(lesson.axes, count).map((axis, i) => (
              <tr key={axis.id}>
                <th scope="row">
                  <span>{i + 1}</span>
                  {axis.label}
                </th>
                {materials.map((item) => (
                  <td key={item.code} className={chosen(item.code)}>
                    {describe(axis, axis.read(item, group))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="folio-row compare-foot">
        <p className="paper-note">实物栏使用原施测图。五张图的同一指标使用相同刻度。</p>
        <button className="text-link" onClick={() => choose(selected)}>
          返回单图
        </button>
      </div>
    </>
  );
}
