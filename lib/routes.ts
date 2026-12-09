export const siteName = "象形文字文化教育智能平台";
export const labName = "儿童文化与脑智实验室";

export const navigation = [
  { href: "/", label: "首页" },
  { href: "/resources/", label: "资源库" },
  { href: "/metrics/", label: "指标体系" },
  { href: "/application/", label: "应用体验" },
  { href: "/model/", label: "模型技术" },
  { href: "/evaluation/", label: "测试案例" },
  { href: "/about/", label: "关于" },
] as const;

export const metricsPages = [
  { href: "/metrics/subjective-similarity/", label: "主观象似性" },
  { href: "/metrics/objective-similarity/", label: "客观象似性" },
  { href: "/metrics/visual-complexity/", label: "视觉复杂度" },
] as const;

export const applicationPages = [
  { href: "/application/resource-analysis/", label: "资源特征分析" },
  { href: "/application/activity-design/", label: "情境化活动设计" },
  { href: "/application/learning-demo/", label: "匿名儿童学习任务演示" },
  { href: "/application/learning-report/", label: "学习表现报告" },
] as const;

export function resourceHref(conceptId: string) {
  return "/resources/" + encodeURIComponent(conceptId) + "/";
}
