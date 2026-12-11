import { ArrowRight, Building2, Home, School, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { MissingValue, StatusBadge } from "@/components/status/status";
import { navigation, resourceHref } from "@/lib/routes";

export const metadata: Metadata = {
  title: "应用案例",
  description: "面向学校（幼儿园）、家庭与社会（博物馆）场景的应用案例登记规范与占位说明，严禁虚构合作机构或未经授权披露信息。",
};

const plannedCaseSlots = [
  {
    scenario: "学校（幼儿园）",
    subtitle: "3–7 岁小班 / 中班 / 大班 / 幼小衔接集体教学与区域活动",
    plannedScope: "围绕概念对照卡开展主题语言与文化探索课，观察幼儿口语联想与跨符号辨认过程。",
    icon: School,
  },
  {
    scenario: "家庭",
    subtitle: "亲子共读与生活化文化启蒙",
    plannedScope: "借助家庭场景活动模板与轻量互动卡片，支持家长以开放式提问引导日常观察与讲述。",
    icon: Home,
  },
  {
    scenario: "社会（博物馆）",
    subtitle: "博物馆研学与公共文化展陈探索",
    plannedScope: "结合展陈实物与多文字系统线索卡，辅助儿童在公共文化空间中建立概念与符号关联。",
    icon: Building2,
  },
] as const;

export default function CasesPage() {
  return (
    <PageShell
      title="应用案例"
      description="记录经授权核实的学校、家庭与社会教育应用实践。第一版尚未收录已获公开授权的真实机构案例，以下展示标准登记框架与示范演示入口。"
      parent={navigation[1]}
      status="planned"
    >
      {/* 顶部二级切换 */}
      <nav aria-label="测试案例栏目切换" className="flex flex-wrap items-center gap-2">
        <Link href="/evaluation/" className="chip hover:border-accent">
          领域测试与验证
        </Link>
        <Link href="/cases/" aria-current="page" className="chip chip-active">
          应用案例（学校 / 家庭 / 社会）
        </Link>
      </nav>

      {/* 1. 授权与真实性说明 */}
      <section className="panel border-indigo-ink/20 bg-indigo-tint/50 space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <ShieldCheck size={18} className="text-indigo-ink" aria-hidden />
          <h2 className="text-base font-semibold text-indigo-ink">
            真实应用案例公开原则（待整理与授权审核）
          </h2>
          <StatusBadge status="planned" label="暂无已公开真实案例" />
        </div>
        <p className="text-sm leading-relaxed text-ink">
          依据说明书第 6.11 节与第 11 章隐私要求，平台所有真实应用案例均须标明实施单位、时间、匿名对象范围、活动内容与证据来源；未经书面授权绝不公开机构名称或任何可识别的儿童与教师信息，亦不虚构合作案例。
        </p>
      </section>

      {/* 2. 三类场景案例登记占位卡片 */}
      <section aria-labelledby="case-slots-heading" className="space-y-4">
        <div className="space-y-1">
          <h2 id="case-slots-heading" className="text-xl font-bold text-indigo-ink">
            三类教育场景案例登记框架
          </h2>
          <p className="text-sm text-secondary">
            以下为未来实验室导入已授权真实实践案例时的统一结构字段；当前所有未采集字段保持「暂无数据」。
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {plannedCaseSlots.map((slot) => {
            const Icon = slot.icon;
            return (
              <article key={slot.scenario} className="panel flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Icon size={18} className="text-accent" aria-hidden />
                      <h3 className="text-lg font-semibold text-indigo-ink">{slot.scenario}</h3>
                    </div>
                    <StatusBadge status="planned" label="规划中" />
                  </div>
                  <p className="text-xs font-medium text-secondary">{slot.subtitle}</p>
                  <p className="text-sm leading-relaxed text-ink">{slot.plannedScope}</p>

                  <dl className="grid gap-2 border-t border-rule pt-3 text-xs">
                    {[
                      ["实施单位（经授权）", "暂无数据（待授权公开）"],
                      ["实施时间", "暂无数据"],
                      ["对象范围（去标识化）", "暂无数据"],
                      ["证据来源与审核状态", "待整理与专家审核"],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-2 rounded-control bg-paper px-2.5 py-1.5">
                        <dt className="font-semibold text-secondary">{k}</dt>
                        <dd>
                          <MissingValue label={v} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. 引导体验一期示范闭环 */}
      <section className="panel border-accent/35 bg-accent-tint/25 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold text-indigo-ink">
              立即体验一期示范概念端到端演示闭环
            </h2>
            <StatusBadge status="demo" />
          </div>
          <p className="text-sm text-secondary">
            在真实应用案例完成授权整理前，您可通过「示范概念 A（占位示例）」完整体验四图对照、三类指标、活动设计与匿名任务演示流程。
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link href={resourceHref("DEMO_A")} className="btn-secondary text-sm">
            查看示范概念 A 详情
          </Link>
          <Link href="/application/" className="btn-primary text-sm">
            进入智能应用体验
            <ArrowRight size={15} aria-hidden />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
