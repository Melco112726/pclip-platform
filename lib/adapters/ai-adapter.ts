import {
  formatText,
  getAllResourceSummaries,
  getIndicatorMethodology,
  getResource,
  hasComputedNumericValue,
  hasSubjectiveNumericValue,
} from "@/lib/data";
import {
  MISSING_VALUE,
  PENDING_METHOD_SPEC,
  comparisonSystems,
  scriptLabels,
} from "@/lib/data/vocabulary";
import type { DataStatus, ImageAsset, IndicatorKind, ScriptSystem } from "@/types/domain";

/**
 * 服务模式开关：
 * - 第一版固定为 "demo"，由本地校验后静态 JSON 与预置规则模板驱动，严禁前端存放或暴露任何 API Key。
 * - 第二版经团队确认后，可在服务端代理层对接真实模型与视觉算法服务，并仅在此适配器内切换实现，页面代码零重写。
 */
export type ServiceMode = "demo" | "api";
export type ResultSource = "template" | "ai_api";

export const CURRENT_SERVICE_MODE: ServiceMode = "demo";

export type AgeGroupOption = "3-4" | "4-5" | "5-6" | "6-7";
export type EducationContext = "school" | "home" | "museum";
export type ActivityDuration = "15min" | "25min" | "40min";
export type LearningGoalOption =
  | "symbol_awareness"
  | "form_observation"
  | "cultural_story"
  | "context_transfer";

export const AGE_GROUP_OPTIONS: readonly { value: AgeGroupOption; label: string; shortLabel: string }[] = [
  { value: "3-4", label: "3–4 岁（小班）", shortLabel: "小班 · 3–4 岁" },
  { value: "4-5", label: "4–5 岁（中班）", shortLabel: "中班 · 4–5 岁" },
  { value: "5-6", label: "5–6 岁（大班）", shortLabel: "大班 · 5–6 岁" },
  { value: "6-7", label: "6–7 岁（幼小衔接）", shortLabel: "幼小衔接 · 6–7 岁" },
] as const;

export const EDUCATION_CONTEXT_OPTIONS: readonly { value: EducationContext; label: string; summary: string }[] = [
  { value: "school", label: "学校（幼儿园）", summary: "集体教学、绘本角与区域探究活动" },
  { value: "home", label: "家庭", summary: "亲子共读、日常物品对照与轻量互动游戏" },
  { value: "museum", label: "社会（博物馆）", summary: "展品观察、文物线索卡与公共文化研学" },
] as const;

export const ACTIVITY_DURATION_OPTIONS: readonly { value: ActivityDuration; label: string }[] = [
  { value: "15min", label: "15 分钟（轻量体验）" },
  { value: "25min", label: "25 分钟（标准活动）" },
  { value: "40min", label: "40 分钟（延伸探究）" },
] as const;

export const LEARNING_GOAL_OPTIONS: readonly { value: LearningGoalOption; label: string; focus: string }[] = [
  { value: "symbol_awareness", label: "符号与实物关联感知", focus: "建立同一概念下实物与多文字系统的直观联系" },
  { value: "form_observation", label: "多文字形态细节观察", focus: "观察线条、轮廓与结构差异，鼓励口语描述" },
  { value: "cultural_story", label: "文化情境与意义理解", focus: "在生活与故事语境中理解符号表意功能" },
  { value: "context_transfer", label: "生活情境迁移表达", focus: "在新场景中识别并运用同一概念对应的符号线索" },
] as const;

// ---------------------------------------------------------------------------
// 1. analyzeResource()
// ---------------------------------------------------------------------------

export interface ResourceAnalysisRequest {
  resourceId: string;
  imageId?: string | null;
}

export interface IndicatorAnalysisBlock {
  kind: IndicatorKind;
  title: string;
  recordCount: number;
  hasNumericValue: boolean;
  summaryText: string;
  methodologyNote: string;
  missingNotice: string | null;
}

export interface ResourceAnalysisResult {
  resourceId: string;
  conceptName: string;
  conceptStatus: DataStatus;
  expertReviewStatus: "pending" | "reviewed" | null;
  availableSystems: ScriptSystem[];
  missingSystems: ScriptSystem[];
  indicatorBlocks: IndicatorAnalysisBlock[];
  structuredObservations: string[];
  teachingUseHints: string[];
  serviceMode: ServiceMode;
  resultSource: ResultSource;
  outputStatus: DataStatus;
  fallbackUsed: boolean;
  notice: string;
  plannedVisualService: {
    status: "planned";
    label: string;
    description: string;
  };
}

// ---------------------------------------------------------------------------
// 2. designActivity()
// ---------------------------------------------------------------------------

export interface ActivityRequest {
  resourceId: string;
  ageGroup: AgeGroupOption;
  learningGoal: LearningGoalOption;
  duration: ActivityDuration;
  context: EducationContext;
}

export interface ActivityStepItem {
  phase: string;
  duration: string;
  title: string;
  description: string;
  teacherPrompt: string;
}

export interface ActivityResult {
  templateId: string;
  resourceId: string;
  conceptName: string;
  title: string;
  ageGroup: AgeGroupOption;
  ageGroupLabel: string;
  context: EducationContext;
  contextLabel: string;
  duration: ActivityDuration;
  durationLabel: string;
  learningGoal: LearningGoalOption;
  learningGoalLabel: string;
  objectives: string[];
  materials: string[];
  steps: ActivityStepItem[];
  teacherPrompts: string[];
  observableBehaviors: string[];
  evaluationTasks: string[];
  applicableScope: string;
  fallbackNote: string | null;
  serviceMode: ServiceMode;
  resultSource: ResultSource;
  outputStatus: DataStatus;
  boundaryNotice: string;
}

// ---------------------------------------------------------------------------
// 3. runLearningTask()
// ---------------------------------------------------------------------------

export type DemoTaskStage = "pretest" | "process" | "posttest";
export type DemoTaskType =
  | "symbol_matching"
  | "form_observation"
  | "symbol_recognition"
  | "context_transfer";

export interface DemoTaskOption {
  optionId: string;
  label: string;
  caption: string;
  scriptSystem?: ScriptSystem;
  image?: ImageAsset | null;
  isReference: boolean;
  feedbackText: string;
}

