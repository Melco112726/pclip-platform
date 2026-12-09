import { ArrowRight, ClipboardCheck, FlaskConical, ShieldAlert } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { MethodologyCard } from "@/components/metrics/methodology-card";
import { MissingValue, StatusBadge } from "@/components/status/status";
import { getIndicatorMethodology } from "@/lib/data";

export const metadata: Metadata = {
  title: "测试与验证",
  description: "展示象形文字领域基准测试任务类别、测试流程、对照测试框架与三类指标口径说明卡；尚未真实测试时一律标注待开展，不编造准确率。",
};

const benchmarkTasks = [
  {
    id: "BENCH_01",
    category: "象形文字跨符号理解与概念对应测试",
    input: "经实验室审核的实物图、甲骨文、东巴文、简体汉字对照集",
    method: "核查概念对应准确率与非历史演变口径遵守率（由古文字专家盲审）",
    status: "待开展",
  },
  {
    id: "BENCH_02",
    category: "三类指标数据一致性与口径核验",
    input: "实验室正式导出的主观评分、CV/拓扑客观指标与视觉复杂度数据表",
    method: "程序化核验前端展示值与源文件完全一致、缺失值不补 0、跨口径不合分",
    status: "待开展",
  },
  {
    id: "BENCH_03",
    category: "情境化教育活动设计专业适切性评审",
    input: "面向 3–7 岁及学校/家庭/社会场景生成的活动方案样本",
    method: "由学前教育研究者与一线教师按年龄适切性、可操作性与非诊断原则评分",
    status: "待开展",
  },
  {
    id: "BENCH_04",
    category: "匿名学习任务与报告口径合规核查",
    input: "学习任务交互流程、前后测对比结构与教育支持建议输出",
    method: "核查零 PII 采集、区分原始分与标准化分、零临床诊断表述",
    status: "待开展",
  },
] as const;

const comparisonProtocols = [
  {
    name: "通用模型基线 vs 专业资源增强方案",
    target: "检验引入实验室结构化符号数据与专业口径后，在概念对应与教育活动生成上的稳定性差异。",
    metrics: "概念对应准确度、学术口径违规率、专家适切性评分",
    result: null,
  },
  {
    name: "客观视觉/拓扑指标与幼儿主观象似性关联检验",
    target: "在实验室正式数据集就绪后，按分年龄组、分任务独立检验两类指标的统计关系，不预设单一方向。",
    metrics: "按原研究统计计划确定（独立口径分析）",
    result: null,
  },
] as const;

