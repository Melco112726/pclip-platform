import {
  ArrowRight,
  Cpu,
  Database,
  Layers,
  Lock,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { StatusBadge } from "@/components/status/status";
import { CURRENT_SERVICE_MODE } from "@/lib/adapters/ai-adapter";
import type { DataStatus } from "@/types/domain";

export const metadata: Metadata = {
  title: "模型与技术",
  description: "展示 PCLIP 总体四层技术架构、lib/adapters/ai-adapter.ts 五个标准适配接口、安全约束与二期接入规划。",
};

const architectureLayers: readonly {
  layer: string;
  name: string;
  status: DataStatus;
  statusLabel?: string;
  summary: string;
  details: readonly string[];
  icon: typeof Layers;
}[] = [
  {
    layer: "L1",
    name: "基础模型层",
    status: "planned",
    summary:
      "规划接入经课题组与技术团队确认的多模态理解与文本生成大模型服务；未确认合作与未实际部署的模型严禁标注为已上线。",
    details: [
      "模型名称、版本号与服务商：待技术团队核实确认",
      "调用方式：二期统一经服务端代理调用，前端不保存任何 API Key",
      "输出约束：模型输出与专家审核结论及客观算法结果分开存储与展示",
    ],
    icon: Cpu,
  },
  {
    layer: "L2",
    name: "专业数据层",
    status: "demo",
    statusLabel: "结构已就绪 · 演示数据（非真实研究结果）",
    summary:
      "以 7 张结构化静态 JSON 表（Concepts / Glyphs / Mappings / SubjectiveRatings / ObjectiveMetrics / ComplexityMetrics / Sources）为全站唯一可信数据源。",
    details: [
      "构建期自动运行 Zod Schema 与红线校验脚本（npm run validate:data）",
      "硬性拦截 0 替代 null、缺失来源、疑似儿童 PII 字段与跨口径合分",
      "图像资产按 {conceptId}_{scriptSystem}_{variant}_{version} 稳定命名并支持 basePath",
    ],
    icon: Database,
  },
  {
    layer: "L3",
    name: "专业分析与评价工具层",
    status: "planned",
    summary:
      "承载计算机视觉/拓扑客观象似性计算、视觉复杂度子指标提取及实验室审核的儿童学习任务评价规则引擎。",
    details: [
      "CV / 拓扑客观象似性计算服务：功能规划中（待接入）",
      "视觉复杂度多子指标提取服务：功能规划中（待接入）",
      "儿童学习任务正式计分与常模规则：待实验室专业审定后启用",
    ],
    icon: Wrench,
  },
  {
    layer: "L4",
    name: "智能应用与适配层",
    status: "simulated",
    statusLabel: "一期闭环可运行 · 模拟演示（预置结果）",
    summary:
      "覆盖资源特征分析、情境化活动设计、匿名儿童学习任务演示与学习表现报告四步闭环，统一经由 lib/adapters/ai-adapter.ts 解耦。",
    details: [
      `当前适配器运行模式：mode = "${CURRENT_SERVICE_MODE}"（本地静态数据 + 预置规则模板）`,
      "二期切换真实模型或视觉 API 时，仅需替换适配器内部实现，页面组件零重写",
      "预留失败回退策略：若未来外部服务异常，友好提示并回退至预置内容，不伪装成功",
    ],
    icon: Layers,
  },
];

const adapterInterfaces = [
  {
    fn: "analyzeResource()",
    purpose: "图像与资源特征分析",
    input: "resourceId、可选 imageId、三类静态指标记录",
    output: "跨符号覆盖摘要、三类独立指标读取状态、教学观察提示",
    phase1: "读取静态 JSON + 预置说明模板（mode = demo）",
    phase2: "服务端调用 CV/拓扑算法与多模态视觉分析 API",
  },
  {
    fn: "designActivity()",
    purpose: "情境化教育活动生成",
    input: "resourceId、年龄段（3–7 岁）、场景（学校/家庭/社会）、时长、学习目标",
    output: "活动目标、材料、步骤、引导语、可观察行为要点与评价衔接",
    phase1: "匹配审核口径预置活动模板（显式标注预置演示方案）",
    phase2: "结合知识检索与经确认的文本生成模型生成草案并经教师审核",
  },
  {
    fn: "runLearningTask()",
    purpose: "匿名学习任务交互与反馈",
    input: "匿名 sessionId、conceptId、taskId、用户选项",
    output: "温和演示反馈、可观察要点与匿名临时会话记录",
    phase1: "前端预置规则演示（零 PII、无外部上传）",
    phase2: "在完成伦理审查与授权后接入实验室审定任务规则",
  },
  {
    fn: "evaluateLearning()",
    purpose: "学习过程汇总与前后测结构计算",
    input: "匿名 sessionId、conceptId、作答记录列表",
    output: "前/中/后测原始记录汇总、标准化分空位（null）与示例维度状态",
    phase1: "基于本次演示轨迹或预置样例汇总结构（不编造常模分数）",
    phase2: "接入实验室验证后的计分与评价规则",
  },
  {
    fn: "generateReport()",
    purpose: "结构化学习表现报告生成",
    input: "conceptId、evaluateLearning() 结果、年龄段与场景参数",
    output: "前后测对比结构、教育支持建议与回环跳转入口",
    phase1: "本地模板生成模拟报告（严禁输出临床诊断）",
    phase2: "经服务端模型辅助润色教育支持建议并记录模型版本与调用时间",
  },
] as const;

const governanceGuardrails = [
  "密钥零暴露：API 密钥严禁写入前端代码、浏览器存储或 Git 仓库，二期必须通过服务端环境变量与代理接口调用。",
  "来源可追溯：接入真实 AI 时须记录模型名称、版本号、调用时间与结果来源，且不得将预置结果伪装为 AI 实时输出。",
  "专家审核优先：AI 生成的古文字释义或活动内容不得自动覆盖实验室原始测评数据与专家审核结果。",
  "客观与生成分离：计算机视觉/拓扑客观指标与大语言模型解释性文字分开存储、分开展示，互不混淆。",
  "失败优雅降级：外部 API 超时或报错时向用户给出明确提示，并允许回退查看静态数据摘要或预置演示方案。",
  "静态部署兼容：一期基于 Next.js App Router 静态导出（output: export），零后端依赖即可部署于 GitHub Pages 与 Cloudflare Pages。",
] as const;

export default function ModelPage() {
  return (
    <PageShell
      title="模型与技术"
      description="展示平台四层技术架构、AI 适配器隔离设计（lib/adapters/ai-adapter.ts）以及二期接入真实大模型与视觉算法服务的工程规范与边界。"
      status="planned"
    >
      {/* 1. 总体四层架构 */}
      <section aria-labelledby="arch-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="arch-heading" className="text-xl font-bold text-indigo-ink">
              总体四层技术架构
            </h2>
            <p className="mt-1 text-sm text-secondary">
              如实呈现各技术层次当前建设状态：数据校验与前端闭环原型已就绪，基础模型与视觉算法服务处于规划待接入状态。
            </p>
          </div>
          <span className="font-mono text-xs text-secondary">
            Next.js App Router · TypeScript · Tailwind CSS · Recharts · Zod
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {architectureLayers.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.layer} className="panel flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-control bg-indigo-tint font-mono text-xs font-bold text-indigo-ink">
                        {item.layer}
                      </span>
                      <h3 className="text-lg font-semibold text-indigo-ink">{item.name}</h3>
                    </div>
                    <Icon size={18} className="text-accent" aria-hidden />
                  </div>
                  <StatusBadge status={item.status} label={item.statusLabel} />
                  <p className="text-sm leading-relaxed text-ink">{item.summary}</p>
                  <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-secondary">
                    {item.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 2. 五大标准适配接口表 */}
      <section aria-labelledby="adapter-heading" className="panel space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-rule pb-3">
          <div>
            <h2 id="adapter-heading" className="text-lg font-semibold text-indigo-ink">
              AI 适配器隔离接口清单（lib/adapters/ai-adapter.ts）
            </h2>
            <p className="mt-1 text-xs text-secondary">
              页面交互层仅依赖以下 5 个标准异步接口；第一版统一以{" "}
              <code className="font-mono">mode = &quot;demo&quot;</code> 运行，二期无缝切换真实服务而不重写页面。
            </p>
          </div>
          <Link href="/application/" className="text-link inline-flex items-center gap-1 text-xs font-semibold">
            在应用体验中查看接口运行效果
            <ArrowRight size={13} aria-hidden />
          </Link>
        </div>

        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">接口名称</th>
                <th scope="col">能力定位</th>
                <th scope="col">标准输入</th>
                <th scope="col">标准输出</th>
                <th scope="col">第一版实现（当前）</th>
                <th scope="col">二期接入规划</th>
              </tr>
            </thead>
            <tbody>
              {adapterInterfaces.map((row) => (
                <tr key={row.fn}>
                  <td className="font-mono text-xs font-semibold text-indigo-ink">{row.fn}</td>
                  <td className="font-medium text-indigo-ink">{row.purpose}</td>
                  <td>{row.input}</td>
                  <td>{row.output}</td>
                  <td>{row.phase1}</td>
                  <td className="text-secondary">{row.phase2}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. 二期服务接入不可点击占位区（按拍板第 10 条） */}
      <section
        aria-labelledby="planned-services-heading"
        className="panel border-dashed bg-neutral-tint/45 space-y-4 text-secondary"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Lock size={17} aria-hidden />
            <h2 id="planned-services-heading" className="text-base font-semibold text-ink">
              图片上传、基础模型与视觉算法服务接入配置（二期预留）
            </h2>
          </div>
          <StatusBadge status="planned" />
        </div>

        <p className="text-sm leading-relaxed">
          当前原型部署于纯静态托管环境（GitHub Pages / Cloudflare Pages），未部署任何后端模型推理节点，也不显示未经核实的“已部署基础模型”名称。以下入口为二期技术合作预留位，当前保持置灰不可点击状态：
        </p>

        <div className="grid gap-3 md:grid-cols-3 opacity-80">
          {[
            { title: "多模态基础模型接入", note: "模型名称、版本与服务商待技术团队核实" },
            { title: "CV / 拓扑客观指标计算服务", note: "算法脚本版本与服务端推理接口待接入" },
            { title: "授权图像上传与知识检索", note: "需配合服务端权限、版权审核与隐私治理" },
          ].map((slot) => (
            <div
              key={slot.title}
              className="flex flex-col justify-between gap-3 rounded-control border border-dashed border-rule bg-paper/75 p-4"
            >
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-ink">{slot.title}</h3>
                <p className="text-xs text-secondary">{slot.note}</p>
              </div>
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="inline-flex w-fit cursor-not-allowed items-center gap-1.5 rounded-control border border-rule bg-neutral-tint px-3 py-1.5 text-xs font-semibold text-secondary"
              >
                <Lock size={12} aria-hidden />
                功能规划中（待接入）
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 4. 二期接入安全与学术治理约束 */}
      <section
        aria-labelledby="tech-guardrails-heading"
        className="panel border-indigo-ink/20 bg-indigo-tint/45 space-y-3"
      >
        <div className="flex items-center gap-2">
          <ShieldCheck size={18} className="text-indigo-ink" aria-hidden />
          <h2 id="tech-guardrails-heading" className="text-lg font-semibold text-indigo-ink">
            真实 AI 接入安全与学术治理要求
          </h2>
        </div>
        <ul className="grid gap-2.5 text-sm text-ink md:grid-cols-2">
          {governanceGuardrails.map((item) => (
            <li key={item} className="rounded-control border border-rule bg-panel px-3.5 py-2.5 text-xs leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