export interface DemoLearningTask {
  taskId: string;
  order: number;
  stage: DemoTaskStage;
  stageLabel: string;
  taskType: DemoTaskType;
  taskTypeLabel: string;
  dimensionLabel: string;
  prompt: string;
  helperTip: string;
  stimulusImage: ImageAsset | null;
  stimulusLabel: string;
  options: DemoTaskOption[];
}

export interface LearningTaskRequest {
  sessionId: string;
  conceptId: string;
  taskId: string;
  selectedOptionId: string;
}

export interface LearningTaskFeedback {
  sessionId: string;
  conceptId: string;
  taskId: string;
  selectedOptionId: string;
  selectedLabel: string;
  stage: DemoTaskStage;
  taskType: DemoTaskType;
  dimensionLabel: string;
  matchedReference: boolean;
  feedbackText: string;
  observationCue: string;
  scoringNotice: string;
  recordedAt: string;
  serviceMode: ServiceMode;
  resultSource: ResultSource;
  outputStatus: DataStatus;
}

export interface AnonymousTaskResponse {
  taskId: string;
  stage: DemoTaskStage;
  taskType: DemoTaskType;
  dimensionLabel: string;
  selectedOptionId: string;
  selectedLabel: string;
  matchedReference: boolean;
  recordedAt: string;
}

// ---------------------------------------------------------------------------
// 4. evaluateLearning()
// ---------------------------------------------------------------------------

export interface EvaluateLearningRequest {
  sessionId: string;
  conceptId: string;
  responses: AnonymousTaskResponse[];
  usePresetDemo?: boolean;
}

export interface StageEvaluationRow {
  stage: DemoTaskStage;
  stageLabel: string;
  totalTasks: number;
  completedTasks: number;
  referenceAlignedCount: number;
  completionRatePercent: number | null;
  rawSummary: string;
  standardizedScore: null;
  interpretation: string;
}

export interface DimensionEvaluationRow {
  dimensionId: string;
  dimensionLabel: string;
  verificationTag: string;
  completed: boolean;
  rawRecord: string;
  standardizedScore: null;
  educationalNote: string;
}

export interface LearningEvaluationSummary {
  sessionId: string;
  conceptId: string;
  isPresetDemo: boolean;
  totalTasks: number;
  completedTasks: number;
  incompleteTaskIds: string[];
  stageRows: StageEvaluationRow[];
  dimensionRows: DimensionEvaluationRow[];
  changeSummary: string;
  scoringDisclaimer: string;
  serviceMode: ServiceMode;
  resultSource: ResultSource;
  outputStatus: DataStatus;
}

// ---------------------------------------------------------------------------
// 5. generateReport()
// ---------------------------------------------------------------------------

export interface GenerateReportRequest {
  conceptId: string;
  evaluation: LearningEvaluationSummary;
  ageGroup?: AgeGroupOption;
  context?: EducationContext;
}

export interface EducationalSupportSuggestion {
  category: string;
  title: string;
  detail: string;
  targetLinkLabel: string;
  targetHref: string;
}

export interface LearningReportResult {
  reportId: string;
  sessionId: string;
  conceptId: string;
  conceptName: string;
  ageGroupLabel: string;
  contextLabel: string;
  generatedAt: string;
  isPresetReport: boolean;
  completionOverview: {
    completedTasks: number;
    totalTasks: number;
    statusText: string;
  };
  stageComparison: StageEvaluationRow[];
  dimensions: DimensionEvaluationRow[];
  educationalSupportSuggestions: EducationalSupportSuggestion[];
  ethicsDisclaimer: string;
  serviceMode: ServiceMode;
  resultSource: ResultSource;
  outputStatus: DataStatus;
}

// ---------------------------------------------------------------------------
// Internal helpers & pre-configured templates (Phase 1 demo mode)
// ---------------------------------------------------------------------------

function getAgeOption(ageGroup: AgeGroupOption) {
  return AGE_GROUP_OPTIONS.find((item) => item.value === ageGroup) ?? AGE_GROUP_OPTIONS[1];
}

function getContextOption(context: EducationContext) {
  return EDUCATION_CONTEXT_OPTIONS.find((item) => item.value === context) ?? EDUCATION_CONTEXT_OPTIONS[0];
}

function getDurationOption(duration: ActivityDuration) {
  return ACTIVITY_DURATION_OPTIONS.find((item) => item.value === duration) ?? ACTIVITY_DURATION_OPTIONS[1];
}

function getGoalOption(goal: LearningGoalOption) {
  return LEARNING_GOAL_OPTIONS.find((item) => item.value === goal) ?? LEARNING_GOAL_OPTIONS[0];
}

