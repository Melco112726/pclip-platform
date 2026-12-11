import { dataStatusLabels } from "@/lib/data/vocabulary";

export const metadata = { title: "模型" };

const methods = [
  {
    title: "资源特征分析",
    input: "四图、原始指标与来源记录",
    output: "可观察特征、已有证据与缺失项",
  },
  {
    title: "情境活动设计",
    input: "概念、年龄段、时长与使用场景",
    output: "目标、材料、步骤、引导语与观察要点",
  },
  {
    title: "学习任务与表现报告",
    input: "匿名演示选择与任务完成情况",
    output: "学习过程记录与下一次活动建议",
  },
];
const layers = [
  ["应用层", "活动草案、学习任务与表现报告"],
  ["规则层", "特征分析、教学模板与真实性校验"],
  ["资料层", "概念、图像、三类指标与来源"],
];

export default function ModelPage() {
  return (
    <div className="site-container paper-page">
      <header>
        <p className="paper-kicker">模型与方法</p>
        <h1 className="paper-title">让每一步，<br />都有依据可循</h1>
        <p className="paper-lead">将专业资源、教学规则和学习任务连接起来，呈现从材料选择到学习反馈的路径。</p>
        <p className="paper-status">{dataStatusLabels.simulated}　·　真实模型服务{dataStatusLabels.planned}</p>
      </header>

      <ol aria-label="工作方法" className="mt-6 divide-y divide-rule border-y border-rule">
        {methods.map(({ title, input, output }, index) => (
          <li key={title} className="grid grid-cols-[2.8rem_1fr] gap-2 py-6 md:grid-cols-[4.2rem_1fr]">
            <span aria-hidden className="font-brand text-3xl leading-tight text-accent md:text-[35px]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h2 className="mb-2 text-xl font-semibold md:text-[23px]">{title}</h2>
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm text-secondary">
                <dt className="font-semibold text-ink">读入</dt><dd>{input}</dd>
                <dt className="font-semibold text-ink">产出</dt><dd>{output}</dd>
              </dl>
            </div>
          </li>
        ))}
      </ol>

      <section className="paper-split mt-7">
        <div>
          <h2 className="paper-heading">三层支持结构</h2>
          <p className="paper-lead">资料提供证据，规则组织解释，应用连接教育实践。</p>
        </div>
        <dl className="grid gap-2.5">
          {layers.map(([name, description]) => (
            <div key={name} className="grid grid-cols-[auto_1fr] items-baseline gap-x-5 border-l-2 border-accent bg-accent-tint p-4 md:gap-x-7">
              <dt className="text-sm font-semibold text-accent">{name}</dt>
              <dd className="text-sm text-secondary">{description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="paper-section">
        <h2 className="paper-heading">评测与解释边界</h2>
        <p className="text-[15px] text-secondary">资源指标分别解读。学习任务呈现本次演示中的选择和完成情况。报告仅提供教育支持建议，不作临床诊断或发展障碍判断。</p>
      </section>
    </div>
  );
}
