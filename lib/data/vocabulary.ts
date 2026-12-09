export const dataStatusLabels = {
  real: "真实数据",
  expert: "专家整理",
  demo: "演示数据（非真实研究结果）",
  simulated: "模拟演示（预置结果）",
  planned: "功能规划中（待接入）",
} as const;

export const scriptLabels = {
  object: "实物图",
  oracle_bone: "甲骨文",
  dongba: "东巴文",
  simplified_hanzi: "简体字",
  other: "其他文字",
} as const;

export const scriptAssetFolders = {
  object: "objects",
  oracle_bone: "oracle-bone",
  dongba: "dongba",
  simplified_hanzi: "simplified-chinese",
  other: "other",
} as const satisfies Record<keyof typeof scriptLabels, string>;

export const reviewStatusLabels = {
  pending: "待专家审核",
  reviewed: "已审核",
} as const;

export const indicatorLabels = {
  subjective: "主观象似性",
  objective: "客观象似性",
  complexity: "视觉复杂度",
} as const;

export const comparisonSystems = [
  "object",
  "oracle_bone",
  "dongba",
  "simplified_hanzi",
] as const;

export const relationTypeLabels = {
  concept_correspondence: "概念对应",
  object_correspondence: "对象对应",
  semantic_correspondence: "语义对应",
  form_association: "形态关联",
} as const;

export const methodFamilyLabels = {
  computer_vision: "计算机视觉",
  topology: "拓扑",
  other: "其他方法",
} as const;

export const licenseStatusLabels = {
  placeholder: "占位示意（待核实正式版权）",
  confirmed: "已确认授权",
  pending: "待核实",
  restricted: "仅内部使用",
} as const;

export const sourceTypeLabels = {
  literature: "学术文献",
  collection: "采集记录",
  study: "研究项目",
  algorithm: "算法说明",
  placeholder: "演示模板",
  other: "其他来源",
} as const;

export const MISSING_VALUE = "暂无数据";
export const UNPROVIDED_VALUE = "未提供";
export const PENDING_METHOD_SPEC = "待实验室专业口径确认";
