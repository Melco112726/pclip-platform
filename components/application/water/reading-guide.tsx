import { observedRanges, type AxisCount, type CountScale } from "@/lib/data/water-axes";
import { groups, type ResearchGroup } from "@/lib/data/character-study";
import type { CharacterLesson } from "@/lib/data/character-lessons";
import { MISSING_VALUE } from "@/lib/data/vocabulary";

export function ReadingGuide({
  lesson,
  scale,
  setScale,
  count,
  group,
}: {
  lesson: CharacterLesson;
  scale: CountScale;
  setScale: (v: CountScale) => void;
  count: AxisCount;
  group: ResearchGroup;
}) {
  const { study, axes, glossary } = lesson;
  const { materials, concept, source, teacherMean, teacherCount } = study;
  const dongba = materials.find((m) => m.code === "dongba")!;
  function displayMaximum(id: string) {
    return axes.find((a) => a.id === id)?.range[1] ?? MISSING_VALUE;
  }
  return (
    <div className="reading-guide">
      <div className="guide-note">
        <p>
          <i aria-hidden />
          虚线跨过缺项。计数轴用{scale === "log" ? "对数" : "线性"}刻度，标注原值。
        </p>
        {count >= 7 && <p>原图尺寸不同，周长类指标仅供参考。</p>}
      </div>
      <details>
        <summary>读图说明</summary>
        <div className="reading-text">
          <div className="folio-row">
            <h3>怎样读这张图？</h3>
            <label className="water-select">
              计数轴刻度
              <select value={scale} onChange={(e) => setScale(e.target.value as CountScale)}>
                <option value="log">对数 ln(1+n)</option>
                <option value="linear">线性</option>
              </select>
            </label>
          </div>
          <p>
            五张图的同一指标使用相同刻度。缺项显示「暂无数据」，图上没有点。实测为 0
            的点落在中心。图形面积不代表教学效果或综合分数。
          </p>
          <p>
            主观象似性用 1–5 级量表，仅这一项随研究分组变化。客观象似性采用实物图与简笔画的观测范围{" "}
            {observedRanges.objective.join("–")}。概念熟悉度由 {teacherCount} 位教师对「{concept}」评定，均值为{" "}
            {teacherMean}，刻度为 {observedRanges.familiarity.join("–")}。
          </p>
          <p>
            黑像素比例的范围是
            0–100%。连通分量数指互不相连的前景区域个数，孔洞数指被前景包围的空白区域个数。两项分别以五种材料的最大值{" "}
            {displayMaximum("connected_components")} 和 {displayMaximum("holes_count")}{" "}
            为外圈。对数刻度只调整点的位置。
          </p>
          <p>
            周长和周长面积比都从 0 起，外圈分别为 {displayMaximum("perimeter_px")} 像素和{" "}
            {displayMaximum("perimeter_area_ratio")}
            。原图的预处理方法尚未确认一致，请勿据此排列难度。实物参照图用于识别，图像指标来自原施测图。
          </p>
        </div>
      </details>
      <details className="original-measures">
        <summary>原始指标与词表字形</summary>
        <p>资料来源　{source}</p>
        <div
          className="data-table-wrap"
          role="region"
          tabIndex={0}
          aria-label="原始指标明细，可横向滚动"
        >
          <table className="data-table">
            <caption className="sr-only">「{concept}」的原始研究指标，{groups[group]}评分组别</caption>
            <thead>
              <tr>
                <th scope="col">指标</th>
                {materials.map((m) => (
                  <th key={m.code} scope="col">
                    {m.code === "object" ? "实物施测图" : m.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {axes.map((axis) => (
                <tr key={axis.id}>
                  <th scope="row">
                    {axis.label}
                    {axis.id === "subjective"
                      ? "（" + groups[group] + "）"
                      : axis.id === "perimeter_px"
                        ? "（像素）"
                        : ""}
                  </th>
                  {materials.map((item) => (
                    <td key={item.code}>{axis.read(item, group) ?? MISSING_VALUE}</td>
                  ))}
                </tr>
              ))}
              <tr>
                <th scope="row">施测图片编号</th>
                {materials.map((m) => (
                  <td key={m.code}>{m.original.split("/").pop()}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <figure>
          <img src={study.image("glossary.webp")} loading="lazy" alt={"词表中「" + concept + "」的东巴文字形"} />
          <figcaption>
            《Glossaire-Dongba》{glossary}。东巴文的研究指标对应施测图 {dongba.original.split("/").pop()}。
          </figcaption>
        </figure>
      </details>
    </div>
  );
}
