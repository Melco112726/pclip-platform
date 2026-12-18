import Link from "next/link";
import { EmptyState, MissingValue, StatusBadge } from "@/components/status/status";
import {
  formatNumber,
  formatSampleSize,
  formatScaleRange,
  formatText,
  getConceptById,
  getGlyphById,
  getSourceById,
} from "@/lib/data";
import {
  MISSING_VALUE,
  UNPROVIDED_VALUE,
  methodFamilyLabels,
  scriptLabels,
} from "@/lib/data/vocabulary";
import { resourceHref } from "@/lib/routes";
import type {
  ComplexityMetric,
  ObjectiveMetric,
  SubjectiveRating,
} from "@/types/domain";

function GlyphCell({ glyphId }: { glyphId: string | null }) {
  if (!glyphId) return <MissingValue label="概念级 / 未指定符号" />;
  const glyph = getGlyphById(glyphId);
  if (!glyph) return <span className="font-mono text-xs">{glyphId}</span>;
  return (
    <div>
      <span>{scriptLabels[glyph.scriptSystem]}</span>
      {glyph.displayName && <span className="ml-1 font-semibold">（{glyph.displayName}）</span>}
      <div className="font-mono text-xs text-secondary">{glyph.glyphId}</div>
    </div>
  );
}

function ConceptCell({ conceptId }: { conceptId: string }) {
  const concept = getConceptById(conceptId);
  return (
    <div>
      <Link href={resourceHref(conceptId)} className="text-link font-medium">
        {concept?.conceptName ?? conceptId}
      </Link>
      <div className="font-mono text-xs text-secondary">{conceptId}</div>
    </div>
  );
}

function SourceCell({ sourceId }: { sourceId: string }) {
  const source = getSourceById(sourceId);
  return (
    <div>
      <span>{source?.title ?? UNPROVIDED_VALUE}</span>
      <div className="font-mono text-xs text-secondary">{sourceId}</div>
    </div>
  );
}

