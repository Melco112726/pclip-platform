import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ModelExamples } from "@/components/model/model-examples";
import { LayerDiagram } from "@/components/model/layer-diagram";
import { StatusBadge } from "@/components/status/status";
import { Stream } from "@/components/layout/motifs";

export const metadata = { title: "模型" };
export default function ModelPage() {
  return (
    <div className="site-container paper-page model">
      <header className="model-intro">
        <div>
          <span className="page-flag">模型与方法</span>
          <h1 className="paper-title">从字形到课堂</h1>
          <p className="paper-lead">
            一组字形，怎样变成一次教学活动？教师可以先比较字形特征，再选用绘本和字卡，最后通过配对任务观察孩子的选择。
          </p>
          <div className="model-notice">
            <StatusBadge status="simulated" />
            <p>当前使用整理好的材料和预置模板。</p>
          </div>
        </div>
        <LayerDiagram />
      </header>
      <Stream />
      <section className="model-examples">
        <h2 className="paper-heading">以「水」为例</h2>
        <ModelExamples />
      </section>
      <section className="model-notes">
        <div>
          <h2>模型与图像服务</h2>
          <StatusBadge status="planned" />
          <p>图片上传、模型分析和自动生成活动尚未接入。现有指标来自整理好的记录。</p>
          <Link className="go" href="/evaluation/">
            查看领域测试方案
            <ChevronRight aria-hidden />
          </Link>
        </div>
        <div>
          <h2>怎样理解学习反馈？</h2>
          <p>各项指标分别解读。学习记录只描述本次匿名演示中的作答和完成情况，报告仅提供教育支持建议。</p>
          <Link className="go" href="/application/learning-report/?concept=DEMO_A&preset=1">
            查看「马」的示例报告
            <ChevronRight aria-hidden />
          </Link>
        </div>
      </section>
    </div>
  );
}
