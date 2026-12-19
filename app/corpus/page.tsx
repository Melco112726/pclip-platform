import { PageShell } from "@/components/layout/page-shell";
import { sections } from "@/lib/routes";

export const metadata = { title: sections.corpus.label };

export default function CorpusPage() {
  return <PageShell title={metadata.title} />;
}
