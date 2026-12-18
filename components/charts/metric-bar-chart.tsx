"use client";

import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { StatusBadge } from "@/components/status/status";
import { MISSING_VALUE } from "@/lib/data/vocabulary";
import type { DataStatus, IndicatorKind } from "@/types/domain";

export interface MetricChartDatum {
  id: string;
  label: string;
  value: number | null;
  unitLabel: string;
  scopeLabel: string;
  sampleOrVersion: string;
  sourceLabel: string;
  status: DataStatus;
  note?: string;
}

interface MetricBarChartProps {
  kind: IndicatorKind;
  title: string;
  subtitle: string;
  yAxisLabel: string;
  domain?: [number, number];
  data: MetricChartDatum[];
  isDemoFixture?: boolean;
  fixtureBanner?: string;
}

// Neutral academic palette by indicator category (never traffic-light red/green evaluation).
const BAR_COLORS: Record<IndicatorKind, string> = {
  subjective: "#810f30",
  objective: "#17695f",
  complexity: "#8b5428",
};

interface TooltipPayloadEntry {
  payload?: MetricChartDatum;
}

function CustomTooltip({
  active,
  payload,
  isDemoFixture,
}: {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
  isDemoFixture?: boolean;
}) {
  if (!active || !payload?.length || !payload[0]?.payload) return null;
  const item = payload[0].payload;
  return (
    <div className="max-w-xs rounded-control border border-rule bg-panel p-3 text-xs shadow-sm">
      <p className="font-semibold text-accent-hover">{item.label}</p>
      <p className="mt-1 text-ink">
        数值：
        <strong>
          {item.value === null ? `${MISSING_VALUE}（null，非 0）` : `${item.value}${item.unitLabel ? ` ${item.unitLabel}` : ""}`}
        </strong>
      </p>
      <p className="mt-0.5 text-secondary">统计口径：{item.scopeLabel}</p>
      <p className="mt-0.5 text-secondary">样本/版本：{item.sampleOrVersion}</p>
      <p className="mt-0.5 text-secondary">来源：{item.sourceLabel}</p>
      {isDemoFixture && (
        <p className="mt-1.5 font-semibold text-warning">示意占位值，非真实研究结论</p>
      )}
    </div>
  );
}

export function MetricBarChart({
  kind,
  title,
  subtitle,
  yAxisLabel,
  domain,
  data,
  isDemoFixture = false,
  fixtureBanner = "示意占位值，非真实研究结论",
}: MetricBarChartProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const hasNumericPoint = data.some((d) => d.value !== null);
  const hasNullSlot = data.some((d) => d.value === null);
  const barColor = BAR_COLORS[kind];

  return (
    <section
      className={`panel space-y-5 ${
        isDemoFixture ? "border-warning/40 bg-panel" : ""
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold text-accent-hover">{title}</h3>
            {isDemoFixture ? (
              <span className="status status-demo">{fixtureBanner}</span>
            ) : (
              data[0] && <StatusBadge status={data[0].status} />
            )}
          </div>
          <p className="text-sm text-secondary">{subtitle}</p>
        </div>
        <span className="chip text-xs text-secondary">各项数值不用于评定优劣</span>
      </div>

      {hasNumericPoint ? (
        <div className="space-y-2">
          <div role="region" tabIndex={0} aria-label="柱状图，可横向滚动" className="overflow-x-auto rounded-control border border-rule bg-paper p-3">
            <div className="min-w-[340px]" style={{ height: 280 }}>
              {mounted ? (
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart
                    data={data}
                    margin={{ top: 24, right: 24, left: 8, bottom: 16 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#ded8d4" vertical={false} />
                    <XAxis
                      dataKey="label"
                      tick={{ fill: "#2b252a", fontSize: 12 }}
                      axisLine={{ stroke: "#ded8d4" }}
                      tickLine={false}
                    />
                    <YAxis
                      domain={domain ?? [0, "auto"]}
                      tick={{ fill: "#605559", fontSize: 12 }}
                      axisLine={{ stroke: "#ded8d4" }}
                      tickLine={false}
                      label={{
                        value: yAxisLabel,
                        angle: -90,
                        position: "insideLeft",
                        fill: "#605559",
                        fontSize: 12,
                        offset: 10,
                      }}
                    />
                    <Tooltip
                      cursor={{ fill: "#f8ecef", opacity: 0.5 }}
                      content={<CustomTooltip isDemoFixture={isDemoFixture} />}
                    />
                    <Bar
                      dataKey="value"
                      name={yAxisLabel}
                      fill={barColor}
                      radius={[4, 4, 0, 0]}
                      maxBarSize={56}
                      isAnimationActive={false}
                    >
                      <LabelList
                        dataKey="value"
                        position="top"
                        fill="#810f30"
                        fontSize={12}
                        formatter={(val: unknown) =>
                          val === null || val === undefined ? "" : String(val)
                        }
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-secondary">
                  正在加载图表视图（下方同步数据表始终可读）…
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-secondary">
            <span>
              柱高表示对应的数值。
              {hasNullSlot && "空位表示暂无数据。"}
            </span>
            {isDemoFixture && (
              <span className="font-semibold text-warning">
                本图仅用于演示，数值不代表实验室研究结果
              </span>
            )}
          </div>
        </div>
      ) : (
        <div className="rounded-control border border-dashed border-rule bg-paper px-4 py-8 text-center">
          <p className="font-semibold text-accent-hover">暂无可绘制的数值数据</p>
          <p className="mt-1 text-sm text-secondary">
            当前筛选条件下暂无研究数值。缺失项在图中留空。
          </p>
        </div>
      )}

      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-semibold text-accent-hover">
            同步可读数据表{isDemoFixture ? "（示意占位值，非真实研究结论）" : ""}
          </h4>
          <span className="text-xs text-secondary">与上方图表保持同一口径与逐项数值一致</span>
        </div>
        <div className="data-table-wrap" tabIndex={0} role="region" aria-label="图表数据，可横向滚动">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">项目 / 对象</th>
                <th scope="col">数值</th>
                <th scope="col">口径 / 量尺或单位</th>
                <th scope="col">样本量 / 版本</th>
                <th scope="col">来源</th>
                <th scope="col">数据状态</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={row.id}>
                  <td className="font-medium text-accent-hover">
                    {row.label}
                    {row.note && <p className="mt-0.5 text-xs text-secondary">{row.note}</p>}
                  </td>
                  <td className="font-mono">
                    {row.value === null ? (
                      <span className="null-token">{MISSING_VALUE}</span>
                    ) : (
                      <span>
                        {row.value}
                        {row.unitLabel ? ` ${row.unitLabel}` : ""}
                      </span>
                    )}
                  </td>
                  <td>{row.scopeLabel}</td>
                  <td>{row.sampleOrVersion}</td>
                  <td>{row.sourceLabel}</td>
                  <td>
                    {isDemoFixture ? (
                      <span className="status status-demo">示意占位值</span>
                    ) : (
                      <StatusBadge status={row.status} />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
