import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { labName, siteName } from "@/lib/routes";

export const metadata: Metadata = {
  title: "关于项目",
  description: `${siteName}（PCLIP）简介；团队信息与隐私声明已整理至「团队」与「隐私政策」页面。`,
};

export default function AboutPage() {
  return (
    <PageShell
      title="关于项目"
      description={`${siteName}（PCLIP）由${labName}建设，面向象形文字跨符号对照研究与 3–7 岁儿童文化学习。`}
    >
      <section className="max-w-3xl space-y-4">
        <p className="text-base leading-relaxed text-secondary">
          网站改版后，原「关于项目」页面的内容已按职责拆分为「团队」与「隐私政策与数据声明」两个页面，本页面保留以兼容旧链接访问。
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <Link href="/team/" className="btn-primary">
            前往团队页面
          </Link>
          <Link href="/privacy/" className="btn-secondary">
            查看隐私政策与数据声明
          </Link>
        </div>
      </section>

      <section
        id="data-and-privacy"
        className="max-w-3xl space-y-2 border-t border-rule pt-8 text-sm text-secondary"
      >
        <h2 className="text-base font-semibold text-ink">数据与隐私声明</h2>
        <p>
          完整的数据真实性标签、学术口径边界与儿童隐私保护说明请查看独立页面：{" "}
          <Link href="/privacy/" className="text-link">
            隐私政策与数据声明 →
          </Link>
        </p>
      </section>
    </PageShell>
  );
}
