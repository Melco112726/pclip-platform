import { PageShell } from "@/components/layout/page-shell";
import { sections } from "@/lib/routes";

export const metadata = { title: sections.overseas.label };

export default function OverseasChinesePage() {
  return <PageShell title={metadata.title} />;
}
