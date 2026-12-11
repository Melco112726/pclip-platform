import Link from "next/link";
import { PaperWorkflow } from "@/components/application/paper-workflow";
import { SpecimenGallery } from "@/components/home/hero-specimen-gallery";
import { getResourceSummary } from "@/lib/data";
import { dataStatusLabels } from "@/lib/data/vocabulary";
import { applicationPages } from "@/lib/routes";

export const metadata = { title: "应用体验" };

export default function ApplicationPage() {
  const horse = getResourceSummary("DEMO_A");

  return (
    <div className="site-container paper-page">
      <header className="paper-hero">
        <div>
          <p className="paper-kicker">应用体验 · 甲骨文「马」</p>
          <h1 className="paper-title">看一匹马，<br />认一个字</h1>
          <p className="paper-lead">跟着「马」走一遍资源测评、教学活动和学习反馈。</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
            {horse && <Link href={applicationPages[0].href + "?concept=DEMO_A"} className="btn-primary">开始演示流程</Link>}
            {horse ? <p className="paper-note">{dataStatusLabels.simulated}</p> : <p className="paper-note">暂无演示资源</p>}
          </div>
        </div>
        {horse && <SpecimenGallery item={horse} desktopColumns={2} />}
      </header>
      <PaperWorkflow heading="体验流程" />
    </div>
  );
}
