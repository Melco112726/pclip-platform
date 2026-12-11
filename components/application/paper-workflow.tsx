import Link from "next/link";

const steps = [
  {
    title: "资源测评",
    description: "对照马和字形，分别查看主观象似性、客观象似性与视觉复杂度。",
    href: "/resources/",
  },
  {
    title: "情境活动设计",
    description: "以幼儿园中班为例，按年龄、时长和场景生成一次看图找字的活动草案。",
    href: "/model/",
  },
  {
    title: "匿名学习任务",
    description: "体验图字配对、形态观察与情境任务，查看每道题的提示。",
    href: "/application/",
  },
  {
    title: "学习表现报告",
    description: "回看演示任务的完成情况，获取下一次活动的教学建议。",
  },
];

export function PaperWorkflow({ heading, showLinks = false }: { heading: string; showLinks?: boolean }) {
  return (
    <section className="paper-section">
      <h2 className="paper-heading">{heading}</h2>
      <ol className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 md:gap-5">
        {steps.map(({ title, description, href }, index) => (
          <li key={title} className="paper-ruled">
            <h3 className="mb-1.5 text-[17px] font-semibold">
              <span className="mr-2 text-accent" aria-hidden>{index + 1}</span>
              {showLinks && href ? <Link href={href} className="text-link font-semibold">{title}</Link> : title}
            </h3>
            <p className="text-sm text-secondary">{description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
