import { ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import {
  HomeSpecimenGallery,
  type HomeGalleryConcept,
} from "@/components/home/hero-specimen-gallery";
import { StatusBadge } from "@/components/status/status";
import { getAllResourceSummaries, getPlatformStats, getResource } from "@/lib/data";
import { comparisonSystems, scriptLabels } from "@/lib/data/vocabulary";
import { labName, resourceHref } from "@/lib/routes";

const workflowSteps = [
  {
    step: "01",
    title: "符号资源特征",
    description:
      "以同一现实概念关联实物图、甲骨文、东巴文与简体汉字，独立记录客观象似性（CV / 拓扑）与视觉复杂度。",
    href: "/resources/",
    cta: "浏览资源对照",
  },
  {
    step: "02",
    title: "儿童感知理解",
    description:
      "按原研究量表与年龄组独立呈现幼儿主观象似性评分，保留均值、离散指标与样本量，不跨口径合并。",
    href: "/metrics/subjective-similarity/",
    cta: "查看主观指标",
  },
  {
    step: "03",
    title: "情境学习活动",
    description:
      "依据资源特征、3–7 岁年龄段及学校、家庭、博物馆三类场景，生成结构化活动目标、步骤与教师引导语。",
    href: "/application/activity-design/",
    cta: "体验活动设计",
  },
  {
    step: "04",
    title: "匿名表现评价",
    description:
      "呈现前测、过程与后测结构及教育支持建议，绝不采集儿童个人信息或作出临床诊断判断。",
    href: "/application/learning-report/",
    cta: "查看评价结构",
  },
] as const;

const capabilityCards = [
  {
    title: "专业资源库与四图对照",
    description:
      "按概念检索与筛选文字系统、指标类别和数据状态；详情页并列展示实物图、甲骨文、东巴文、简体汉字并支持放大查验来源。",
    href: "/resources/",
    cta: "进入专业资源库",
    tag: "展示层",
  },
  {
    title: "三类原始指标独立可视化",
    description:
      "主观象似性、客观象似性（CV / 拓扑）、视觉复杂度分栏独立绘图并附同步可读数据表与口径说明卡，严守缺失值不写 0。",
    href: "/metrics/",
    cta: "进入指标体系",
    tag: "独立口径",
  },
  {
    title: "智能应用体验闭环",
    description:
      "从示范概念出发，完整走通资源特征分析、情境化活动设计、匿名儿童学习任务演示与学习表现报告，明确区分真实与模拟状态。",
    href: "/application/",
    cta: "进入应用体验",
    tag: "预置演示",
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
  },
] as const;

const scenarioCards = [
  {
    title: "学校（幼儿园）",
    description:
      "面向 3–7 岁小班、中班、大班及幼小衔接集体教学与区域活动，支持教师围绕概念对照与符号形态特征设计文化探索课。",
  },
  {
    title: "家庭",
    description:
      "面向亲子共读与生活化识读情境，提供可操作的观察引导语与轻量互动任务，避免学科化机械记忆。",
  },
  {
    title: "社会（博物馆）",
    description:
      "面向博物馆研学与公共文化展陈场景，辅助策划实物文物与多文字系统的趣味对照探索体验。",
  },
] as const;

function buildHomeGalleryConcepts(): HomeGalleryConcept[] {
  const summaries = getAllResourceSummaries();
  return summaries.map((summary) => {
    const id = summary.concept.conceptId;
    const detail = getResource(id);
    const isDemoA = id === "DEMO_A";
    const isDemoB = id === "DEMO_B";

    const slots = comparisonSystems.map((system, index) => {
      const indexLabel = String(index + 1).padStart(2, "0");
      if (system === "object") {
        const img = detail?.concept.objectImages?.[0] ?? null;
        return {
          system,
          label: scriptLabels[system],
          indexLabel,
          imageSrc: img?.src ?? null,
          imageAlt: img?.alt ?? `${scriptLabels[system]}，${id}`,
          imageId: img?.imageId ?? null,
          caption: isDemoA ? "视觉排版示例（非真实研究结果）" : "矢量占位示意图",
          detailNote: isDemoA
            ? "「马」实物视觉排版示例，正式数据核验完成后将替换为实验室审定原图。"
            : "一期规范矢量占位示意，待实验室补充实物原图。",
        };
      }

      const glyph = detail?.glyphs.find((g) => g.scriptSystem === system);
      const img = glyph?.images?.[0] ?? null;

      return {
        system,
        label: scriptLabels[system],
        indexLabel,
        imageSrc: img?.src ?? null,
        imageAlt: img?.alt ?? `${scriptLabels[system]}，${id}`,
        imageId: img?.imageId ?? null,
        caption: !img
          ? "暂无图像 (null)"
          : isDemoA
            ? "视觉排版示例（非真实研究结果）"
            : summary.concept.expertReviewStatus === "pending"
              ? "待专家审核占位"
              : "矢量占位示意图",
        detailNote: !img
          ? "该槽位刻意保留 null 缺图空态，用于验证平台绝不自动补图、绝不以 0 替代缺失值。"
          : isDemoA
            ? `「马」${scriptLabels[system]}视觉排版示例；释义、读音与时期字段均保留 null（待专家提供）。`
            : "一期规范占位示意，释义与专业字段均保持 null。",
      };
    });

    return {
      conceptId: id,
      conceptName: summary.concept.conceptName,
      glyphBadge: isDemoA ? "马" : isDemoB ? "缺" : "审",
      subLabel: isDemoA
        ? "视觉排版示例（非真实研究结果）· 四图与三类指标模板齐全"
        : isDemoB
          ? "缺东巴文图与客观指标 · 验证 null 缺态规范"
          : "标注「待专家审核」· 非实验室学术定稿",
      roleNote: isDemoA
        ? "概念对应说明：同一概念下跨符号并列展示（非历史演变谱系）；点击卡片右下角「+」可展开图录详情。"
        : isDemoB
          ? "DEMO_B 刻意保留东巴文图像与客观指标缺失，验证平台不自动补图、不写 0 的学术红线。"
          : "DEMO_C 整条记录处于「待专家审核」状态，不作为实验室最终学术定稿。",
      reviewStatus: summary.concept.expertReviewStatus,
      slots,
    };
  });
}

export default function HomePage() {
  const stats = getPlatformStats();
  const galleryConcepts = buildHomeGalleryConcepts();

  return (
    <div>
      {/* 1. 漆墨乌木特展首屏（故宫漆墨配色 × iOS 圆润胶囊流韵按钮） */}
      <section className="palace-hero-bg relative overflow-hidden border-b-2 border-[#c5a059]/65 text-[#f6efe2]">
        <div className="palace-grid-lines pointer-events-none absolute inset-0" aria-hidden />
        <div
          aria-hidden
          className="font-kai pointer-events-none absolute -top-6 right-16 hidden select-none text-[240px] leading-none text-[#c5a059]/[0.065] lg:block"
        >
          象
        </div>

        <div className="site-container relative z-10 grid items-center gap-8 py-12 md:grid-cols-[minmax(0,1fr)_auto] md:py-16">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-kai text-base tracking-[0.14em] text-[#c5a059]">
                {labName}
              </span>
              <span className="status-demo-dark">
                <span className="pulse-dot" aria-hidden />
                演示数据（非真实研究结果）
              </span>
            </div>

            <div className="space-y-3.5">
              <h1 className="font-song text-3xl font-bold leading-tight tracking-[0.05em] text-[#faf3e3] drop-shadow-[0_2px_16px_rgba(0,0,0,0.35)] md:text-5xl">
                三千年象形图录与
                <br />
                儿童文化智能研究
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[#f6efe2]/78 md:text-base">
                以同一现实概念贯通<strong>实物图、甲骨文、东巴文与简体汉字</strong>
                ，独立呈现幼儿主观象似性、客观象似性（CV / 拓扑）与视觉复杂度三类研究指标；当前为 V1.0 演示原型，所有未提供的研究字段均保留{" "}
                <code className="font-mono text-[#e2bf78]">null</code> 并显示「暂无数据」。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="/resources/" className="btn-primary">
                入馆浏览资源图录
                <ArrowRight size={15} aria-hidden />
              </Link>
              <Link href="/application/" className="btn-gold-sweep">
                体验教学活动闭环
              </Link>
              <Link
                href={resourceHref("DEMO_A")}
                className="px-2 text-xs font-medium text-[#e2bf78] underline decoration-[#e2bf78]/45 underline-offset-4 transition-opacity hover:opacity-80"
              >
                直达示范概念 A（马）详情
              </Link>
            </div>
          </div>

          <div className="hidden md:flex" aria-hidden>
            <div className="vertical-plaque">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-[6px] bg-gradient-to-br from-[#c23024] to-[#921e15] text-[11px] tracking-normal text-[#faf3e3]">
                展
              </span>
              <span>跨符号象似性特展</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 中部四图对照画廊：Apple / iOS 官网圆润光滑风格 */}
      <HomeSpecimenGallery concepts={galleryConcepts} />

      {/* 3. 暗金毛玻璃圆角 Bento 四步研究闭环 */}
      <section aria-labelledby="workflow-heading" className="palace-dark-band py-12 text-[#f2e9d8] md:py-14">
        <div className="site-container space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 id="workflow-heading" className="font-song text-2xl font-bold tracking-wide text-[#faf3e3]">
                核心研究与应用闭环
              </h2>
              <p className="text-sm text-[#f2e9d8]/68">
                围绕「符号资源特征 → 儿童感知理解 → 情境学习活动 → 匿名表现评价」构建可回环的研究路径。
              </p>
            </div>
            <Link
              href="/application/"
              className="text-xs font-semibold text-[#e2bf78] underline decoration-[#e2bf78]/45 underline-offset-4 hover:opacity-80"
            >
              体验完整演示闭环
            </Link>
          </div>

          <ol className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {workflowSteps.map((item, idx) => (
              <li key={item.step} className="bento-dark-card flex flex-col justify-between gap-4 p-5">
                <div className="space-y-2.5">
                  <span
                    className={
                      idx === 0
                        ? "inline-flex rounded-full bg-[#c23024]/30 px-2.5 py-0.5 text-[11px] font-bold text-[#f8b9b0]"
                        : "inline-flex rounded-full bg-[#c5a059]/18 px-2.5 py-0.5 text-[11px] font-bold text-[#e2bf78]"
                    }
                  >
                    {item.step}
                  </span>
                  <h3 className="text-base font-semibold tracking-tight text-[#faf3e3]">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#f2e9d8]/68">{item.description}</p>
                </div>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#e2bf78] transition-opacity hover:opacity-80"
                >
                  {item.cta}
                  <ArrowRight size={13} aria-hidden />
                </Link>
              </li>
            ))}
          </ol>

          <p className="rounded-2xl border border-[#fff4e0]/10 bg-[#fff8ec]/5 px-4 py-3 text-xs leading-relaxed text-[#f2e9d8]/76">
            <strong className="text-[#faf3e3]">回环机制：</strong>
            第 04 步形成的匿名学习表现结构与教育支持建议，可回跳至第 01 步资源特征对照与第 03 步活动设计，用于优化下一轮教学活动。
          </p>
        </div>
      </section>

      {/* 4. 下半部：暖瓷白数据概览、核心模块、三类场景与学术伦理声明 */}
      <div className="site-container space-y-12 py-12 md:space-y-14 md:py-16">
        {/* 4.1 专业数据概览 */}
        <section aria-labelledby="stats-heading" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 id="stats-heading" className="font-song text-2xl font-bold text-indigo-ink">
                  专业数据概览
                </h2>
                {stats.hasVerifiedResearchData ? (
                  <StatusBadge status="real" />
                ) : (
                  <StatusBadge status="demo" label="正式数据整理中（当前展示模板统计）" />
                )}
              </div>
              <p className="text-sm text-secondary">
                全站统计直接读取经规则校验的静态数据层（<code className="font-mono">data/</code>），严禁混报演示模板与真实研究样本量。
              </p>
            </div>
            <Link href="/metrics/" className="text-link text-sm font-semibold">
              查看三类指标口径与覆盖情况
            </Link>
          </div>

          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="panel space-y-1.5">
              <dt className="text-xs font-semibold text-secondary">核实研究概念数</dt>
              <dd className="text-2xl font-bold tracking-tight text-ink">
                {stats.verifiedConceptCount > 0 ? `${stats.verifiedConceptCount} 条` : "数据整理中"}
              </dd>
              <p className="text-xs leading-relaxed text-secondary">
                内置演示模板 <strong className="text-ink">{stats.demoConceptCount}</strong> 条（含{" "}
                {stats.pendingReviewConceptCount} 条待专家审核）。
              </p>
            </div>

            <div className="panel space-y-1.5">
              <dt className="text-xs font-semibold text-secondary">跨符号对照图像</dt>
              <dd className="text-2xl font-bold tracking-tight text-ink">
                {stats.verifiedImageCount > 0
                  ? `${stats.verifiedImageCount} 张`
                  : `${stats.scriptSystemCount} 类对照`}
              </dd>
              <p className="text-xs leading-relaxed text-secondary">
                覆盖实物、甲骨文、东巴文、简体字；含{" "}
                <strong className="text-ink">{stats.demoImageCount}</strong> 张演示图像与{" "}
                <strong className="text-ink">{stats.missingImageSlotCount}</strong> 处缺图 null 样例。
              </p>
            </div>

            <div className="panel space-y-1.5">
              <dt className="text-xs font-semibold text-secondary">独立指标类别</dt>
              <dd className="text-2xl font-bold tracking-tight text-ink">
                {stats.indicatorCategoryCount} 类独立体系
              </dd>
              <p className="text-xs leading-relaxed text-secondary">
                主观象似性、客观象似性（CV / 拓扑）、视觉复杂度各自独立建表与出图，不合并总分。
              </p>
            </div>

            <div className="panel space-y-1.5">
              <dt className="text-xs font-semibold text-secondary">评分与指标数据覆盖</dt>
              <dd className="text-2xl font-bold tracking-tight text-ink">
                {stats.hasVerifiedResearchData ? "已接入实测" : "暂无实测值"}
              </dd>
              <p className="text-xs leading-relaxed text-secondary">
                模板记录：主观 {stats.metricRecordCounts.subjective.total} 条，客观{" "}
                {stats.metricRecordCounts.objective.total} 条，复杂度{" "}
                {stats.metricRecordCounts.complexity.total} 条（研究数值保留{" "}
                <code className="font-mono">null</code>）。
              </p>
            </div>
          </dl>
        </section>

        {/* 4.2 核心能力与平台模块入口 */}
        <section aria-labelledby="capabilities-heading" className="space-y-5">
          <div className="space-y-1">
            <h2 id="capabilities-heading" className="font-song text-2xl font-bold text-indigo-ink">
              核心能力与功能模块
            </h2>
            <p className="text-sm text-secondary">
              专业展示模块与应用交互演示同站融合，评审专家与教师可直接点击进入体验。
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {capabilityCards.map((card) => (
              <article
                key={card.title}
                className="ios-specimen-card flex flex-col justify-between gap-5 p-6"
              >
                <div className="space-y-2.5">
                  <span className="chip text-xs text-accent">{card.tag}</span>
                  <h3 className="text-lg font-semibold text-ink">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-secondary">{card.description}</p>
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <Link
                    href={card.href}
                    className="text-link inline-flex items-center gap-1 text-sm font-semibold"
                  >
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
            ))}
          </div>
        </section>

        {/* 4.3 应用场景（学校 / 家庭 / 社会） */}
        <section aria-labelledby="scenarios-heading" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <h2 id="scenarios-heading" className="font-song text-2xl font-bold text-indigo-ink">
                面向三类儿童教育场景
              </h2>
              <p className="text-sm text-secondary">
                覆盖学校、家庭与社会公共文化教育场景；真实合作案例经授权核实后再行公开。
              </p>
            </div>
            <Link href="/cases/" className="text-link text-sm font-semibold">
              查看应用案例说明
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {scenarioCards.map((scene) => (
              <article key={scene.title} className="panel space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-ink">{scene.title}</h3>
                  <StatusBadge status="planned" label="真实案例规划中" />
                </div>
                <p className="text-sm leading-relaxed text-secondary">{scene.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 4.4 数据真实性、专业口径与隐私声明 */}
        <section
          aria-labelledby="governance-heading"
          className="panel space-y-4 border-[#c5a059]/30 bg-white"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck size={20} className="text-[#9e241b]" aria-hidden />
              <h2 id="governance-heading" className="font-song text-lg font-bold text-indigo-ink">
                数据真实性、学术口径与儿童隐私声明
              </h2>
            </div>
            <Link href="/about/#data-and-privacy" className="text-link text-sm font-semibold">
              阅读完整声明
            </Link>
          </div>
          <ul className="grid gap-4 text-sm text-ink md:grid-cols-2">
            <li className="border-l-2 border-[#9e241b]/40 pl-3.5">
              <strong>严格标注真实性：</strong>
              全站区分「真实数据」「专家整理」「演示数据」「模拟演示」与「功能规划中」，绝不以占位模板冒充研究结果。
            </li>
            <li className="border-l-2 border-[#c5a059]/60 pl-3.5">
              <strong>概念对应非历史演变：</strong>
              甲骨文、东巴文与简体汉字按同一概念/对象下的跨符号对照呈现，除非专业资料明确支持，不作历史演变谱系解读。
            </li>
            <li className="border-l-2 border-[#186458]/50 pl-3.5">
              <strong>指标独立、缺失不补 0：</strong>
              三类指标保留原始口径与版本、各自独立建图；缺失字段统一存 <code className="font-mono">null</code>、显示「暂无数据」。
            </li>
            <li className="border-l-2 border-[#1d1d1f]/30 pl-3.5">
              <strong>儿童隐私与伦理边界：</strong>
              公开演示不采集儿童姓名、照片、学校班级或可识别记录；学习报告仅提供教育支持建议，不作临床诊断判断。
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
