import { PageShell } from "@/components/layout/page-shell";
import { sections } from "@/lib/routes";

export const metadata = { title: sections.research.label };

export default function ResearchPage() {
  return <PageShell title={metadata.title} />;
}