export function getDemoTasksForConcept(conceptId: string): DemoLearningTask[] {
  const resource = getResource(conceptId) ?? getResource("DEMO_A");
  const resolvedId = resource?.concept.conceptId ?? "DEMO_A";
  const conceptName = resource?.concept.conceptName ?? "示范概念 A（占位示例）";

  const objectImage = resource?.concept.objectImages?.[0] ?? null;
  const oracleImage =
    resource?.glyphs.find((g) => g.scriptSystem === "oracle_bone")?.images?.[0] ?? null;
  const dongbaImage =
    resource?.glyphs.find((g) => g.scriptSystem === "dongba")?.images?.[0] ?? null;
  const hanziImage =
    resource?.glyphs.find((g) => g.scriptSystem === "simplified_hanzi")?.images?.[0] ?? null;

  const secondarySummary = getAllResourceSummaries().find(
    (s) => s.concept.conceptId !== resolvedId,
  );
  const altOracleImage =
    secondarySummary?.glyphs.find((g) => g.scriptSystem === "oracle_bone")?.images?.[0] ?? null;
  const altHanziImage =
    secondarySummary?.glyphs.find((g) => g.scriptSystem === "simplified_hanzi")?.images?.[0] ?? null;

  return [
    {
      taskId: `${resolvedId}_T1_MATCH`,
      order: 1,
      stage: "pretest",
      stageLabel: "前测示意",
      taskType: "symbol_matching",
      taskTypeLabel: "符号—对象匹配",
      dimensionLabel: "符号识别",
      prompt: `请观察下方「${conceptName}」的实物占位卡，从选项中找出与该概念同一编号对应的甲骨文占位卡。`,
      helperTip: "提示：观察卡片中的概念编号与文字系统标识，感受“同一概念下的跨符号对照”。",
      stimulusImage: objectImage,
      stimulusLabel: `${conceptName} · 实物图占位`,
      options: [
        {
          optionId: "opt_a_match",
          label: `${resolvedId} · 甲骨文占位卡`,
          caption: "与上方实物图属于同一概念编号的甲骨文对照项",
          scriptSystem: "oracle_bone",
          image: oracleImage,
          isReference: true,
          feedbackText: "已记录选择！这张甲骨文占位卡与当前实物图指向同一概念，适合作为前测中的基础符号配对观察。",
        },
        {
          optionId: "opt_b_distractor",
          label: `${secondarySummary?.concept.conceptId ?? "DEMO_B"} · 甲骨文对照卡`,
          caption: "另一示范概念编号对应的甲骨文占位卡",
          scriptSystem: "oracle_bone",
          image: altOracleImage,
          isReference: false,
          feedbackText: "已记录选择！这张卡片属于另一示范概念编号；实际活动中可通过放大对比轮廓线索，帮助幼儿发现不同概念的差别。",
        },
        {
          optionId: "opt_c_unsure",
          label: "暂不确定，想先看看提示",
          caption: "记录幼儿在未介入讲解前的真实探索状态",
          isReference: false,
          feedbackText: "已记录选择！在探索初期表达不确定是非常自然的过程，教师可先引导观察实物外形再回到符号卡。",
        },
      ],
    },
    {
      taskId: `${resolvedId}_T2_FORM`,
      order: 2,
      stage: "process",
      stageLabel: "过程示意",
      taskType: "form_observation",
      taskTypeLabel: "形态特征观察",
      dimensionLabel: "形态关联",
      prompt: `在「${conceptName}」的四图对照中，若引导幼儿对比实物图与古文字占位卡，哪类观察提问更有助于建立形态联想？`,
      helperTip: "提示：关注开放式、具身化、不直接灌输标准答案的观察角度。",
      stimulusImage: oracleImage ?? objectImage,
      stimulusLabel: `${conceptName} · 甲骨文占位`,
      options: [
        {
          optionId: "opt_form_open",
          label: "“你觉得这里的线条和实物图哪一部分看起来像？”",
          caption: "鼓励幼儿用自己的语言描述轮廓与局部关联",
          isReference: true,
          feedbackText: "已记录选择！这类开放式观察提问能帮助幼儿主动发现符号线条与生活经验之间的视觉联系。",
        },
        {
          optionId: "opt_form_rote",
          label: "“跟着老师把字形名称连续朗读十遍记住。”",
          caption: "侧重机械重复记忆，较少关注视觉形态特征",
          isReference: false,
          feedbackText: "已记录选择！相比机械跟读，在幼儿阶段先引导观察形态特征与讲述联想更贴合具象思维特点。",
        },
        {
          optionId: "opt_form_skip",
          label: "跳过观察，直接给出结论说明",
          caption: "跳过视觉探索环节",
          isReference: false,
          feedbackText: "已记录选择！保留适度的视觉观察停顿时间，往往能激发幼儿更多意想不到的表达。",
        },
      ],
    },
    {
      taskId: `${resolvedId}_T3_RECOG`,
      order: 3,
      stage: "process",
      stageLabel: "过程示意",
      taskType: "symbol_recognition",
      taskTypeLabel: "跨符号辨认",
      dimensionLabel: "意义理解",
      prompt: `观察「${conceptName}」的甲骨文、东巴文与简体汉字对照关系，以下哪项表述符合平台的学术口径？`,
      helperTip: "提示：回想资源详情页中「概念对应关系说明」的核心口径。",
      stimulusImage: dongbaImage ?? hanziImage ?? objectImage,
      stimulusLabel: dongbaImage
        ? `${conceptName} · 东巴文占位`
        : `${conceptName} · 简体字占位（该概念东巴文当前为缺失空态）`,
      options: [
        {
          optionId: "opt_recog_concept",
          label: "它们是在同一现实概念下的跨文字系统对照",
          caption: "以概念/对象为共同关联点，尊重不同文字系统特征",
          scriptSystem: "simplified_hanzi",
          image: hanziImage,
          isReference: true,
          feedbackText: "已记录选择！同一概念下的跨符号对照既保留不同文字系统的独立性，也能帮助儿童理解多样的文化表达方式。",
        },
        {
          optionId: "opt_recog_single",
          label: "只需记住简体汉字，古文字符号完全无法理解",
          caption: "忽略多符号对照在文化启蒙中的支持作用",
          scriptSystem: "simplified_hanzi",
          image: altHanziImage,
          isReference: false,
          feedbackText: "已记录选择！在情境化活动中，将实物与多种象形符号并置观察，往往能提升幼儿对文化符号的兴趣。",
        },
        {
          optionId: "opt_recog_missing",
          label: "若某一文字系统缺图，可以随便找其他概念图片替代",
          caption: "违背数据严谨性与真实性原则",
          isReference: false,
          feedbackText: "已记录选择！缺少图像或数据时应如实呈现「暂无图像 / 暂无数据」，绝不能借用其他概念图片替代。",
        },
      ],
    },
    {
      taskId: `${resolvedId}_T4_TRANSFER`,
      order: 4,
      stage: "posttest",
      stageLabel: "后测 / 迁移示意",
      taskType: "context_transfer",
      taskTypeLabel: "情境迁移",
      dimensionLabel: "情境迁移",
      prompt: `活动结束后，在绘本角或博物馆展柜中再次遇到与「${conceptName}」对应的简体字卡片时，以下哪种互动最能延续学习体验？`,
      helperTip: "提示：思考如何把课堂中的观察经验自然迁移到新的生活或文化场景中。",
      stimulusImage: hanziImage ?? objectImage,
      stimulusLabel: `${conceptName} · 简体字占位`,
      options: [
        {
          optionId: "opt_transfer_story",
          label: "邀请幼儿在场景中寻找相关实物线索，并讲一句自己编的小故事",
          caption: "结合新情境完成符号—对象—语言的自然迁移",
          isReference: true,
          feedbackText: "已记录选择！在真实生活或展陈环境中重新发现符号线索并口头表达，是温和且有效的情境迁移方式。",
        },
        {
          optionId: "opt_transfer_score",
          label: "立刻进行计时纸笔默写测验并打分排名",
          caption: "高压力纸笔测试，不契合幼儿情境学习定位",
          isReference: false,
          feedbackText: "已记录选择！面向学龄前儿童的文化启蒙更宜采用游戏化、过程性观察，而非计时考试或横向排名。",
        },
        {
          optionId: "opt_transfer_none",
          label: "活动结束即不再回看相关符号卡片",
          caption: "缺少跨情境复现与回顾",
          isReference: false,
          feedbackText: "已记录选择！在后续区域活动或亲子共读中自然复现，有助于巩固幼儿对符号与概念关系的印象。",
        },
      ],
    },
  ];
}

