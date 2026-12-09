import {
  ArrowRight,
  ClipboardList,
  Compass,
  FileBarChart2,
  Gamepad2,
  Layers,
  ShieldCheck,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { ReviewBadge, StatusBadge } from "@/components/status/status";
import { getAllResourceSummaries } from "@/lib/data";
import { applicationPages, resourceHref } from "@/lib/routes";

export const metadata: Metadata = {
  title: "应用体验",
  description: "从示范概念出发，完整体验资源特征分析、情境化活动设计、匿名儿童学习任务演示与学习表现报告闭环。",
};

const stepMeta = [
  {
    step: "01",
    href: applicationPages[0].href,
    title: applicationPages[0].label,
    summary:
      "选择已有示范概念，读取静态 JSON 库中三类独立指标与图像覆盖状态，生成预置特征摘要并展示二期视觉算法待接入占位。",
    adapterFn: "analyzeResource()",
    realPart: "概念、四图占位资产与三类指标模板记录（来自 data/）",
    demoPart: "特征说明与教学观察摘要（预置模板）；图片上传与视觉算法置灰待接入",
    status: "simulated" as const,
    icon: Layers,
  },
  {
    step: "02",
    href: applicationPages[1].href,
    title: applicationPages[1].label,
    summary:
      "配置目标年龄段（3–7 岁四段）、教育场景（学校 / 家庭 / 社会）、时长与学习目标，匹配并输出完整结构化活动方案。",
    adapterFn: "designActivity()",
    realPart: "选定概念信息与文字系统覆盖状态（来自 data/）",
    demoPart: "活动目标、材料、步骤、引导语与可观察行为要点（预置演示方案）",
    status: "simulated" as const,
    icon: Compass,
  },
  {
    step: "03",
    href: applicationPages[2].href,
    title: applicationPages[2].label,
    summary:
      "自动生成匿名演示编号，完成 4 道交互示范题（符号匹配、形态观察、跨符号辨认、情境迁移），记录于本地临时会话。",
    adapterFn: "runLearningTask()",
    realPart: "概念与符号刺激占位图（来自 public/assets/）",
    demoPart: "前端规则交互反馈与匿名临时会话记录（不采集任何儿童个人信息）",
    status: "simulated" as const,
    icon: Gamepad2,
  },
  {
    step: "04",
    href: applicationPages[3].href,
    title: applicationPages[3].label,
    summary:
      "读取匿名会话记录或一键载入预置演示报告，呈现前/中/后测示意对比、示例维度结构与教育支持建议，支持一键回跳闭环。",
    adapterFn: "evaluateLearning() / generateReport()",
    realPart: "当前浏览会话的匿名答题记录（标准化分数为 null，待实验室审定）",
    demoPart: "前/中/后测示意结构与下一轮教育支持建议（严禁输出临床诊断）",
    status: "simulated" as const,
    icon: FileBarChart2,
  },
] as const;

export default function ApplicationPage() {
  const summaries = getAllResourceSummaries();
  const primaryDemo = summaries.find((s) => s.concept.conceptId === "DEMO_A") ?? summaries[0];

  return (
    <PageShell
      title="智能应用体验"
      description="围绕示范概念完整演示「资源特征分析 → 情境化教育活动设计 → 匿名儿童学习任务演示 → 学习表现报告」应用闭环。所有 AI 服务统一经由 lib/adapters/ai-adapter.ts 隔离，一期以 mode = demo 稳定运行。"
      status="simulated"
    >
      {/* 1. 推荐完整示范入口 */}
      {primaryDemo && (
        <section
          aria-labelledby="featured-demo-heading"
          className="panel border-accent/35 bg-accent-tint/30 space-y-4"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip chip-active text-xs">推荐完整闭环示范概念</span>
                <StatusBadge status={primaryDemo.concept.dataStatus} />
              </div>
              <h2 id="featured-demo-heading" className="text-xl font-bold text-indigo-ink">
                {primaryDemo.concept.conceptName}（{primaryDemo.concept.conceptId}）
              </h2>
              <p className="max-w-3xl text-sm text-ink">
                该示范概念具备四类符号占位图（实物图、甲骨文、东巴文、简体字）与三类独立指标模板结构，适合评审专家与教师无需配置环境、无需登录，一键走通全流程体验。
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href={`/application/resource-analysis/?concept=${encodeURIComponent(primaryDemo.concept.conceptId)}`}
                className="btn-primary"
              >
                从示范概念 A 开始闭环体验
                <ArrowRight size={16} aria-hidden />
              </Link>
              <Link href={resourceHref(primaryDemo.concept.conceptId)} className="btn-secondary">
                先看四图对照详情
              </Link>
            </div>
          </div>

          {/* 3 个示范概念快速选择 */}
          <div className="grid gap-3 border-t border-rule pt-4 md:grid-cols-3">
            {summaries.map((item) => {
              const roleHint =
                item.concept.conceptId === "DEMO_A"
                  ? "四图齐全 · 三类指标结构完备"
                  : item.concept.conceptId === "DEMO_B"
                    ? "缺东巴文与客观指标 · 验证空态降级"
                    : "标注待专家审核 · 验证审核态标识";
              return (
                <div
                  key={item.concept.conceptId}
                  className="flex flex-col justify-between gap-2.5 rounded-control border border-rule bg-panel p-3.5"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-indigo-ink">{item.concept.conceptName}</span>
                      <span className="font-mono text-xs text-secondary">{item.concept.conceptId}</span>
                    </div>
                    <p className="text-xs text-secondary">{roleHint}</p>
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="chip text-xs">
                        图像 {item.completeness.imageSlotsFilled}/{item.completeness.imageSlotsTotal}
                      </span>
                      {item.concept.expertReviewStatus && (
                        <ReviewBadge status={item.concept.expertReviewStatus} />
                      )}
                    </div>
                  </div>
                  <Link
                    href={`/application/resource-analysis/?concept=${encodeURIComponent(item.concept.conceptId)}`}
                    className="text-link inline-flex items-center gap-1 text-xs font-semibold"
                  >
                    以此概念进入资源分析
                    <ArrowRight size={13} aria-hidden />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 2. 四步闭环入口卡片 */}
      <section aria-labelledby="loop-steps-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="loop-steps-heading" className="text-xl font-bold text-indigo-ink">
              端到端应用体验四步流程
            </h2>
            <p className="mt-1 text-sm text-secondary">
              可按顺序逐步体验，也可直接点击任意子页面进入；第 04 步报告页支持一键回跳第 01、02 步形成教学优化闭环。
            </p>
          </div>
          <span className="font-mono text-xs text-secondary">
            适配层模式：lib/adapters/ai-adapter.ts (mode = &quot;demo&quot;)
          </span>
        </div>

        <ol className="grid gap-4 md:grid-cols-2">
          {stepMeta.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.step} className="panel flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-control bg-indigo-tint font-mono text-xs font-bold text-indigo-ink">
                        {item.step}
                      </span>
                      <h3 className="text-lg font-semibold text-indigo-ink">{item.title}</h3>
                    </div>
                    <Icon size={18} className="text-accent" aria-hidden />
                  </div>
                  <p className="text-sm leading-relaxed text-secondary">{item.summary}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={item.status} />
                    <code className="rounded-control bg-indigo-tint px-2 py-0.5 font-mono text-xs text-indigo-ink">
                      {item.adapterFn}
                    </code>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-rule pt-3">
                  <Link href={item.href} className="btn-secondary px-3.5 py-1.5 text-sm">
                    进入该步骤
                    <ArrowRight size={14} aria-hidden />
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* 3. 真实数据与模拟演示边界对照表 */}
      <section aria-labelledby="boundary-table-heading" className="panel space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ClipboardList size={18} className="text-indigo-ink" aria-hidden />
            <h2 id="boundary-table-heading" className="text-lg font-semibold text-indigo-ink">
              各步骤数据来源与模拟演示边界声明
            </h2>
          </div>
          <span className="chip text-xs text-secondary">绝不以预置结果冒充真实 AI 或真实研究数据</span>
        </div>

        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">环节</th>
                <th scope="col">适配器接口</th>
                <th scope="col">静态数据 / 实际交互来源</th>
                <th scope="col">一期模拟演示 / 规划占位范围</th>
              </tr>
            </thead>
            <tbody>
              {stepMeta.map((row) => (
                <tr key={row.step}>
                  <td className="font-semibold text-indigo-ink">
                    {row.step}. {row.title}
                  </td>
                  <td className="font-mono text-xs text-indigo-ink">{row.adapterFn}</td>
                  <td>{row.realPart}</td>
                  <td>{row.demoPart}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-start gap-2.5 rounded-control border border-indigo-ink/20 bg-indigo-tint/55 p-3.5 text-sm text-indigo-ink">
          <ShieldCheck size={18} className="mt-0.5 shrink-0" aria-hidden />
          <p>
            <strong>隐私与伦理承诺：</strong>
            应用体验全程采用匿名演示编号，不弹姓名、学校、班级、照片或联系方式输入框，不向任何第三方上传儿童数据；所有学习报告仅提供面向教学的教育支持建议，严禁输出临床诊断或发展障碍判断。
          </p>
        </div>
      </section>
    </PageShell>
  );
}
