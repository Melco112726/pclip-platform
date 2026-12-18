"use client";

import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  ClipboardList,
  Compass,
  Eye,
  Info,
  MessageSquareText,
  RotateCcw,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { WorkflowStepper } from "@/components/application/workflow-stepper";
import { StatusBadge } from "@/components/status/status";
import {
  ACTIVITY_DURATION_OPTIONS,
  AGE_GROUP_OPTIONS,
  EDUCATION_CONTEXT_OPTIONS,
  LEARNING_GOAL_OPTIONS,
  designActivity,
  type ActivityDuration,
  type ActivityResult,
  type AgeGroupOption,
  type EducationContext,
  type LearningGoalOption,
} from "@/lib/adapters/ai-adapter";
import { getAllResourceSummaries } from "@/lib/data";

const summaries = getAllResourceSummaries();

export function ActivityDesignClient() {
  const searchParams = useSearchParams();
  const queryConcept = searchParams.get("concept");

  const validInitialConcept =
    queryConcept && summaries.some((s) => s.concept.conceptId === queryConcept)
      ? queryConcept
      : summaries[0]?.concept.conceptId ?? "DEMO_A";

  const [resourceId, setResourceId] = useState<string>(validInitialConcept);
  const [ageGroup, setAgeGroup] = useState<AgeGroupOption>("4-5");
  const [context, setContext] = useState<EducationContext>("school");
  const [duration, setDuration] = useState<ActivityDuration>("25min");
  const [learningGoal, setLearningGoal] = useState<LearningGoalOption>("symbol_awareness");

  const [plan, setPlan] = useState<ActivityResult | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function runDesign(params: {
    resourceId: string;
    ageGroup: AgeGroupOption;
    context: EducationContext;
    duration: ActivityDuration;
    learningGoal: LearningGoalOption;
  }) {
    setLoading(true);
    setErrorMsg(null);
    try {
      const result = await designActivity(params);
      setPlan(result);
    } catch {
      setErrorMsg("活动方案模板匹配失败，请稍后重试或重置参数。");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const resolvedConcept =
      queryConcept && summaries.some((s) => s.concept.conceptId === queryConcept)
        ? queryConcept
        : summaries[0]?.concept.conceptId ?? "DEMO_A";
    setResourceId(resolvedConcept);
    void runDesign({
      resourceId: resolvedConcept,
      ageGroup,
      context,
      duration,
      learningGoal,
    });
    // Only re-sync when the URL query parameter changes; manual form changes apply on submit/reset.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryConcept]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void runDesign({ resourceId, ageGroup, context, duration, learningGoal });
  }

  function handleReset() {
    const defaults = {
      resourceId: "DEMO_A",
      ageGroup: "4-5" as AgeGroupOption,
      context: "school" as EducationContext,
      duration: "25min" as ActivityDuration,
      learningGoal: "symbol_awareness" as LearningGoalOption,
    };
    setResourceId(defaults.resourceId);
    setAgeGroup(defaults.ageGroup);
    setContext(defaults.context);
    setDuration(defaults.duration);
    setLearningGoal(defaults.learningGoal);
    void runDesign(defaults);
  }

  const nextDemoHref = `/application/learning-demo/?concept=${encodeURIComponent(
    resourceId,
  )}&age=${encodeURIComponent(ageGroup)}&context=${encodeURIComponent(context)}`;

  return (
    <div className="grid gap-6">
      <WorkflowStepper currentStep={1} conceptId={resourceId} />

      {/* 1. 参数配置表单 */}
      <form onSubmit={handleSubmit} className="panel space-y-5" aria-labelledby="design-form-heading">
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-rule pb-3">
          <div>
            <h2 id="design-form-heading" className="text-lg font-semibold text-accent-hover">
              配置情境化教育活动参数
            </h2>
            <p className="mt-0.5 text-sm text-secondary">
              选择示范概念、儿童年龄段（3–7 岁四段）、教育场景（学校 / 家庭 / 社会）、时长与学习目标，生成结构化预置演示方案。
            </p>
          </div>
          <span className="font-mono text-xs text-secondary">接口：designActivity() · mode = demo</span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* 概念选择 */}
          <label className="space-y-1.5 text-sm">
            <span className="block font-semibold text-accent-hover">可用示范概念</span>
            <select
              value={resourceId}
              onChange={(e) => setResourceId(e.target.value)}
              className="w-full rounded-control border border-rule bg-paper px-3 py-2 text-sm text-ink"
            >
              {summaries.map((item) => (
                <option key={item.concept.conceptId} value={item.concept.conceptId}>
                  {item.concept.conceptName}（{item.concept.conceptId}）
                </option>
              ))}
            </select>
          </label>

          {/* 年龄段选择 */}
          <label className="space-y-1.5 text-sm">
            <span className="block font-semibold text-accent-hover">目标儿童年龄段</span>
            <select
              value={ageGroup}
              onChange={(e) => setAgeGroup(e.target.value as AgeGroupOption)}
              className="w-full rounded-control border border-rule bg-paper px-3 py-2 text-sm text-ink"
            >
              {AGE_GROUP_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>

          {/* 活动时长 */}
          <label className="space-y-1.5 text-sm">
            <span className="block font-semibold text-accent-hover">活动时长</span>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value as ActivityDuration)}
              className="w-full rounded-control border border-rule bg-paper px-3 py-2 text-sm text-ink"
            >
              {ACTIVITY_DURATION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* 教育场景单选卡 */}
        <fieldset className="space-y-2">
          <legend className="text-sm font-semibold text-accent-hover">教育场景（三类场景）</legend>
          <div className="grid gap-2.5 sm:grid-cols-3">
            {EDUCATION_CONTEXT_OPTIONS.map((opt) => {
              const active = context === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setContext(opt.value)}
                  aria-pressed={active}
                  className={`rounded-control border p-3 text-left transition-colors ${
                    active
                      ? "border-accent bg-accent-tint/55 text-accent-hover"
                      : "border-rule bg-paper text-ink hover:border-accent"
                  }`}
                >
                  <div className="text-sm font-semibold">{opt.label}</div>
                  <div className="mt-0.5 text-xs text-secondary">{opt.summary}</div>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 核心学习目标 */}
        <fieldset className="space-y-2">
          <legend className="text-sm font-semibold text-accent-hover">核心学习目标</legend>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {LEARNING_GOAL_OPTIONS.map((opt) => {
              const active = learningGoal === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setLearningGoal(opt.value)}
                  aria-pressed={active}
                  className={`rounded-control border p-3 text-left transition-colors ${
                    active
                      ? "border-accent-hover bg-accent-tint text-accent-hover"
                      : "border-rule bg-paper text-ink hover:border-accent"
                  }`}
                >
                  <div className="text-sm font-semibold">{opt.label}</div>
                  <div className="mt-0.5 text-xs text-secondary">{opt.focus}</div>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
          <p className="text-xs text-secondary">
            说明：此处年龄段仅用于匹配预置活动演示模板，不改变主观象似性研究表的原始年龄分组口径。
          </p>
          <div className="flex flex-wrap gap-2.5">
            <button type="button" onClick={handleReset} className="btn-secondary text-sm">
              <RotateCcw size={15} aria-hidden />
              重置默认参数
            </button>
            <button type="submit" className="btn-primary text-sm">
              <Compass size={15} aria-hidden />
              生成预置演示方案
            </button>
          </div>
        </div>
      </form>

      {errorMsg && (
        <section className="panel border-warning/40 bg-warning-tint/40 text-sm text-warning">
          {errorMsg}
        </section>
      )}

      {/* 2. 结构化活动方案输出 */}
      {loading ? (
        <section className="panel text-sm text-secondary">正在按参数匹配预置活动方案…</section>
      ) : (
        plan && (
          <article aria-labelledby="activity-result-heading" className="panel space-y-6">
            {/* 顶部醒目标注预置演示方案 */}
            <div className="rounded-control border border-accent-hover/25 bg-accent-tint/65 p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status="simulated" label="预置演示方案 · 模拟演示（预置结果）" />
                  <span className="font-mono text-xs text-secondary">{plan.templateId}</span>
                </div>
                <span className="text-xs font-medium text-accent-hover">
                  结果来源：{plan.resultSource === "template" ? "本地预置模板（非实时 AI 生成）" : "AI 服务"}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-accent-hover">{plan.boundaryNotice}</p>
            </div>

            {plan.fallbackNote && (
              <div className="flex items-start gap-2 rounded-control border border-warning/35 bg-warning-tint/45 px-3.5 py-2.5 text-xs leading-relaxed text-warning">
                <Info size={15} className="mt-0.5 shrink-0" aria-hidden />
                <p>
                  <strong>通用模板适配提示：</strong>
                  {plan.fallbackNote}
                </p>
              </div>
            )}

            {/* 方案标题与适用范围 */}
            <header className="space-y-2 border-b border-rule pb-4">
              <h2 id="activity-result-heading" className="text-2xl font-bold text-accent-hover">
                {plan.title}
              </h2>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="chip">概念：{plan.conceptName}</span>
                <span className="chip">年龄段：{plan.ageGroupLabel}</span>
                <span className="chip">场景：{plan.contextLabel}</span>
                <span className="chip">时长：{plan.durationLabel}</span>
                <span className="chip">目标：{plan.learningGoalLabel}</span>
              </div>
              <p className="text-xs text-secondary">{plan.applicableScope}</p>
            </header>

            {/* 活动目标与准备材料 */}
            <div className="grid gap-4 md:grid-cols-2">
              <section className="rounded-control border border-rule bg-paper p-4 space-y-2.5">
                <h3 className="flex items-center gap-1.5 text-base font-semibold text-accent-hover">
                  <BookOpen size={16} className="text-accent" aria-hidden />
                  活动目标
                </h3>
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-ink">
                  {plan.objectives.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className="rounded-control border border-rule bg-paper p-4 space-y-2.5">
                <h3 className="flex items-center gap-1.5 text-base font-semibold text-accent-hover">
                  <ClipboardList size={16} className="text-accent" aria-hidden />
                  准备材料
                </h3>
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-ink">
                  {plan.materials.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </div>

            {/* 活动步骤 */}
            <section className="space-y-3">
              <h3 className="text-base font-semibold text-accent-hover">活动实施步骤</h3>
              <ol className="grid gap-3">
                {plan.steps.map((step, idx) => (
                  <li
                    key={step.phase}
                    className="rounded-control border border-rule bg-paper p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent-tint font-mono text-xs font-bold text-accent-hover">
                          {idx + 1}
                        </span>
                        <span className="text-xs font-semibold text-accent">{step.phase}</span>
                        <h4 className="text-sm font-semibold text-accent-hover">{step.title}</h4>
                      </div>
                      <span className="chip text-xs">{step.duration}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-ink">{step.description}</p>
                    <p className="rounded-control bg-panel px-3 py-2 text-xs text-secondary border border-rule/70">
                      <strong className="text-accent-hover">参考引导语：</strong>
                      {step.teacherPrompt}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            {/* 教师引导语 + 可观察行为要点 + 评价任务 */}
            <div className="grid gap-4 lg:grid-cols-3">
              <section className="rounded-control border border-rule bg-paper p-4 space-y-2.5">
                <h3 className="flex items-center gap-1.5 text-sm font-semibold text-accent-hover">
                  <MessageSquareText size={15} className="text-accent-hover" aria-hidden />
                  教师 / 家长核心引导语
                </h3>
                <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-ink">
                  {plan.teacherPrompts.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className="rounded-control border border-rule bg-paper p-4 space-y-2.5">
                <h3 className="flex items-center gap-1.5 text-sm font-semibold text-accent-hover">
                  <Eye size={15} className="text-accent" aria-hidden />
                  可观察行为要点（非诊断口径）
                </h3>
                <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-ink">
                  {plan.observableBehaviors.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className="rounded-control border border-rule bg-paper p-4 space-y-2.5">
                <h3 className="flex items-center gap-1.5 text-sm font-semibold text-accent-hover">
                  <CheckSquare size={15} className="text-accent-hover" aria-hidden />
                  衔接评价任务结构
                </h3>
                <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-ink">
                  {plan.evaluationTasks.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </div>

            {/* 下一步流转 */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
              <Link
                href={`/application/resource-analysis/?concept=${encodeURIComponent(resourceId)}`}
                className="btn-secondary"
              >
                返回资源特征分析
              </Link>
              <Link href={nextDemoHref} className="btn-primary">
                带入当前配置进入匿名学习任务演示
                <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </article>
        )
      )}
    </div>
  );
}
