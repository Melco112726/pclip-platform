import type { Metadata } from "next";
import { MetricPage } from "@/components/layout/metric-page";
import { indicatorLabels } from "@/lib/data/vocabulary";

export const metadata: Metadata = { title: indicatorLabels.complexity };

export default function VisualComplexityPage() {
  return <MetricPage kind="complexity" />;
}