export default function EvaluationPage() {
  const subjectiveSpec = getIndicatorMethodology("subjective");
  const objectiveSpec = getIndicatorMethodology("objective");
  const complexitySpec = getIndicatorMethodology("complexity");

  return (
    <PageShell
      title="测试与验证"
      description="展示领域基准测试任务类别、测试流程、对照测试框架与三类指标专业口径说明。尚未开展真实测试的项目一律如实标注「待开展」，绝不展示虚构准确率。"
      status="planned"
    >
      {/* 顶部二级切换：「测试案例」统一承载 /evaluation 与 /cases */}
      <nav aria-label="测试案例栏目切换" className="flex flex-wrap items-center gap-2">
        <Link href="/evaluation/" aria-current="page" className="chip chip-active">
          领域测试与验证
        </Link>
        <Link href="/cases/" className="chip hover:border-accent">
          应用案例（学校 / 家庭 / 社会）
        </Link>
      </nav>

      {/* 1. 测试状态红线声明 */}
      <section className="panel border-warning/35 bg-warning-tint/35 space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <ShieldAlert size={18} className="text-warning" aria-hidden />
          <h2 className="text-base font-semibold text-indigo-ink">
            当前测试状态：待开展（暂无实测准确率数据）
          </h2>
          <StatusBadge status="planned" label="待开展" />
        </div>
        <p className="text-sm leading-relaxed text-ink">
          按说明书第 6.11 节与第 13 章要求，对照测试与基准测试结果只有在实验室真实执行并经专业核验后才显示数值。当前原型版本完整呈现测试方案、流程与数据结构占位，所有实测结果字段保留{" "}
          <code className="font-mono">null</code> 并显示「暂无数据（待开展）」。
        </p>
      </section>

      {/* 2. 领域基准测试任务类别表 */}
      <section aria-labelledby="benchmark-table-heading" className="panel space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ClipboardCheck size={18} className="text-indigo-ink" aria-hidden />
            <h2 id="benchmark-table-heading" className="text-lg font-semibold text-indigo-ink">
              领域测试任务类别与核验方案
            </h2>
          </div>
          <span className="font-mono text-xs text-secondary">4 类测试方案 · 均标注待开展</span>
        </div>

        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">编号</th>
                <th scope="col">测试任务类别</th>
                <th scope="col">测试输入对象</th>
                <th scope="col">核验方式</th>
                <th scope="col">当前状态</th>
                <th scope="col">实测结果</th>
              </tr>
            </thead>
            <tbody>
              {benchmarkTasks.map((task) => (
                <tr key={task.id}>
                  <td className="font-mono text-xs text-indigo-ink">{task.id}</td>
                  <td className="font-semibold text-indigo-ink">{task.category}</td>
                  <td>{task.input}</td>
                  <td>{task.method}</td>
                  <td>
                    <StatusBadge status="planned" label={task.status} />
                  </td>
                  <td className="font-mono text-xs">
                    <MissingValue label="暂无数据（待开展）" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. 对照测试框架 */}
      <section aria-labelledby="comparison-protocol-heading" className="panel space-y-4">
        <div className="flex items-center gap-2">
          <FlaskConical size={18} className="text-accent" aria-hidden />
          <h2 id="comparison-protocol-heading" className="text-lg font-semibold text-indigo-ink">
            对照测试设计框架（规划中）
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {comparisonProtocols.map((item) => (
            <article
              key={item.name}
              className="rounded-control border border-rule bg-paper p-4 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-indigo-ink">{item.name}</h3>
                <StatusBadge status="planned" label="待开展" />
              </div>
              <p className="text-sm leading-relaxed text-ink">{item.target}</p>
              <p className="text-xs text-secondary">
                <strong>计划观测指标：</strong>
                {item.metrics}
              </p>
              <p className="rounded-control border border-dashed border-rule bg-panel px-3 py-2 text-xs text-secondary">
                实测数值：<MissingValue label="暂无数据（仅在真实执行测试后录入）" />
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 4. 三类指标口径与方法说明卡（一期拍板第 8 项要求在测试与应用页同样展示） */}
      <section aria-labelledby="eval-methodology-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="eval-methodology-heading" className="text-xl font-bold text-indigo-ink">
              三类核心指标口径与方法说明卡
            </h2>
            <p className="mt-1 text-sm text-secondary">
              与指标总览页、资源详情页共用同一套数据层口径定义；未由实验室定稿的专业字段统一标示「待实验室专业口径确认」，禁用高低优劣或红绿灯评价。
            </p>
          </div>
          <Link href="/metrics/" className="text-link inline-flex items-center gap-1 text-sm font-medium">
            进入指标体系页
            <ArrowRight size={14} aria-hidden />
          </Link>
        </div>

        <div className="grid gap-4">
          <MethodologyCard spec={subjectiveSpec} />
          <MethodologyCard spec={objectiveSpec} />
          <MethodologyCard spec={complexitySpec} />
        </div>
      </section>

      {/* 5. 跳转应用案例页 */}
      <section className="panel flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-indigo-ink">查看学校、家庭与社会应用场景案例框架</h2>
          <p className="mt-0.5 text-sm text-secondary">
            了解未来真实应用案例的授权登记规范，或直接体验示范概念 A 的端到端应用演示。
          </p>
        </div>
        <Link href="/cases/" className="btn-secondary">
          进入应用案例页
          <ArrowRight size={15} aria-hidden />
        </Link>
      </section>
    </PageShell>
  );
}
