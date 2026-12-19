import { PageShell } from "@/components/layout/page-shell";
import { sections } from "@/lib/routes";

export const metadata = { title: sections.international.label };

export default function InternationalChinesePage() {
  return <PageShell title={metadata.title} />;
}