// ---------------------------------------------------------------------------
// Exported 5 standard async interfaces
// ---------------------------------------------------------------------------

/**
 * 1. analyzeResource()
 * 一期（mode = "demo"）：读取静态 JSON 库中选定概念的已有记录与三类独立指标，
 * 输出结构化特征说明摘要，并明确标示缺失项（null）与二期视觉算法待接入占位。
 */
export async function analyzeResource(
  request: ResourceAnalysisRequest,
): Promise<ResourceAnalysisResult> {
  const resource = getResource(request.resourceId) ?? getResource("DEMO_A");
  if (!resource) {
    throw new Error("未找到可用的示范概念数据，请先检查 data/concepts.json。");
  }

  const { concept, glyphs, subjectiveRatings, objectiveMetrics, complexityMetrics } = resource;

  const filledSystems = new Set<ScriptSystem>();
  if ((concept.objectImages?.length ?? 0) > 0) filledSystems.add("object");
  for (const glyph of glyphs) {
    if ((glyph.images?.length ?? 0) > 0) filledSystems.add(glyph.scriptSystem);
  }

  const availableSystems = comparisonSystems.filter((sys) => filledSystems.has(sys));
  const missingSystems = comparisonSystems.filter((sys) => !filledSystems.has(sys));

  const subSpec = getIndicatorMethodology("subjective", concept.conceptId);
  const objSpec = getIndicatorMethodology("objective", concept.conceptId);
  const cmpSpec = getIndicatorMethodology("complexity", concept.conceptId);

  const subHasNumeric = subjectiveRatings.some(hasSubjectiveNumericValue);
  const objHasNumeric = objectiveMetrics.some(hasComputedNumericValue);
  const cmpHasNumeric = complexityMetrics.some(hasComputedNumericValue);

  const indicatorBlocks: IndicatorAnalysisBlock[] = [
    {
      kind: "subjective",
      title: "幼儿主观象似性评分",
      recordCount: subjectiveRatings.length,
      hasNumericValue: subHasNumeric,
      summaryText:
        subjectiveRatings.length === 0
          ? "当前概念尚未录入幼儿主观象似性评分记录。"
          : subHasNumeric
            ? `已收录 ${subjectiveRatings.length} 条记录，含可展示数值，按原研究量表与年龄组独立呈现。`
            : `已建立 ${subjectiveRatings.length} 条结构化模板记录，研究均值、离散度与样本量当前均为 null（${MISSING_VALUE}）。`,
      methodologyNote: subSpec.definition ?? PENDING_METHOD_SPEC,
      missingNotice:
        subjectiveRatings.length === 0
          ? "记录缺失（空态），严禁以 0 或其他概念数据填充。"
          : subHasNumeric
            ? null
            : "当前为演示模板占位，缺失值保持 null，显示「暂无数据」。",
    },
    {
      kind: "objective",
      title: "客观象似性指标（计算机视觉 / 拓扑）",
      recordCount: objectiveMetrics.length,
      hasNumericValue: objHasNumeric,
      summaryText:
        objectiveMetrics.length === 0
          ? "当前概念暂无客观象似性指标记录（该缺失项在演示数据中用于验证空态处理）。"
          : objHasNumeric
            ? `已收录 ${objectiveMetrics.length} 条客观算法记录，保留原始算法版本、单位与输入图像引用。`
            : `已建立 ${objectiveMetrics.length} 条客观指标模板记录，原始算法数值与版本当前为 null（${MISSING_VALUE}）。`,
      methodologyNote: objSpec.definition ?? PENDING_METHOD_SPEC,
      missingNotice:
        objectiveMetrics.length === 0
          ? "当前概念缺少客观象似性记录，保留空态提示。"
          : objHasNumeric
            ? null
            : "客观数值尚未接入实测，未定义方向前不作高低优劣评判。",
    },
    {
      kind: "complexity",
      title: "视觉复杂度指标",
      recordCount: complexityMetrics.length,
      hasNumericValue: cmpHasNumeric,
      summaryText:
        complexityMetrics.length === 0
          ? "当前概念暂无视觉复杂度指标记录。"
          : cmpHasNumeric
            ? `已收录 ${complexityMetrics.length} 条独立复杂度子指标记录，按单项独立展示。`
            : `已建立 ${complexityMetrics.length} 条复杂度子指标模板记录，计算数值当前为 null（${MISSING_VALUE}）。`,
      methodologyNote: cmpSpec.definition ?? PENDING_METHOD_SPEC,
      missingNotice:
        complexityMetrics.length === 0
          ? "暂无复杂度记录。"
          : cmpHasNumeric
            ? null
            : "各项复杂度子指标保持独立存储，不与其他两类指标合成为总分。",
    },
  ];

  const structuredObservations: string[] = [
    `跨符号覆盖：当前概念已提供 ${availableSystems.length} / ${comparisonSystems.length} 类对照占位图（${availableSystems.map((s) => scriptLabels[s]).join("、") || MISSING_VALUE}）。`,
    missingSystems.length > 0
      ? `缺失图像提示：缺少 ${missingSystems.map((s) => scriptLabels[s]).join("、")} 图像资产，页面按规范展示「暂无图像 / 待补充」，设计活动时请避开缺失文字系统的直接对比。`
      : "四类对照齐备：实物图、甲骨文、东巴文与简体汉字占位结构齐全，适合串联完整四图对照演示流程。",
    concept.expertReviewStatus === "pending"
      ? "审核状态提示：该概念当前标注为「待专家审核」，仅用于展示平台审核状态标识，不作为正式定稿学术释义。"
      : "口径提醒：三类指标目前处于演示模板阶段，分析摘要仅说明数据结构与教学观察方向，不冒充自动算法结论。",
  ];

  const teachingUseHints: string[] = [
    "引入阶段：优先从「实物图」出发，激活幼儿已有生活经验，再并置展示对应符号卡。",
    missingSystems.includes("dongba")
      ? "材料准备：由于该示范概念当前缺少东巴文图像，建议聚焦实物图、甲骨文与简体汉字三者对照。"
      : "多符号对照：将甲骨文、东巴文与简体汉字作为同一概念下的并列文化表达，避免将其讲成单一线性演变。",
    "差异化观察：待实验室正式录入三类指标后，可结合原研究口径的复杂度与主观象似性分布辅助教师调整呈现顺序。",
  ];

  return {
    resourceId: concept.conceptId,
    conceptName: formatText(concept.conceptName),
    conceptStatus: concept.dataStatus,
    expertReviewStatus: concept.expertReviewStatus,
    availableSystems,
    missingSystems,
    indicatorBlocks,
    structuredObservations,
    teachingUseHints,
    serviceMode: CURRENT_SERVICE_MODE,
    resultSource: "template",
    outputStatus: "simulated",
    fallbackUsed: request.resourceId !== concept.conceptId,
    notice:
      "本分析摘要由一期静态数据读取与预置说明模板生成（mode = demo），未调用实时视觉识别或大模型接口；所有缺失研究数值严格保持 null 并显示「暂无数据」。",
    plannedVisualService: {
      status: "planned",
      label: "功能规划中（待接入）",
      description:
        "二期将通过服务端代理接入实验室计算机视觉与拓扑特征分析服务，支持对已授权图像计算客观象似性与视觉复杂度。",
    },
  };
}

