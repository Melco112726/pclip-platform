export const siteName = "象形文字适幼大模型智能平台";
export const siteEnglishName = "Pictographic Culture & Learning Intelligence Platform";
export const labName = "儿童文化与脑智实验室";

// 旧页面的面包屑不依赖主菜单顺序。测试集和训练集各自保留独立地址。
export const testSet = { href: "/resources/", label: "测试集" };
export const kindergarten = { href: "/application/", label: "幼儿园应用" };

export const sections = {
  research: { href: "/research/", label: "形象与中华文化脑研究", short: "文化脑研究" },
  corpus: { href: "/corpus/", label: "全球象形文字语料库", short: "语料库" },
  training: { href: "/training-set/", label: "数据训练集", short: "训练集" },
  books: { href: "/picture-books/", label: "发生学绘本" },
  primary: { href: "/application/primary-school/", label: "小学应用" },
  overseas: { href: "/application/overseas-chinese/", label: "海外华文应用" },
  international: { href: "/application/international-chinese/", label: "国际汉语应用" },
} as const;

export const navigation = [
  { href: "/", label: "主页" },
  sections.research,
  sections.corpus,
  sections.training,
  { href: "/model/", label: "模型" },
  {
    label: "应用",
    children: [kindergarten, sections.primary, sections.overseas, sections.international],
  },
  sections.books,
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
