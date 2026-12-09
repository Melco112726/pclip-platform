import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Building2,
  ClipboardCheck,
  Compass,
  Cpu,
  Eye,
  Home,
  Layers,
  School,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { ReviewBadge, StatusBadge } from "@/components/status/status";
import { getAllResourceSummaries, getPlatformStats } from "@/lib/data";
import { labName, resourceHref, siteName } from "@/lib/routes";

const workflowSteps = [
  {
    step: "01",
    title: "符号资源特征",
    description:
      "以同一现实概念关联实物图、甲骨文、东巴文与简体汉字，分别记录客观象似性（CV / 拓扑）与视觉复杂度原始指标。",
    href: "/resources/",
    cta: "浏览资源对照",
    icon: Layers,
  },
  {
    step: "02",
    title: "儿童感知与理解",
    description:
      "按原研究量表与年龄组独立呈现幼儿主观象似性评分，保留均值、离散指标与样本量，不跨口径合并。",
    href: "/metrics/subjective-similarity/",
    cta: "查看主观指标",
    icon: Eye,
  },
  {
    step: "03",
    title: "情境化学习活动",
    description:
      "依据资源特征、儿童年龄段（3–7 岁）及学校/家庭/社会教育场景，组织结构化活动目标、步骤与引导语。",
    href: "/application/activity-design/",
    cta: "体验活动设计",
    icon: Compass,
  },
  {
    step: "04",
    title: "学习表现评价",
    description:
      "通过匿名示范任务呈现前测、过程与后测结构及教育支持建议，为下一轮资源筛选与活动设计提供依据。",
    href: "/application/learning-report/",
    cta: "查看评价结构",
    icon: ClipboardCheck,
  },
] as const;

const capabilityCards = [
  {
    title: "专业资源库与四图对照",
    description:
      "按概念检索与筛选文字系统、指标类别和数据状态；详情页并列展示实物图、甲骨文、东巴文、简体汉字并支持放大查验来源。",
    href: "/resources/",
    cta: "进入专业资源库",
    tag: "展示层 · 静态数据",
    icon: BookOpen,
  },
  {
    title: "三类原始指标独立可视化",
    description:
      "主观象似性、客观象似性（CV/拓扑）、视觉复杂度分栏独立绘图并附同步可读数据表与口径说明卡，严守缺失值不写 0。",
    href: "/metrics/",
    cta: "进入指标体系",
    tag: "展示层 · 独立口径",
    icon: BarChart3,
  },
  {
    title: "智能应用体验闭环",
    description:
      "从示范概念出发，完整走通资源特征分析、情境化活动设计、匿名儿童学习任务演示与学习表现报告，区分真实与模拟状态。",
    href: "/application/",
    cta: "进入应用体验",
    tag: "应用层 · 预置演示",
    icon: Sparkles,
  },
  {
    title: "模型架构与测试验证",
    description:
      "说明总体四层技术架构、二期 AI 服务适配接口以及领域基准测试与对照测试方案，未开展项如实标注状态。",
    href: "/model/",
    cta: "查看模型与技术",
    secondaryHref: "/evaluation/",
    secondaryCta: "查看测试案例",
    tag: "技术与验证",
    icon: Cpu,
  },
] as const;

const scenarioCards = [
  {
    title: "学校（幼儿园）",
    description:
      "面向 3–7 岁小班、中班、大班及幼小衔接集体教学与区域活动，支持教师围绕概念对照与符号形态特征设计语言与文化探索课。",
    icon: School,
  },
  {
    title: "家庭",
    description:
      "面向亲子共读与生活化识读情境，提供可操作的观察引导语与轻量互动任务，避免学科化机械记忆。",
    icon: Home,
  },
  {
    title: "社会（博物馆）",
    description:
      "面向博物馆研学与公共文化展陈场景，辅助策划实物文物与多文字系统的趣味对照探索体验。",
    icon: Building2,
  },
] as const;