/**
 * 2. designActivity()
 * 一期（mode = "demo"）：按年龄段（3–4/4–5/5–6/6–7 岁）、场景（学校/家庭/社会）、
 * 时长与学习目标匹配预置活动模板，显式标注「模拟演示（预置结果）」。
 */
export async function designActivity(request: ActivityRequest): Promise<ActivityResult> {
  const resource = getResource(request.resourceId) ?? getResource("DEMO_A");
  const conceptId = resource?.concept.conceptId ?? "DEMO_A";
  const conceptName = resource?.concept.conceptName ?? "示范概念 A（占位示例）";

  const age = getAgeOption(request.ageGroup);
  const ctx = getContextOption(request.context);
  const dur = getDurationOption(request.duration);
  const goal = getGoalOption(request.learningGoal);

  const hasDongba = Boolean(
    resource?.glyphs.find((g) => g.scriptSystem === "dongba")?.images?.length,
  );

  const ageScaffold: Record<
    AgeGroupOption,
    { focus: string; materialHint: string; interactionStyle: string; transferHint: string }
  > = {
    "3-4": {
      focus: "以多感官触摸、指认实物图与大字号单图配对为主，单次聚焦 1–2 张符号卡",
      materialHint: "大尺寸硬卡实物图与圆角符号卡片（减少同屏视觉干扰）",
      interactionStyle: "短句回应、肢体模仿与指认游戏",
      transferHint: "在熟悉的生活用品或绘本插图中指出同一对象",
    },
    "4-5": {
      focus: "通过实物图与 2–3 类符号卡并列观察，引导幼儿用生活语言描述线条特征",
      materialHint: "实物图卡、甲骨文/简体字对照卡及简易线条描摹板",
      interactionStyle: "看图猜想、小组分享与角色扮演",
      transferHint: "在绘本角或日常对话中尝试讲述“为什么这个符号让人联想到这个实物”",
    },
    "5-6": {
      focus: "开展四图并列观察比较，鼓励幼儿发现不同文字系统表现同一概念的多样视角",
      materialHint: "四图对照操作卡、情境故事底板与可移动符号贴纸",
      interactionStyle: "小组合作分类、创编微型情境故事与同伴交流",
      transferHint: "结合生活或公共场景自主创设符号线索卡并向同伴介绍",
    },
    "6-7": {
      focus: "在跨符号对照基础上建立概念归类意识，探索符号结构、表意线索与生活识读联系",
      materialHint: "跨符号对照记录单、概念归类卡与多场景任务卡",
      interactionStyle: "探究式提问、对比记录与口头汇报",
      transferHint: "在校园标识、阅读材料或博物馆导览中自主发现并记录相关概念符号",
    },
  };

  const contextScaffold: Record<
    EducationContext,
    { opening: string; environment: string; closing: string; roleTitle: string }
  > = {
    school: {
      opening: "在幼儿园集体谈话区出示实物图卡，邀请幼儿分享生活中见过的相关事物。",
      environment: "依托教室白板/展示架与小组操作桌，支持 4–6 名幼儿围坐观察与轮流表达。",
      closing: "将本次对照卡片投放到语言区/文化探索角，供幼儿后续自主操作与讲述。",
      roleTitle: "教师",
    },
    home: {
      opening: "在亲子共读或日常居家交流中，结合家中常见物品或绘本画面引出本次概念。",
      environment: "在安静、光线充足的桌面或阅读角开展 1 对 1 轻松互动，不设计时压力。",
      closing: "将卡片贴在家庭阅读角或冰箱贴板，在未来几天日常聊天时自然回顾。",
      roleTitle: "家长",
    },
    museum: {
      opening: "围绕展厅文物或主题导览图设置“文化小侦探”线索卡，引出对应的现实对象。",
      environment: "结合展陈实物与手持对照卡，引导儿童在真实公共文化空间中边看边说。",
      closing: "邀请儿童在研学折页上勾选发现的符号线索，并与同伴或家长分享最喜欢的发现。",
      roleTitle: "研学导师 / 家长",
    },
  };

  const durationSteps: Record<ActivityDuration, [string, string, string, string]> = {
    "15min": ["3 分钟", "5 分钟", "4 分钟", "3 分钟"],
    "25min": ["5 分钟", "8 分钟", "7 分钟", "5 分钟"],
    "40min": ["6 分钟", "12 分钟", "14 分钟", "8 分钟"],
  };

  const ageInfo = ageScaffold[request.ageGroup];
  const ctxInfo = contextScaffold[request.context];
  const [d1, d2, d3, d4] = durationSteps[request.duration];

  const isExactPreset =
    conceptId === "DEMO_A" &&
    (request.ageGroup === "4-5" || request.ageGroup === "5-6") &&
    request.context === "school";

  const fallbackNote = isExactPreset
    ? null
    : `当前条件（${conceptName} · ${age.label} · ${ctx.label}）已按通用预置活动框架自动适配适用范围；若存在缺失文字系统（如${hasDongba ? "当前概念四图结构完整" : "当前概念缺少东巴文占位图"}），步骤中已同步调整材料说明。`;

  const symbolListText = hasDongba
    ? "实物图、甲骨文、东巴文与简体汉字占位对照卡"
    : "实物图、甲骨文与简体汉字占位对照卡（当前概念东巴文为缺失空态，本轮暂不纳入对照）";

  const steps: ActivityStepItem[] = [
    {
      phase: "环节 1 · 情境导入",
      duration: d1,
      title: "从现实对象唤醒生活经验",
      description: `${ctxInfo.opening}围绕「${conceptName}」，引导儿童先说出自己对这一对象的直观印象，再引出跨符号探索任务。`,
      teacherPrompt: `“我们先看看这张实物图卡，你在生活或故事里见过它吗？如果让你用简单几笔把它画下来，你会先画哪一部分？”`,
    },
    {
      phase: "环节 2 · 多符号对照观察",
      duration: d2,
      title: "同一概念下的跨符号特征发现",
      description: `依次呈现${symbolListText}。${ageInfo.focus}。明确向儿童传递“不同地区与时代的人们用不同符号记录同一个对象”的概念对应视角。`,
      teacherPrompt: `“把这张古文字卡片放在实物图旁边看一看，你发现了哪些弯弯的或直直的线条？它让你想到了实物的哪一个地方？”`,
    },
    {
      phase: "环节 3 · 情境互动与表达",
      duration: d3,
      title: `围绕「${goal.label}」开展${ctx.label}互动`,
      description: `${ctxInfo.environment}采用${ageInfo.interactionStyle}的方式，让儿童尝试将实物卡与对应符号卡配对，并用自己的话解释配对理由。`,
      teacherPrompt: `“刚才你把这两张卡片放在一起，能当小老师讲讲你的发现吗？还有没有别的看图角度？”`,
    },
    {
      phase: "环节 4 · 温和回顾与延伸",
      duration: d4,
      title: "情境迁移与后续观察衔接",
      description: `${ctxInfo.closing}${ageInfo.transferHint}。衔接后续匿名演示任务结构，观察儿童在新提示下的表达变化。`,
      teacherPrompt: `“今天你最喜欢哪一张符号卡片？下次我们在绘本或外出参观时再遇到它，我们可以怎么跟朋友介绍它？”`,
    },
  ];

  return {
    templateId: `TPL_${conceptId}_${request.ageGroup}_${request.context}_${request.learningGoal}`,
    resourceId: conceptId,
    conceptName,
    title: `「${conceptName}」${ctx.label}情境文化探索活动（${age.shortLabel}）`,
    ageGroup: request.ageGroup,
    ageGroupLabel: age.label,
    context: request.context,
    contextLabel: ctx.label,
    duration: request.duration,
    durationLabel: dur.label,
    learningGoal: request.learningGoal,
    learningGoalLabel: goal.label,
    objectives: [
      `感知「${conceptName}」在实物图与多文字系统中的概念对应关系（按同一对象/概念跨符号对照呈现）。`,
      `紧扣「${goal.label}」：${goal.focus}。`,
      `在${ctx.label}环境中，鼓励 ${age.label} 儿童用自然语言表达视觉观察与个人联想。`,
    ],
    materials: [
      symbolListText,
      ageInfo.materialHint,
      `${ctx.label}场景提示卡与温和鼓励贴纸（仅用于正向互动，不作排名打分）`,
      "教师/家长观察记录便签（仅记录可观察行为，不记录儿童敏感身份信息）",
    ],
    steps,
    teacherPrompts: [
      `${ctxInfo.roleTitle}开场引导：“今天我们不急着背字，而是像小侦探一样，看看同一件东西在不同符号里长什么样。”`,
      "观察追问：“你是从哪一条线条或哪一个形状认出来的？如果换个方向看，它还像什么？”",
      "正向反馈：“你注意到了很细微的弯折特征，这个观察角度特别有意思！”",
      "差异接纳：“每个小朋友看到的联想点都可以不一样，我们一起听听不同想法。”",
    ],
    observableBehaviors: [
      "能主动注视实物图与文字符号卡，并指向至少一处自己关注的形态细节。",
      "能尝试用生活词汇或手势描述符号线条与实物外形的视觉关联。",
      "能在配对或情境游戏中保持探索兴趣，愿意表达自己的想法或向同伴/成人提问。",
      "在活动延伸阶段，能在新的绘本或场景卡片中再次识别出同一概念对应的符号线索。",
    ],
    evaluationTasks: [
      "前测示意：在未讲解前观察儿童对实物图与古文字占位卡的初步配对反应。",
      "过程观察：记录儿童在多符号对比环节中的口头描述、指认与提问表现。",
      "后测/迁移示意：结合「匿名儿童学习任务演示」中的符号辨认与情境迁移题观察变化。",
    ],
    applicableScope: `适用于 ${age.label} · ${ctx.label} · ${dur.label}；所用年龄段仅用于选择演示活动模板，不代表主观象似性研究分组。`,
    fallbackNote,
    serviceMode: CURRENT_SERVICE_MODE,
    resultSource: "template",
    outputStatus: "simulated",
    boundaryNotice:
      "本方案为「模拟演示（预置结果）」，由一期本地活动模板生成，非真实大模型实时输出；观察要点聚焦可观察教学行为，不构成任何发展评价或临床诊断标准。",
  };
}

