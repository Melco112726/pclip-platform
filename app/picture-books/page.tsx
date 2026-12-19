import { PageShell } from "@/components/layout/page-shell";
import { sections } from "@/lib/routes";

export const metadata = { title: sections.books.label };

export default function PictureBooksPage() {
  return <PageShell title={metadata.title} />;
}
