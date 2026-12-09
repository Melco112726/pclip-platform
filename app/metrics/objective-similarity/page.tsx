import type { Metadata } from "next";
import { MetricPage } from "@/components/layout/metric-page";
import { indicatorLabels } from "@/lib/data/vocabulary";

export const metadata: Metadata = { title: indicatorLabels.objective };

export default function ObjectiveSimilarityPage() {
  return <MetricPage kind="objective" />;
}