/**
 * 3. runLearningTask()
 * 一期（mode = "demo"）：基于前端预置规则返回匿名演示任务的温和反馈，
 * 严禁采集儿童姓名/学校/班级等 PII，并说明正式计分规则待实验室确认。
 */
export async function runLearningTask(
  request: LearningTaskRequest,
): Promise<LearningTaskFeedback> {
  const tasks = getDemoTasksForConcept(request.conceptId);
  const task = tasks.find((item) => item.taskId === request.taskId) ?? tasks[0];
  const option =
    task.options.find((item) => item.optionId === request.selectedOptionId) ?? task.options[0];

  return {
    sessionId: request.sessionId,
    conceptId: request.conceptId,
    taskId: task.taskId,
    selectedOptionId: option.optionId,
    selectedLabel: option.label,
    stage: task.stage,
    taskType: task.taskType,
    dimensionLabel: task.dimensionLabel,
    matchedReference: option.isReference,
    feedbackText: option.feedbackText,
    observationCue: option.isReference
      ? `可观察要点：本次演示选择与「${task.dimensionLabel}」示例引导方向一致，可继续开展情境表达。`
      : `可观察要点：本次选择体现了不同的观察切入点，实际教学中可放慢节奏并结合实物线索再次引导。`,
    scoringNotice:
      "模拟演示反馈：当前为前端规则演示，正式任务答案、测评效度与计分标准须待实验室提供并审核后启用。",
    recordedAt: new Date().toISOString(),
    serviceMode: CURRENT_SERVICE_MODE,
    resultSource: "template",
    outputStatus: "simulated",
  };
}

