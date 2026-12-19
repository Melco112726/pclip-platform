import Link from "next/link";
import { dataStatusLabels } from "@/lib/data/vocabulary";

export const metadata = { title: "隐私政策" };

const sections = [
  {
    id: "children",
    title: "儿童信息",
    text: "公开演示版不收集儿童姓名、照片、所在学校及班级、录音、联系方式或其他可识别个体的记录。教学班级只用于选择年龄段。",
  },
  {
    id: "tasks",
    title: "匿名学习任务",
    text: "「水」和「鱼」的体验选项只在当前页面使用。「马」的匿名任务在当前浏览器标签页临时保存演示记录。网站不上传作答数据。",
  },
  {
    id: "reports",
    title: "报告用途",
    text: "学习表现报告仅供教学与家庭共读参考，不作临床诊断或发展障碍判断。",
  },
  {
    id: "missing-data",
    title: "缺失资料",
    text: "尚未提供的研究数值显示为「暂无数据」或「未提供」，不以 0 代替。",
  },
  {
    id: "metrics",
    title: "指标解读",
    text: "幼儿主观象似性、客观象似性与视觉复杂度分别记录和展示。不同年龄组、量表或算法版本分开比较，不计算综合分数。",
  },
  {
    id: "images",
    title: "图像与字形",
    text: "实物、甲骨文、东巴文与简体汉字按同一现实概念并列呈现。各图的位置不代表历史演变关系。首页的课堂实拍仅展示活动场景，已避开儿童正脸、姓名等信息。团队页的工作台为示意插画。",
  },
  {
    id: "hosting",
    title: "静态托管",
    text: "本站以静态网页发布。前端不包含外部接口密钥，也不存储儿童原始测评文件。",
  },
  { id: "data-status", title: "站内资料状态" },
  { id: "contact", title: "联系与反馈" },
];
const labels = [
  ["real", "实验室已采集、计算或核验的研究数据。"],
  ["expert", "专业人员整理的资料，注明审核情况与出处。"],
  ["demo", "用于展示页面、图表或活动结构的样例。"],
  ["simulated", "由本地预置规则生成的演示输出。"],
  ["planned", "等待接入的模型服务、视觉算法或测试。"],
] as const;

function numberedTitle(title: string, index: number) {
  return `${String(index + 1).padStart(2, "0")}　${title}`;
}

export default function PrivacyPage() {
  return (
    <div className="site-container paper-page subpage privacy">
      <header>
        <p className="paper-kicker">数据与使用说明</p>
        <h1 className="paper-title">隐私政策</h1>
        <p className="paper-lead">公开演示版的数据使用与儿童隐私说明。</p>
        <p className="paper-note mt-2">
          最后更新于 <time dateTime="2026-12-19">2026 年 12 月 19 日</time>
        </p>
        <p className="paper-status">涉及儿童数据的正式条款待指导老师审核。</p>
      </header>
      <div className="privacy-sections">
        <nav aria-label="隐私政策目录" className="border-b border-rule pb-4 md:border-0 md:pb-0">
          <ol className="grid grid-cols-2 gap-x-3 md:grid-cols-1">
            {sections.map(({ id, title }, index) => (
              <li key={id}>
                <a href={`#${id}`} className="text-link inline-flex min-h-11 items-center text-sm">
                  {numberedTitle(title, index)}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <article className="folio">
          {sections.map(({ id, title, text }, index) => (
            <section key={id} id={id} tabIndex={-1} className="scroll-mt-24">
              <h2 className="mb-2 text-lg font-semibold md:text-[19px]">
                {numberedTitle(title, index)}
              </h2>
              {text && <p className="text-sm leading-[1.8] text-secondary">{text}</p>}
              {id === "data-status" && (
                <dl className="space-y-1 text-sm leading-[1.8]">
                  {labels.map(([key, meaning]) => (
                    <div key={key}>
                      <dt className="inline font-medium">{dataStatusLabels[key]}</dt>
                      {"　"}
                      <dd className="inline text-secondary">{meaning}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {id === "contact" && (
                <p className="text-sm leading-[1.8] text-secondary">
                  实验室的联系渠道将在
                  <Link href="/team/#join" className="text-link underline underline-offset-4">
                    团队页面
                  </Link>
                  统一公布。
                </p>
              )}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
