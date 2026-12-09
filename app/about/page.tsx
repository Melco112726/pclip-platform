import {
  ArrowRight,
  BookOpen,
  Building2,
  Mail,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { MissingValue, StatusBadge } from "@/components/status/status";
import { dataStatusLabels } from "@/lib/data/vocabulary";
import { labName, siteName } from "@/lib/routes";
import type { DataStatus } from "@/types/domain";

export const metadata: Metadata = {
  title: "关于项目",
  description: "介绍儿童文化与脑智实验室建设的象形文字文化教育智能平台（PCLIP）定位、数据真实性标签体系、学术口径与儿童隐私伦理声明。",
};

const statusRules: readonly { status: DataStatus; meaning: string; displayRule: string }[] = [
  {
    status: "real",
    meaning: "实验室已实际采集、计算或审核通过的研究数据",
    displayRule: "正常展示，强制保留来源编号、统计口径、样本量与算法版本",
  },
  {
    status: "expert",
    meaning: "古文字或儿童教育专业人员整理录入、非自动计算的资料",
    displayRule: "明确标注「专家整理」，并保留审核状态与文献出处",
  },
  {
    status: "demo",
    meaning: "第一版在正式数据导入前用于呈现页面与图表结构的规范模板",
    displayRule: "显著标注「演示数据（非真实研究结果）」，研究字段缺失保留 null",
  },
  {
    status: "simulated",
    meaning: "一期未接真实 AI API，由本地预置活动与任务规则生成的演示输出",
    displayRule: "结果顶部固定标注「模拟演示（预置结果）」，不冒充 AI 实时生成",
  },
  {
    status: "planned",
    meaning: "规划在二期接入的真实大模型、视觉算法、基准测试与授权案例",
    displayRule: "标注「功能规划中（待接入）」或「待开展」，相关上传与服务入口置灰不可点击",
  },
];

const sixRedlines = [
  {
    title: "1. 缺失值严禁写 0",
    detail: "所有未提供或待采集的研究数值字段均以 null 存储，页面显示「暂无数据 / 未提供」，绝不以 0 替代。",
  },
  {
    title: "2. 三类指标严格独立",
    detail: "幼儿主观象似性、客观象似性（CV / 拓扑）与视觉复杂度各自独立建表与绘图，不跨年龄组/量表/版本混排，不合成为“教育价值总分”。",
  },
  {
    title: "3. 概念对应 ≠ 历史演变",
    detail: "实物图、甲骨文、东巴文与简体汉字按同一现实对象/概念下的跨符号对照呈现，除非专业资料明确支持，绝不自动写成历史演变谱系。",
  },
  {
    title: "4. 严格区分五类真实性标签",
    detail: "全站透明标注数据与功能来源，绝不把预置演示模板包装成真实研究结果或真实大模型输出。",
  },
  {
    title: "5. 儿童隐私与非诊断伦理边界",
    detail: "公开版不采集儿童姓名、照片、学校班级、录音或联系方式；学习报告仅给出面向教学的教育支持建议，绝不输出临床诊断或发展障碍判断。",
  },
  {
    title: "6. 静态部署与密钥零暴露",
    detail: "一期纯静态导出，支持 GitHub Pages 与 Cloudflare Pages，前端代码与静态产物中严禁出现任何 API 密钥或儿童原始记录。",
  },
] as const;

export default function AboutPage() {
  return (
    <PageShell
      title="关于项目"
      description={`${siteName}（Pictographic Culture & Learning Intelligence Platform，简称 PCLIP）由${labName}建设，面向象形文字文化资源的专业分析、儿童情境化学习活动设计与学习表现评价研究。`}
    >
      {/* 1. 项目定位与建设单位 */}
      <section aria-labelledby="project-overview-heading" className="panel space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
          <div className="flex items-center gap-2">
            <BookOpen size={18} className="text-indigo-ink" aria-hidden />
            <h2 id="project-overview-heading" className="text-lg font-semibold text-indigo-ink">
              平台定位与版本说明
            </h2>
          </div>
          <span className="chip text-xs">V1.0 演示原型</span>
        </div>

        <p className="text-sm leading-relaxed text-ink">
          PCLIP 以同一现实对象或语义概念对应的<strong>实物图、甲骨文、东巴文与简体汉字</strong>为专业资源入口，分别整合<strong>幼儿主观象似性评分</strong>、<strong>基于计算机视觉与拓扑方法的客观象似性指标</strong>以及<strong>视觉复杂度指标</strong>，探索「符号资源特征 — 儿童感知与理解 — 情境化学习 — 学习表现评价」的一体化研究与应用闭环。
        </p>
        <p className="text-sm leading-relaxed text-secondary">
          当前线上站点为第一版（MVP）纯静态演示原型：在实验室正式数据导入与二期真实模型服务接入前，全站使用经规则校验的规范化演示模板完整跑通端到端交互路径，便于课题组、评审专家与合作教育实践者审阅信息架构与口径规范。
        </p>

        <dl className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-control border border-rule bg-paper px-3.5 py-2.5">
            <dt className="text-xs font-semibold text-secondary">项目单位</dt>
            <dd className="mt-1 font-semibold text-indigo-ink">{labName}</dd>
          </div>
          <div className="rounded-control border border-rule bg-paper px-3.5 py-2.5">
            <dt className="text-xs font-semibold text-secondary">平台简称</dt>
            <dd className="mt-1 font-mono font-semibold text-indigo-ink">PCLIP</dd>
          </div>
          <div className="rounded-control border border-rule bg-paper px-3.5 py-2.5">
            <dt className="text-xs font-semibold text-secondary">当前版本</dt>
            <dd className="mt-1 font-semibold text-ink">V1.0 演示原型（静态导出）</dd>
          </div>
          <div className="rounded-control border border-rule bg-paper px-3.5 py-2.5">
            <dt className="text-xs font-semibold text-secondary">托管兼容</dt>
            <dd className="mt-1 text-ink">GitHub Pages / Cloudflare Pages</dd>
          </div>
        </dl>
      </section>

      {/* 2. 团队与合作单位 */}
      <section aria-labelledby="team-heading" className="grid gap-4 md:grid-cols-2">
        <article className="panel space-y-3">
          <div className="flex items-center gap-2">
            <Users size={18} className="text-accent" aria-hidden />
            <h2 id="team-heading" className="text-lg font-semibold text-indigo-ink">
              研究团队与专业分工
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-ink">
            本项目由<strong>{labName}</strong>牵头建设，涵盖古文字与文字文化研究、儿童认知发展与学前教育研究、计算机视觉/拓扑特征分析及平台工程实现等跨学科协作方向。
          </p>
          <p className="text-xs text-secondary">
            具体课题组成员名单与专家顾问介绍：<MissingValue label="待实验室审核公开" />
          </p>
        </article>

        <article className="panel space-y-3">
          <div className="flex items-center gap-2">
            <Building2 size={18} className="text-accent" aria-hidden />
            <h2 className="text-lg font-semibold text-indigo-ink">合作单位与实践基地</h2>
          </div>
          <p className="text-sm leading-relaxed text-ink">
            面向幼儿园、家庭教育支持机构与博物馆等公共文化场馆开展合作验证。为遵守真实性与授权规范，未经确认与书面授权的机构名称不在本页面展示。
          </p>
          <p className="text-xs text-secondary">
            已授权公开合作单位：<MissingValue label="暂无数据（待审核公开）" />
          </p>
        </article>
      </section>

      {/* 3. 数据与隐私声明（保留 #data-and-privacy 锚点供全站页脚与首页跳转） */}
      <section
        id="data-and-privacy"
        aria-labelledby="data-privacy-heading"
        className="panel border-indigo-ink/25 space-y-6 scroll-mt-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck size={20} className="text-indigo-ink" aria-hidden />
            <h2 id="data-privacy-heading" className="text-xl font-bold text-indigo-ink">
              数据真实性、学术口径与儿童隐私声明
            </h2>
          </div>
          <span className="chip text-xs text-indigo-ink">全站硬性红线 · 只收紧不放宽</span>
        </div>

        {/* 五类真实性标签对照表 */}
        <div className="space-y-2.5">
          <h3 className="text-base font-semibold text-indigo-ink">一、全站五类真实性标签规范</h3>
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">标签样式</th>
                  <th scope="col">标准名称</th>
                  <th scope="col">适用范围</th>
                  <th scope="col">展示与治理规则</th>
                </tr>
              </thead>
              <tbody>
                {statusRules.map((row) => (
                  <tr key={row.status}>
                    <td>
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="font-semibold text-indigo-ink">{dataStatusLabels[row.status]}</td>
                    <td>{row.meaning}</td>
                    <td>{row.displayRule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 六条红线 */}
        <div className="space-y-2.5">
          <h3 className="text-base font-semibold text-indigo-ink">二、平台不可突破的六条学术与隐私红线</h3>
          <div className="grid gap-3 md:grid-cols-2">
            {sixRedlines.map((item) => (
              <div key={item.title} className="rounded-control border border-rule bg-paper p-3.5 space-y-1">
                <h4 className="text-sm font-semibold text-indigo-ink">{item.title}</h4>
                <p className="text-xs leading-relaxed text-ink">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 联系方式占位与快速入口 */}
      <section aria-labelledby="contact-heading" className="panel flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Mail size={18} className="text-indigo-ink" aria-hidden />
            <h2 id="contact-heading" className="text-lg font-semibold text-indigo-ink">
              联系与合作咨询
            </h2>
          </div>
          <p className="text-sm text-secondary">
            项目单位：{labName} · 联系邮箱与通讯地址：
            <MissingValue label="联系方式待实验室提供" />
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link href="/resources/" className="btn-secondary text-sm">
            浏览专业资源库
          </Link>
          <Link href="/application/" className="btn-primary text-sm">
            体验应用闭环
            <ArrowRight size={15} aria-hidden />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