/**
 * 4. evaluateLearning()
 * 一期（mode = "demo"）：汇总匿名会话作答情况（或载入预置演示记录），
 * 区分原始演示记录与标准化分数（保持 null），按前测/过程/后测组织对比结构。
 */
export async function evaluateLearning(
  request: EvaluateLearningRequest,
): Promise<LearningEvaluationSummary> {
  const tasks = getDemoTasksForConcept(request.conceptId);
  const isPresetDemo = Boolean(request.usePresetDemo);

  const effectiveResponses: AnonymousTaskResponse[] = isPresetDemo
    ? tasks.map((task, idx) => {
        // 预置演示记录：前测选探索项、过程与后测与示例方向一致，直观呈现「过程变化示意结构」
        const chosen =
          idx === 0
            ? task.options[2] ?? task.options[0]
            : task.options.find((opt) => opt.isReference) ?? task.options[0];
        return {
          taskId: task.taskId,
          stage: task.stage,
          taskType: task.taskType,
          dimensionLabel: task.dimensionLabel,
          selectedOptionId: chosen.optionId,
          selectedLabel: chosen.label,
          matchedReference: chosen.isReference,
          recordedAt: new Date().toISOString(),
        };
      })
    : request.responses;

  const responseMap = new Map(effectiveResponses.map((r) => [r.taskId, r]));
  const incompleteTaskIds = tasks
    .filter((task) => !responseMap.has(task.taskId))
    .map((task) => task.taskId);

  const stageMeta: readonly { stage: DemoTaskStage; label: string }[] = [
    { stage: "pretest", label: "前测示意" },
    { stage: "process", label: "过程示意" },
    { stage: "posttest", label: "后测 / 迁移示意" },
  ];

  const stageRows: StageEvaluationRow[] = stageMeta.map(({ stage, label }) => {
    const stageTasks = tasks.filter((t) => t.stage === stage);
    const stageResponses = stageTasks
      .map((t) => responseMap.get(t.taskId))
      .filter((r): r is AnonymousTaskResponse => Boolean(r));
    const aligned = stageResponses.filter((r) => r.matchedReference).length;
    const completed = stageResponses.length;
    const total = stageTasks.length;

    const completionRatePercent =
      completed === 0 ? null : Math.round((completed / total) * 100);

    let rawSummary: string;
    let interpretation: string;

    if (completed === 0) {
      rawSummary = `未完成（0 / ${total} 题）`;
      interpretation = "该阶段尚未作答，按缺失项保留记录，不补填分数；可返回演示任务页补做。";
    } else if (completed < total) {
      rawSummary = `部分完成（已完成 ${completed} / ${total} 题，示例一致 ${aligned} 项）`;
      interpretation = "当前仅完成部分示范题，建议补做剩余题目以查看完整的阶段过程结构。";
    } else {
      rawSummary = `已完成 ${completed} / ${total} 题（示例参考一致 ${aligned} / ${total} 项）`;
      interpretation =
        aligned === total
          ? `在「${label}」环节中，本次演示选择与示例引导方向保持一致，可作为后续情境延伸的参考起点。`
          : `在「${label}」环节中呈现出多元探索路径（示例一致 ${aligned}/${total}），提示教学中可增加实物与符号并置观察支架。`;
    }

    return {
      stage,
      stageLabel: label,
      totalTasks: total,
      completedTasks: completed,
      referenceAlignedCount: aligned,
      completionRatePercent,
      rawSummary,
      standardizedScore: null,
      interpretation,
    };
  });

  const dimensionRows: DimensionEvaluationRow[] = tasks.map((task) => {
    const resp = responseMap.get(task.taskId);
    return {
      dimensionId: task.taskId,
      dimensionLabel: task.dimensionLabel,
      verificationTag: "示例维度（待实验室审定）",
      completed: Boolean(resp),
      rawRecord: resp
        ? `已作答 · ${resp.matchedReference ? "与示例引导一致" : "探索性选项"}（${resp.selectedLabel}）`
        : "未作答（缺项保留）",
      standardizedScore: null,
      educationalNote: resp
        ? resp.matchedReference
          ? `在「${task.taskTypeLabel}」示范项中呈现出清晰的观察线索关联，可在下一轮活动中拓展至新场景。`
          : `在「${task.taskTypeLabel}」示范项中选择了探索性选项，建议通过实物提示与口语对话提供温和支架。`
        : "尚未完成该维度对应的示范题，返回任务页完成后可即时更新展示。",
    };
  });

  const completedTasks = tasks.length - incompleteTaskIds.length;

  const changeSummary = isPresetDemo
    ? "预置演示轨迹展示了从前测探索状态进入过程观察与后测迁移的示意对比结构，用于演示报告版式与字段口径（非真实儿童数据）。"
    : completedTasks === 0
      ? "当前匿名会话尚无作答记录；您可点击「载入预置演示报告」预览报告结构，或前往完成演示任务。"
      : incompleteTaskIds.length > 0
        ? `当前匿名会话已完成 ${completedTasks} / ${tasks.length} 道示范题，仍有 ${incompleteTaskIds.length} 道未完成，报告已按缺项如实标示。`
        : `当前匿名会话已完成全部 ${tasks.length} 道示范题，以下按前测、过程与后测结构呈现演示过程记录与教育支持建议。`;

  return {
    sessionId: request.sessionId,
    conceptId: request.conceptId,
    isPresetDemo,
    totalTasks: tasks.length,
    completedTasks,
    incompleteTaskIds,
    stageRows,
    dimensionRows,
    changeSummary,
    scoringDisclaimer:
      "原始演示记录与标准化分数严格区分；当前未接入实验室常模与已验证计分规则，所有标准化分数字段保留 null 并显示「暂无数据」。",
    serviceMode: CURRENT_SERVICE_MODE,
    resultSource: "template",
    outputStatus: "simulated",
  };
}

