import { PageShell } from "@/components/layout/page-shell";
import { sections } from "@/lib/routes";

export const metadata = { title: sections.training.label };

export default function TrainingSetPage() {
  return <PageShell title={metadata.title} />;
}
