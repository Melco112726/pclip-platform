import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { labName, siteName } from "@/lib/routes";

export const metadata: Metadata = {
  title: "关于项目",
  description: siteName + "（PCLIP）简介与儿童隐私说明。",
};

export default function AboutPage() {
  return (
    <PageShell
      title="关于项目"
      description={
        siteName + "（PCLIP）由" + labName + "建设，面向象形文字跨符号对照研究与 3–7 岁儿童文化学习。"
      }
    >
      <section className="paper-split panel">
        <h2 className="paper-heading">研究与教学</h2>
        <div>
          <p>我们将同一事物的图片和不同文字放在一起，观察字形特征，了解孩子如何建立图片与文字的联系。</p>
          <div className="flex flex-wrap gap-4 pt-5">
            <Link href="/team/" className="btn-primary">
              了解实验室
            </Link>
            <Link href="/resources/" className="btn-secondary">
              浏览测试集
            </Link>
          </div>
        </div>
      </section>
      <section id="data-and-privacy" className="paper-split panel">
        <h2 className="paper-heading">数据与隐私</h2>
        <div>
          <p>了解页面中的研究数据与演示样例如何区分，以及匿名学习任务如何保护儿童隐私。</p>
          <Link href="/privacy/" className="go mt-2">
            查看隐私政策与数据声明 →
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
