export const siteName = "象形文字适幼大模型智能平台";
export const siteEnglishName = "Pictographic Culture & Learning Intelligence Platform";
export const labName = "儿童文化与脑智实验室";

export const navigation = [
  { href: "/", label: "主页" },
  { href: "/resources/", label: "测试集" },
  { href: "/model/", label: "模型" },
  { href: "/application/", label: "应用体验" },
  { href: "/team/", label: "团队" },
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
