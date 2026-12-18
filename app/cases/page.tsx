import { ArrowRight, Building2, Home, School, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { EvaluationTabs, PageShell } from "@/components/layout/page-shell";
import { MissingValue, StatusBadge } from "@/components/status/status";
import { navigation, resourceHref } from "@/lib/routes";

export const metadata: Metadata = {
  title: "应用案例",
  description: "学校、家庭和博物馆三类场景的活动构想与案例公开说明。",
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
      description="同一组字卡，在幼儿园、家里和博物馆可以怎样使用？"
      parent={navigation[1]}
      status="planned"
    >
      {/* 顶部二级切换 */}
      <EvaluationTabs current="cases"/>

      {/* 1. 授权与真实性说明 */}
      <section className="panel border-accent-hover/20 bg-accent-tint/50 space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <ShieldCheck size={18} className="text-accent-hover" aria-hidden />
          <h2 className="text-base font-semibold text-accent-hover">
            案例公开范围
          </h2>
          <StatusBadge status="planned" label="暂无已公开真实案例" />
        </div>
        <p className="text-sm leading-relaxed text-ink">
          以下场景为活动构想。真实案例须经授权与核实，记录实施时间、活动内容和证据来源，保护儿童与教师隐私。
        </p>
      </section>

      {/* 2. 三类场景案例登记占位卡片 */}
      <section aria-labelledby="case-slots-heading" className="space-y-4">
        <div className="space-y-1">
          <h2 id="case-slots-heading" className="text-xl font-bold text-accent-hover">
            三种学习情境
          </h2>
          <p className="text-sm text-secondary">
            教学材料和实践记录经授权后会在这里补充。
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
                      <h3 className="text-lg font-semibold text-accent-hover">{slot.scenario}</h3>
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
            <h2 className="text-lg font-semibold text-accent-hover">
              以「马」为例，试做一次活动
            </h2>
            <StatusBadge status="demo" />
          </div>
          <p className="text-sm text-secondary">
            从四图对照开始，尝试选择教学情境、设计活动、完成匿名任务并查看示例报告。
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link href={resourceHref("DEMO_A")} className="btn-secondary text-sm">
            查看示范概念 A 详情
          </Link>
          <Link href="/application/resource-analysis/?concept=DEMO_A" className="btn-primary text-sm">
            体验「马」的四步活动
            <ArrowRight size={15} aria-hidden />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
