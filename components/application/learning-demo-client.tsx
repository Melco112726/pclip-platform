"use client";

import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { WorkflowStepper } from "@/components/application/workflow-stepper";
import { SafeAssetImage } from "@/components/resource/safe-asset-image";
import { StatusBadge } from "@/components/status/status";
import {
  getDemoTasksForConcept,
  runLearningTask,
  type AgeGroupOption,
  type AnonymousTaskResponse,
  type EducationContext,
  type LearningTaskFeedback,
} from "@/lib/adapters/ai-adapter";
import {
  clearAnonymousSession,
  createAnonymousSessionId,
  loadAnonymousSession,
  saveAnonymousSession,
} from "@/lib/adapters/demo-session";
import { getAllResourceSummaries } from "@/lib/data";

function parseAge(raw: string | null): AgeGroupOption {
  if (raw === "3-4" || raw === "4-5" || raw === "5-6" || raw === "6-7") return raw;
  return "4-5";
}

function parseContext(raw: string | null): EducationContext {
  if (raw === "school" || raw === "home" || raw === "museum") return raw;
  return "school";
}

const summaries = getAllResourceSummaries();

export function LearningDemoClient() {
  const searchParams = useSearchParams();
  const queryConcept = searchParams.get("concept");
  const queryAge = parseAge(searchParams.get("age"));
  const queryContext = parseContext(searchParams.get("context"));

  const validQueryConcept =
    queryConcept && summaries.some((s) => s.concept.conceptId === queryConcept)
      ? queryConcept
      : null;

  const [sessionId, setSessionId] = useState<string>("DEMO-SESSION-INIT");
  const [conceptId, setConceptId] = useState<string>(validQueryConcept ?? "DEMO_A");
  const [responses, setResponses] = useState<Record<string, AnonymousTaskResponse>>({});
  const [feedbackMap, setFeedbackMap] = useState<Record<string, LearningTaskFeedback>>({});
  const [showIncompleteHint, setShowIncompleteHint] = useState<boolean>(false);

  const tasks = useMemo(() => getDemoTasksForConcept(conceptId), [conceptId]);

  useEffect(() => {
    const existing = loadAnonymousSession();
    const targetConcept = validQueryConcept ?? existing?.conceptId ?? "DEMO_A";

    if (existing && existing.conceptId === targetConcept) {
      setSessionId(existing.sessionId);
      setConceptId(existing.conceptId);
      const restored: Record<string, AnonymousTaskResponse> = {};
      for (const item of existing.responses) {
        restored[item.taskId] = item;
      }
      setResponses(restored);
      return;
    }

    const freshId = existing?.sessionId ?? createAnonymousSessionId();
    setSessionId(freshId);
    setConceptId(targetConcept);
    setResponses({});
    saveAnonymousSession({
      sessionId: freshId,
      conceptId: targetConcept,
      ageGroup: queryAge,
      context: queryContext,
      responses: [],
      updatedAt: new Date().toISOString(),
    });
  }, [validQueryConcept, queryAge, queryContext]);

  function handleConceptSwitch(nextConceptId: string) {
    const nextSessionId = sessionId === "DEMO-SESSION-INIT" ? createAnonymousSessionId() : sessionId;
    setSessionId(nextSessionId);
    setConceptId(nextConceptId);
    setResponses({});
    setFeedbackMap({});
    setShowIncompleteHint(false);
    saveAnonymousSession({
      sessionId: nextSessionId,
      conceptId: nextConceptId,
      ageGroup: queryAge,
      context: queryContext,
      responses: [],
      updatedAt: new Date().toISOString(),
    });
  }

  function handleResetSession() {
    clearAnonymousSession();
    const freshId = createAnonymousSessionId();
    setSessionId(freshId);
    setResponses({});
    setFeedbackMap({});
    setShowIncompleteHint(false);
    saveAnonymousSession({
      sessionId: freshId,
      conceptId,
      ageGroup: queryAge,
      context: queryContext,
      responses: [],
      updatedAt: new Date().toISOString(),
    });
  }

  async function handleSelectOption(taskId: string, optionId: string) {
    const activeSessionId =
      sessionId === "DEMO-SESSION-INIT" ? createAnonymousSessionId() : sessionId;
    if (activeSessionId !== sessionId) {
      setSessionId(activeSessionId);
    }

    const feedback = await runLearningTask({
      sessionId: activeSessionId,
      conceptId,
      taskId,
      selectedOptionId: optionId,
    });

    const record: AnonymousTaskResponse = {
      taskId: feedback.taskId,
      stage: feedback.stage,
      taskType: feedback.taskType,
      dimensionLabel: feedback.dimensionLabel,
      selectedOptionId: feedback.selectedOptionId,
      selectedLabel: feedback.selectedLabel,
      matchedReference: feedback.matchedReference,
      recordedAt: feedback.recordedAt,
    };

    const nextResponses = { ...responses, [taskId]: record };
    setResponses(nextResponses);
    setFeedbackMap((prev) => ({ ...prev, [taskId]: feedback }));
    setShowIncompleteHint(false);

    saveAnonymousSession({
      sessionId: activeSessionId,
      conceptId,
      ageGroup: queryAge,
      context: queryContext,
      responses: Object.values(nextResponses),
      updatedAt: new Date().toISOString(),
    });
  }

  const completedCount = tasks.filter((t) => Boolean(responses[t.taskId])).length;
  const allCompleted = completedCount === tasks.length;
  const progressPercent = Math.round((completedCount / tasks.length) * 100);
  const reportHref = `/application/learning-report/?concept=${encodeURIComponent(
    conceptId,
  )}&age=${encodeURIComponent(queryAge)}&context=${encodeURIComponent(queryContext)}`;

  return (
    <div className="grid gap-6">
      <WorkflowStepper currentStep={2} conceptId={conceptId} />

      {/* 1. 匿名会话与隐私边界栏 */}
      <section
        aria-labelledby="anonymous-session-heading"
        className="panel border-accent/35 bg-accent-tint/35 space-y-4"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <ShieldCheck size={20} className="text-accent" aria-hidden />
              <h2 id="anonymous-session-heading" className="text-lg font-bold text-accent-hover">
                匿名演示会话已就绪（零个人信息采集）
              </h2>
              <StatusBadge status="simulated" />
            </div>
            <p className="text-sm leading-relaxed text-ink">
              公开演示模式绝不弹出儿童姓名、出生日期、学校、班级、照片、录音或联系方式输入框；当前答题记录仅保存在本地浏览器临时会话中，关闭标签页或点击重置即清空，绝不上传至任何外部服务器。
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 rounded-control border border-rule bg-panel px-4 py-3 text-sm sm:items-end">
            <span className="text-xs font-semibold text-secondary">当前匿名演示编号</span>
            <code className="font-mono text-base font-bold text-accent-hover">{sessionId}</code>
            <button
              type="button"
              onClick={handleResetSession}
              className="text-link inline-flex items-center gap-1 text-xs font-semibold"
            >
              <RefreshCw size={13} aria-hidden />
              更换匿名编号并清空作答
            </button>
          </div>
        </div>

        {/* 概念切换 + 答题进度 */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-3 text-sm">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-secondary">切换演示概念：</span>
            {summaries.map((item) => {
              const active = item.concept.conceptId === conceptId;
              return (
                <button
                  key={item.concept.conceptId}
                  type="button"
                  onClick={() => handleConceptSwitch(item.concept.conceptId)}
                  aria-pressed={active}
                  className={`chip text-xs transition-colors ${active ? "chip-active" : "hover:border-accent"}`}
                >
                  {item.concept.conceptName}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-accent-hover">
              已完成：{completedCount} / {tasks.length} 题（{progressPercent}%）
            </span>
            <div
              className="h-2.5 w-32 overflow-hidden rounded-full bg-accent-tint"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="演示任务完成进度"
            >
              <div
                className="h-full rounded-full bg-accent transition-all"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. 四道交互示范题（柔和圆角与大字号，沿用 .learning-demo 风格） */}
      <ol className="grid gap-6">
        {tasks.map((task) => {
          const currentChoice = responses[task.taskId];
          const feedback = feedbackMap[task.taskId];

          return (
            <li key={task.taskId} className="panel space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-rule pb-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent-tint font-mono text-sm font-bold text-accent-hover">
                      {task.order}
                    </span>
                    <span className="chip text-xs">{task.stageLabel}</span>
                    <span className="chip text-xs text-accent">{task.taskTypeLabel}</span>
                    <span className="text-xs text-secondary">
                      示例维度：{task.dimensionLabel}（待实验室审定）
                    </span>
                  </div>
                  <h3 className="pt-1 text-xl font-bold text-accent-hover">{task.prompt}</h3>
                </div>
                {currentChoice && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent-tint px-3 py-1 text-xs font-semibold text-accent">
                    <CheckCircle2 size={14} aria-hidden />
                    已记录选择
                  </span>
                )}
              </div>

              <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start">
                {/* 左侧刺激图 */}
                <div className="space-y-2 rounded-control border border-rule bg-paper p-3">
                  <p className="text-xs font-semibold text-secondary">{task.stimulusLabel}</p>
                  <SafeAssetImage
                    image={task.stimulusImage}
                    resourceId={conceptId}
                    slotLabel={task.stimulusLabel}
                  />
                  <p className="text-xs leading-relaxed text-secondary">{task.helperTip}</p>
                </div>

                {/* 右侧交互选项 */}
                <div className="space-y-3" role="radiogroup" aria-label={`第 ${task.order} 题选项`}>
                  {task.options.map((opt) => {
                    const selected = currentChoice?.selectedOptionId === opt.optionId;
                    return (
                      <button
                        key={opt.optionId}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => void handleSelectOption(task.taskId, opt.optionId)}
                        className={`flex w-full items-center gap-4 rounded-panel border-2 p-4 text-left transition-all ${
                          selected
                            ? "border-accent bg-accent-tint/45 shadow-sm"
                            : "border-rule bg-paper hover:border-accent-hover/50 hover:bg-accent-tint/30"
                        }`}
                      >
                        {opt.image && (
                          <div className="w-20 shrink-0">
                            <SafeAssetImage
                              image={opt.image}
                              resourceId={conceptId}
                              slotLabel={opt.label}
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="text-base font-semibold text-accent-hover">{opt.label}</div>
                          <div className="text-sm text-secondary">{opt.caption}</div>
                        </div>
                        <span
                          aria-hidden
                          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                            selected
                              ? "border-accent bg-accent text-panel"
                              : "border-rule bg-panel"
                          }`}
                        >
                          {selected && <CheckCircle2 size={14} />}
                        </span>
                      </button>
                    );
                  })}

                  {/* 温和的非诊断即时反馈 */}
                  {feedback && (
                    <div
                      role="status"
                      className="rounded-panel border border-accent/35 bg-accent-tint/30 p-4 space-y-1.5 text-sm"
                    >
                      <div className="flex items-center gap-1.5 font-semibold text-accent">
                        <Sparkles size={16} aria-hidden />
                        温和演示反馈（runLearningTask · mode = demo）
                      </div>
                      <p className="text-ink">{feedback.feedbackText}</p>
                      <p className="text-xs text-secondary">{feedback.observationCue}</p>
                      <p className="text-xs text-secondary">{feedback.scoringNotice}</p>
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {/* 3. 提交与未完成提示区 */}
      <section className="panel space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-accent-hover">
              {allCompleted
                ? "全部 4 道示范题已作答，可以生成学习表现报告"
                : `当前已完成 ${completedCount} / ${tasks.length} 题`}
            </h2>
            <p className="text-sm text-secondary">
              {allCompleted
                ? "报告页将读取本次匿名演示编号下的临时记录，展示前测/过程/后测对比结构与教育支持建议。"
                : "您可先补做剩余题目，也可直接查看报告（未作答项将按缺项如实展示，不补假分）。"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!allCompleted && (
              <button
                type="button"
                onClick={() => setShowIncompleteHint(true)}
                className="btn-secondary text-sm"
              >
                检查未完成项
              </button>
            )}
            <Link href={reportHref} className="btn-primary text-base">
              {allCompleted ? "查看匿名学习表现报告" : "按当前作答查看演示报告"}
              <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
        </div>

        {showIncompleteHint && !allCompleted && (
          <div className="flex items-start gap-2.5 rounded-control border border-warning/40 bg-warning-tint/45 p-3.5 text-sm text-warning">
            <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden />
            <div className="space-y-1">
              <p className="font-semibold">
                还有 {tasks.length - completedCount} 道题尚未作答：
                {tasks
                  .filter((t) => !responses[t.taskId])
                  .map((t) => `第 ${t.order} 题（${t.taskTypeLabel}）`)
                  .join("、")}
              </p>
              <p className="text-xs">
                您可以留在当前页继续补做；若直接跳转至学习报告页，系统将把未作答项明确标记为「未作答（缺项保留）」，绝不补填分数。
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
