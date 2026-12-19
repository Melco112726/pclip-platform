import { PageShell } from "@/components/layout/page-shell";
import { sections } from "@/lib/routes";

export const metadata = { title: sections.primary.label };

export default function PrimarySchoolPage() {
  return <PageShell title={metadata.title} />;
}