/**
 * 5. generateReport()
 * 一期（mode = "demo"）：基于匿名任务汇总生成结构化演示报告与教育支持建议，
 * 严禁输出任何临床诊断、发展障碍判断或儿童稳定能力结论。
 */
export async function generateReport(
  request: GenerateReportRequest,
): Promise<LearningReportResult> {
  const resource = getResource(request.conceptId) ?? getResource("DEMO_A");
  const conceptId = resource?.concept.conceptId ?? "DEMO_A";
  const conceptName = resource?.concept.conceptName ?? "示范概念 A（占位示例）";
  const ageLabel = request.ageGroup ? getAgeOption(request.ageGroup).label : "4–5 岁（中班 · 默认演示参数）";
  const contextLabel = request.context ? getContextOption(request.context).label : "学校（幼儿园 · 默认演示参数）";

  const { evaluation } = request;
  const hasIncomplete = evaluation.incompleteTaskIds.length > 0;
  const hasExploringChoice = evaluation.dimensionRows.some(
    (d) => d.completed && d.rawRecord.includes("探索性选项"),
  );

  const educationalSupportSuggestions: EducationalSupportSuggestion[] = [
    {
      category: "资源对照支持",
      title: "回到四图对照区强化视觉线索支架",
      detail: hasExploringChoice
        ? `针对「${conceptName}」中出现探索性选择的环节，建议回到资源详情页放大展示实物图与符号卡，先聊轮廓相似点再逐步过渡到多符号对比。`
        : `可在「${conceptName}」四图对照基础上，进一步比较不同示范概念的图像结构与来源说明，丰富幼儿的跨符号观察经验。`,
      targetLinkLabel: "返回资源详情页",
      targetHref: `/resources/${encodeURIComponent(conceptId)}/`,
    },
    {
      category: "活动方案迭代",
      title: "按年龄与场景微调下一轮情境活动",
      detail: `结合本次匿名演示的反馈，可在活动设计页切换不同年龄段（3–7 岁）或场景（学校 / 家庭 / 博物馆），调整互动时长与教师/家长引导语。`,
      targetLinkLabel: "前往调整活动设计",
      targetHref: `/application/activity-design/?concept=${encodeURIComponent(conceptId)}`,
    },
    {
      category: "观察记录建议",
      title: "保持过程性、可观察的日常记录方式",
      detail:
        "日常教学或亲子共读中，建议用简短便签记录幼儿的口头联想与指认动作，重视兴趣激发与文化体验，避免以单次作答衡量儿童能力。",
      targetLinkLabel: "查看资源特征分析",
      targetHref: `/application/resource-analysis/?concept=${encodeURIComponent(conceptId)}`,
    },
    {
      category: hasIncomplete ? "补做与体验闭环" : "跨场景迁移延伸",
      title: hasIncomplete ? "返回补做未完成的示范任务项" : "在生活与公共文化场景中自然复现",
      detail: hasIncomplete
        ? `当前仍有 ${evaluation.incompleteTaskIds.length} 道示范题未作答，可返回匿名演示任务页补做，体验完整的前测—过程—后测结构。`
        : "可在绘本阅读、家庭生活对话或博物馆参观时再次回顾该概念对应的符号线索，鼓励儿童用自己的故事讲述新发现。",
      targetLinkLabel: hasIncomplete ? "返回补做演示任务" : "再体验一轮演示任务",
      targetHref: `/application/learning-demo/?concept=${encodeURIComponent(conceptId)}`,
    },
  ];

  return {
    reportId: `RPT-${evaluation.sessionId}`,
    sessionId: evaluation.sessionId,
    conceptId,
    conceptName,
    ageGroupLabel: ageLabel,
    contextLabel,
    generatedAt: new Date().toLocaleString("zh-CN", { hour12: false }),
    isPresetReport: evaluation.isPresetDemo,
    completionOverview: {
      completedTasks: evaluation.completedTasks,
      totalTasks: evaluation.totalTasks,
      statusText: evaluation.isPresetDemo
        ? `预置演示轨迹（${evaluation.completedTasks} / ${evaluation.totalTasks} 项）`
        : `匿名会话作答（${evaluation.completedTasks} / ${evaluation.totalTasks} 项）`,
    },
    stageComparison: evaluation.stageRows,
    dimensions: evaluation.dimensionRows,
    educationalSupportSuggestions,
    ethicsDisclaimer:
      "伦理与使用边界声明：本报告基于公开演示模式下的匿名交互记录或预置模板生成，不包含任何儿童可识别个人信息。报告内容仅用于展示平台评价结构并提供面向教学的教育支持建议，严禁用于个体发展评价，绝不输出任何医学、心理或教育层面的临床判断，亦不将单次任务表现解读为儿童稳定能力。",
    serviceMode: CURRENT_SERVICE_MODE,
    resultSource: "template",
    outputStatus: "simulated",
  };
}