export function SubjectiveRatingsTable({
  rows,
  showConcept = false,
  emptyReason = "当前暂无幼儿主观象似性评分记录。",
}: {
  rows: SubjectiveRating[];
  showConcept?: boolean;
  emptyReason?: string;
}) {
  if (!rows.length) {
    return <EmptyState title="暂无主观象似性记录" reason={emptyReason} />;
  }

  return (
    <div className="data-table-wrap" tabIndex={0} role="region" aria-label="主观象似性记录，可横向滚动">
      <table className="data-table">
        <thead>
          <tr>
            <th scope="col">记录编号</th>
            {showConcept && <th scope="col">所属概念</th>}
            <th scope="col">关联符号</th>
            <th scope="col">量表 / 任务名称</th>
            <th scope="col">年龄组</th>
            <th scope="col">样本量</th>
            <th scope="col">原始均值</th>
            <th scope="col">离散指标（SD / SE）</th>
            <th scope="col">量尺范围</th>
            <th scope="col">标准化值</th>
            <th scope="col">来源与版本</th>
            <th scope="col">状态</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const spreadParts: string[] = [];
            if (row.scoreSD !== null) spreadParts.push(`SD = ${row.scoreSD}`);
            if (row.scoreSE !== null) spreadParts.push(`SE = ${row.scoreSE}`);

            return (
              <tr key={row.recordId}>
                <td className="font-mono text-xs text-accent-hover">{row.recordId}</td>
                {showConcept && (
                  <td>
                    <ConceptCell conceptId={row.conceptId} />
                  </td>
                )}
                <td>
                  <GlyphCell glyphId={row.glyphId} />
                </td>
                <td>
                  <div>{formatText(row.measureName, MISSING_VALUE)}</div>
                  {row.taskName && (
                    <div className="text-xs text-secondary">任务：{row.taskName}</div>
                  )}
                </td>
                <td>{formatText(row.ageGroup, UNPROVIDED_VALUE)}</td>
                <td className="font-mono">{formatSampleSize(row.sampleSize)}</td>
                <td className="font-mono">
                  {row.scoreMean === null ? (
                    <MissingValue />
                  ) : (
                    row.scoreMean
                  )}
                </td>
                <td className="font-mono">
                  {spreadParts.length ? spreadParts.join(" / ") : <MissingValue />}
                </td>
                <td>{formatScaleRange(row.scoreMin, row.scoreMax)}</td>
                <td className="font-mono">
                  {row.standardizedScore === null ? (
                    <MissingValue />
                  ) : (
                    row.standardizedScore
                  )}
                </td>
                <td>
                  <SourceCell sourceId={row.sourceId} />
                  <div className="text-xs text-secondary">
                    版本：{formatText(row.version, UNPROVIDED_VALUE)}
                  </div>
                </td>
                <td>
                  <StatusBadge status={row.dataStatus} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function ObjectiveMetricsTable({
  rows,
  showConcept = false,
  emptyReason = "当前暂无客观象似性（计算机视觉 / 拓扑）指标记录，不以 0 或其他概念数据填充。",
}: {
  rows: ObjectiveMetric[];
  showConcept?: boolean;
  emptyReason?: string;
}) {
  if (!rows.length) {
    return <EmptyState title="暂无客观象似性记录" reason={emptyReason} />;
  }

  return (
    <div className="data-table-wrap" tabIndex={0} role="region" aria-label="客观象似性记录，可横向滚动">
      <table className="data-table">
        <thead>
          <tr>
            <th scope="col">指标编号</th>
            {showConcept && <th scope="col">所属概念</th>}
            <th scope="col">关联符号</th>
            <th scope="col">正式指标名称</th>
            <th scope="col">方法类别</th>
            <th scope="col">算法与版本</th>
            <th scope="col">原始数值</th>
            <th scope="col">标准化值</th>
            <th scope="col">单位 / 归一化</th>
            <th scope="col">输入图像</th>
            <th scope="col">来源与时间</th>
            <th scope="col">状态</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.metricId}>
              <td className="font-mono text-xs text-accent-hover">{row.metricId}</td>
              {showConcept && (
                <td>
                  <ConceptCell conceptId={row.conceptId} />
                </td>
              )}
              <td>
                <GlyphCell glyphId={row.glyphId} />
              </td>
              <td>{formatText(row.metricName, MISSING_VALUE)}</td>
              <td>
                {row.methodFamily ? methodFamilyLabels[row.methodFamily] : <MissingValue label={UNPROVIDED_VALUE} />}
              </td>
              <td>
                <div>{formatText(row.algorithmName, UNPROVIDED_VALUE)}</div>
                <div className="font-mono text-xs text-secondary">
                  版本：{formatText(row.algorithmVersion, UNPROVIDED_VALUE)}
                </div>
              </td>
              <td className="font-mono">
                {row.value === null ? <MissingValue /> : formatNumber(row.value, row.unit)}
              </td>
              <td className="font-mono">
                {row.standardizedValue === null ? <MissingValue /> : row.standardizedValue}
              </td>
              <td>
                <div>单位：{formatText(row.unit, UNPROVIDED_VALUE)}</div>
                <div className="text-xs text-secondary">
                  归一化：{formatText(row.normalization, UNPROVIDED_VALUE)}
                </div>
              </td>
              <td className="font-mono text-xs">
                {row.inputImageId ?? <MissingValue label={UNPROVIDED_VALUE} />}
              </td>
              <td>
                <SourceCell sourceId={row.sourceId} />
                <div className="text-xs text-secondary">
                  时间：{formatText(row.computedAt, UNPROVIDED_VALUE)}
                </div>
              </td>
              <td>
                <StatusBadge status={row.dataStatus} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ComplexityMetricsTable({
  rows,
  showConcept = false,
  emptyReason = "当前暂无视觉复杂度指标记录。",
}: {
  rows: ComplexityMetric[];
  showConcept?: boolean;
  emptyReason?: string;
}) {
  if (!rows.length) {
    return <EmptyState title="暂无视觉复杂度记录" reason={emptyReason} />;
  }

  return (
    <div className="data-table-wrap" tabIndex={0} role="region" aria-label="视觉复杂度记录，可横向滚动">
      <table className="data-table">
        <thead>
          <tr>
            <th scope="col">指标编号</th>
            {showConcept && <th scope="col">所属概念</th>}
            <th scope="col">关联符号</th>
            <th scope="col">正式指标名称</th>
            <th scope="col">计算方法说明</th>
            <th scope="col">算法与版本</th>
            <th scope="col">原始数值</th>
            <th scope="col">标准化值</th>
            <th scope="col">单位 / 归一化</th>
            <th scope="col">输入图像</th>
            <th scope="col">来源与时间</th>
            <th scope="col">状态</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.metricId}>
              <td className="font-mono text-xs text-accent-hover">{row.metricId}</td>
              {showConcept && (
                <td>
                  <ConceptCell conceptId={row.conceptId} />
                </td>
              )}
              <td>
                <GlyphCell glyphId={row.glyphId} />
              </td>
              <td>{formatText(row.metricName, MISSING_VALUE)}</td>
              <td>{formatText(row.methodDescription, UNPROVIDED_VALUE)}</td>
              <td>
                <div>{formatText(row.algorithmName, UNPROVIDED_VALUE)}</div>
                <div className="font-mono text-xs text-secondary">
                  版本：{formatText(row.algorithmVersion, UNPROVIDED_VALUE)}
                </div>
              </td>
              <td className="font-mono">
                {row.value === null ? <MissingValue /> : formatNumber(row.value, row.unit)}
              </td>
              <td className="font-mono">
                {row.standardizedValue === null ? <MissingValue /> : row.standardizedValue}
              </td>
              <td>
                <div>单位：{formatText(row.unit, UNPROVIDED_VALUE)}</div>
                <div className="text-xs text-secondary">
                  归一化：{formatText(row.normalization, UNPROVIDED_VALUE)}
                </div>
              </td>
              <td className="font-mono text-xs">
                {row.inputImageId ?? <MissingValue label={UNPROVIDED_VALUE} />}
              </td>
              <td>
                <SourceCell sourceId={row.sourceId} />
                <div className="text-xs text-secondary">
                  时间：{formatText(row.computedAt, UNPROVIDED_VALUE)}
                </div>
              </td>
              <td>
                <StatusBadge status={row.dataStatus} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
