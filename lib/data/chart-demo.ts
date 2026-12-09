import type { IndicatorKind } from "@/types/domain";

// A separate fixture for chart and table layout. Never import it into the research tables.
export const chartDemo = {
  conceptId: "DEMO_A",
  label: "示意占位值，非真实研究结论",
  series: {
    subjective: [{ label: "示意项 1", value: 2 }, { label: "示意项 2", value: 4 }],
    objective: [{ label: "示意项 1", value: 3 }, { label: "示意项 2", value: 2 }],
    complexity: [{ label: "示意项 1", value: 4 }, { label: "示意项 2", value: 3 }],
  } satisfies Record<IndicatorKind, { label: string; value: number }[]>,
} as const;