export default function HomePage() {
  const stats = getPlatformStats();
  const summaries = getAllResourceSummaries();

  return (
    <div className="site-container space-y-12 py-10 md:space-y-16 md:py-14">
      {/* 1. 首屏：项目定位与快速示范通道 */}
      <section className="panel grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.95fr)] lg:items-start">
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-sm font-semibold tracking-wide text-accent">
              {labName} · PCLIP
            </span>
            <StatusBadge status="demo" />
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight text-indigo-ink md:text-4xl">
              {siteName}
            </h1>
            <p className="text-base leading-relaxed text-ink">
              以现实对象及同一概念下的<strong>实物图、甲骨文、东巴文、简体汉字</strong>
              跨符号对照为入口，整合<strong>幼儿主观象似性</strong>、
              <strong>客观象似性（计算机视觉 / 拓扑）</strong>与
              <strong>视觉复杂度</strong>三类独立指标，探索「符号资源特征 → 儿童感知与理解 → 情境化学习 → 学习表现评价」的专业研究与教育应用流程。
            </p>
            <p className="text-sm text-secondary">
              当前为 V1.0 演示原型：实验室正式研究数据仍在整理核验中，站内 3 条示范概念均明确挂牌演示模板，所有未提供的研究字段保持{" "}
              <code className="font-mono">null</code> 并显示「暂无数据」。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link href="/resources/" className="btn-primary">
              浏览专业资源库
              <ArrowRight size={16} aria-hidden />
            </Link>
            <Link href="/application/" className="btn-secondary">
              进入智能应用体验
            </Link>
            <Link href={resourceHref("DEMO_A")} className="text-link px-1 text-sm font-medium">
              直接查看示范概念 A 四图对照
            </Link>
          </div>
        </div>

        {/* 右侧：一期示范概念速览卡 */}
        <aside
          aria-label="一期示范概念速览"
          className="rounded-panel border border-rule bg-paper p-4 md:p-5"
        >
          <div className="mb-3 flex items-center justify-between gap-2 border-b border-rule pb-2.5">
            <h2 className="text-base font-semibold text-indigo-ink">一期示范样例入口</h2>
            <span className="font-mono text-xs text-secondary">{summaries.length} 条模板</span>
          </div>
          <ul className="space-y-3">
            {summaries.map((item) => {
              const roleNote =
                item.concept.conceptId === "DEMO_A"
                  ? "四图齐全 · 三类指标模板完备（含图表示意预览）"
                  : item.concept.conceptId === "DEMO_B"
                    ? "缺东巴文图与客观指标 · 用于验证 null 空态展示"
                    : "四图占位 · 标注待专家审核状态";

              return (
                <li
                  key={item.concept.conceptId}
                  className="rounded-control border border-rule bg-panel p-3 transition-colors hover:border-accent"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href={resourceHref(item.concept.conceptId)}
                      className="text-link text-sm font-semibold"
                    >
                      {item.concept.conceptName}
                    </Link>
                    <span className="font-mono text-xs text-secondary">
                      {item.concept.conceptId}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-secondary">{roleNote}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                    <span className="chip text-xs">
                      图像 {item.completeness.imageSlotsFilled}/{item.completeness.imageSlotsTotal}
                    </span>
                    <span className="chip text-xs">
                      指标模板 {item.completeness.indicatorSlotsPresent}/{item.completeness.indicatorSlotsTotal}
                    </span>
                    {item.concept.expertReviewStatus && (
                      <ReviewBadge status={item.concept.expertReviewStatus} />
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </aside>
      </section>

      {/* 2. 核心逻辑四步流程图 */}
      <section aria-labelledby="workflow-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <h2 id="workflow-heading" className="text-2xl font-bold text-indigo-ink">
              核心研究与应用逻辑
            </h2>
            <p className="text-sm text-secondary">
              围绕「符号资源特征 — 儿童感知与理解 — 情境化学习 — 学习表现评价」构建闭环研究路径。
            </p>
          </div>
          <Link href="/application/" className="text-link text-sm font-medium">
            体验完整演示闭环 →
          </Link>
        </div>

        <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {workflowSteps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <li key={item.step} className="relative flex flex-col">
                <div className="panel flex h-full flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-control bg-indigo-tint font-mono text-xs font-bold text-indigo-ink">
                        {item.step}
                      </span>
                      <Icon size={18} className="text-accent" aria-hidden />
                    </div>
                    <h3 className="text-lg font-semibold text-indigo-ink">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-secondary">{item.description}</p>
                  </div>
                  <div className="border-t border-rule pt-3">
                    <Link href={item.href} className="text-link inline-flex items-center gap-1 text-sm font-medium">
                      {item.cta}
                      <ArrowRight size={14} aria-hidden />
                    </Link>
                  </div>
                </div>
                {idx < workflowSteps.length - 1 && (
                  <div
                    aria-hidden
                    className="pointer-events-none hidden xl:flex xl:items-center xl:justify-center xl:absolute xl:-right-3 xl:top-1/2 xl:z-10 xl:h-6 xl:w-6 xl:-translate-y-1/2 xl:rounded-full xl:border xl:border-rule xl:bg-panel xl:text-secondary"
                  >
                    <ArrowRight size={13} />
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        <p className="rounded-control border border-rule bg-indigo-tint/70 px-4 py-2.5 text-sm text-indigo-ink">
          <strong>回环机制：</strong>
          第 04 步形成的匿名学习表现结构与教育支持建议，可回跳至第 01 步资源特征对照与第 03 步活动设计，用于优化下一轮教学活动。
        </p>
      </section>

      {/* 3. 专业数据概览（仅显示核实统计值；无真实数据时明确标示整理中） */}
      <section aria-labelledby="stats-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 id="stats-heading" className="text-2xl font-bold text-indigo-ink">
                专业数据概览
              </h2>
              {stats.hasVerifiedResearchData ? (
                <StatusBadge status="real" />
              ) : (
                <StatusBadge status="demo" label="正式数据整理中 · 当前展示模板统计" />
              )}
            </div>
            <p className="text-sm text-secondary">
              全站统计直接读取经规则校验的静态数据层（<code className="font-mono">data/</code>），严禁混报演示模板与真实研究样本量。
            </p>
          </div>
          <Link href="/metrics/" className="text-link text-sm font-medium">
            查看三类指标口径与覆盖情况 →
          </Link>
        </div>

        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="panel space-y-2">
            <dt className="text-sm font-semibold text-secondary">核实研究概念数</dt>
            <dd className="text-2xl font-bold text-indigo-ink">
              {stats.verifiedConceptCount > 0 ? `${stats.verifiedConceptCount} 条` : "数据整理中"}
            </dd>
            <p className="text-xs leading-relaxed text-secondary">
              当前内置演示模板 <strong className="text-ink">{stats.demoConceptCount}</strong> 条（含{" "}
              {stats.pendingReviewConceptCount} 条待专家审核）。
            </p>
          </div>

          <div className="panel space-y-2">
            <dt className="text-sm font-semibold text-secondary">跨符号对照图像</dt>
            <dd className="text-2xl font-bold text-indigo-ink">
              {stats.verifiedImageCount > 0
                ? `${stats.verifiedImageCount} 张`
                : `${stats.scriptSystemCount} 类对照`}
            </dd>
            <p className="text-xs leading-relaxed text-secondary">
              覆盖实物图、甲骨文、东巴文、简体字；现含{" "}
              <strong className="text-ink">{stats.demoImageCount}</strong> 张占位示意图与{" "}
              <strong className="text-ink">{stats.missingImageSlotCount}</strong> 处缺图空态样例。
            </p>
          </div>

          <div className="panel space-y-2">
            <dt className="text-sm font-semibold text-secondary">独立指标类别</dt>
            <dd className="text-2xl font-bold text-indigo-ink">
              {stats.indicatorCategoryCount} 类独立体系
            </dd>
            <p className="text-xs leading-relaxed text-secondary">
              主观象似性、客观象似性（CV/拓扑）、视觉复杂度各自独立建表与出图，不合并总分。
            </p>
          </div>

          <div className="panel space-y-2">
            <dt className="text-sm font-semibold text-secondary">评分与指标数据覆盖</dt>
            <dd className="text-2xl font-bold text-indigo-ink">
              {stats.hasVerifiedResearchData ? "已接入实测" : "暂无实测值"}
            </dd>
            <p className="text-xs leading-relaxed text-secondary">
              当前模板记录：主观 {stats.metricRecordCounts.subjective.total} 条 · 客观{" "}
              {stats.metricRecordCounts.objective.total} 条 · 复杂度{" "}
              {stats.metricRecordCounts.complexity.total} 条（研究数值保留{" "}
              <code className="font-mono">null</code>）。
            </p>
          </div>
        </dl>
      </section>

      {/* 4. 核心能力与平台模块入口 */}
      <section aria-labelledby="capabilities-heading" className="space-y-5">
        <div className="space-y-1">
          <h2 id="capabilities-heading" className="text-2xl font-bold text-indigo-ink">
            核心能力与功能模块
          </h2>
          <p className="text-sm text-secondary">
            专业展示模块与应用交互演示同站融合，评审专家与教师可直接点击进入体验。
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {capabilityCards.map((card) => {
            const Icon = card.icon;
            return (
              <article key={card.title} className="panel flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="chip text-xs text-accent">{card.tag}</span>
                    <Icon size={18} className="text-indigo-ink" aria-hidden />
                  </div>
                  <h3 className="text-lg font-semibold text-indigo-ink">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-secondary">{card.description}</p>
                </div>
                <div className="flex flex-wrap items-center gap-4 border-t border-rule pt-3">
                  <Link href={card.href} className="text-link inline-flex items-center gap-1 text-sm font-semibold">
                    {card.cta}
                    <ArrowRight size={14} aria-hidden />
                  </Link>
                  {"secondaryHref" in card && card.secondaryHref && (
                    <Link
                      href={card.secondaryHref}
                      className="text-link inline-flex items-center gap-1 text-sm font-medium"
                    >
                      {card.secondaryCta}
                      <ArrowRight size={14} aria-hidden />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. 应用场景（学校 / 家庭 / 社会） */}
      <section aria-labelledby="scenarios-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <h2 id="scenarios-heading" className="text-2xl font-bold text-indigo-ink">
              面向三类儿童教育场景
            </h2>
            <p className="text-sm text-secondary">
              覆盖学校、家庭与社会公共文化教育场景；真实合作案例经授权核实后再行公开。
            </p>
          </div>
          <Link href="/cases/" className="text-link text-sm font-medium">
            查看应用案例说明 →
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {scenarioCards.map((scene) => {
            const Icon = scene.icon;
            return (
              <article key={scene.title} className="panel space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Icon size={18} className="text-accent" aria-hidden />
                    <h3 className="text-base font-semibold text-indigo-ink">{scene.title}</h3>
                  </div>
                  <StatusBadge status="planned" label="真实案例规划中" />
                </div>
                <p className="text-sm leading-relaxed text-secondary">{scene.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* 6. 数据真实性、专业口径与隐私声明 */}
      <section
        aria-labelledby="governance-heading"
        className="panel border-indigo-ink/20 bg-indigo-tint/45 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ShieldCheck size={20} className="text-indigo-ink" aria-hidden />
            <h2 id="governance-heading" className="text-lg font-semibold text-indigo-ink">
              数据真实性、学术口径与儿童隐私声明
            </h2>
          </div>
          <Link href="/about/#data-and-privacy" className="text-link text-sm font-semibold">
            阅读完整声明 →
          </Link>
        </div>
        <ul className="grid gap-3 text-sm text-ink md:grid-cols-2">
          <li className="rounded-control border border-rule bg-panel px-3.5 py-2.5">
            <strong>严格标注真实性：</strong>
            全站区分「真实数据」「专家整理」「演示数据」「模拟演示」与「功能规划中」，绝不以占位模板冒充研究结果。
          </li>
          <li className="rounded-control border border-rule bg-panel px-3.5 py-2.5">
            <strong>概念对应非历史演变：</strong>
            甲骨文、东巴文与简体汉字按同一概念/对象下的跨符号对照呈现，除非专业资料明确支持，不作历史演变谱系解读。
          </li>
          <li className="rounded-control border border-rule bg-panel px-3.5 py-2.5">
            <strong>指标独立、缺失不补 0：</strong>
            三类指标保留原始口径与版本、各自独立建图；缺失字段统一存 <code className="font-mono">null</code>、显示「暂无数据」。
          </li>
          <li className="rounded-control border border-rule bg-panel px-3.5 py-2.5">
            <strong>儿童隐私与伦理边界：</strong>
            公开演示不采集儿童姓名、照片、学校班级或可识别记录；学习报告仅提供教育支持建议，不作临床诊断判断。
          </li>
        </ul>
      </section>
    </div>
  );
}
