import { labName } from "@/lib/routes";

export const metadata = { title: "团队" };

const roles = [
  ["课题负责人", "统筹研究方向与项目推进"],
  ["古文字方向顾问", "支持字形资料与专业内容审核"],
  ["儿童发展方向顾问", "支持认知研究与教育应用"],
];
const work = [
  ["字形资料整理", "概念映射、图像与出处核对"],
  ["儿童认知实验", "象似性评价与符号学习研究"],
  ["教学活动设计", "将研究材料转化为可实施的活动"],
];

export default function TeamPage() {
  return (
    <div className="site-container paper-page">
      <header>
        <p className="paper-kicker">团队</p>
        <h1 className="paper-title">让文字研究，<br />与儿童学习相遇</h1>
        <p className="paper-lead">{labName}关注不同文字怎样描绘同一个对象，以及儿童如何在观察、比较和共读中认识字形。</p>
        <p className="paper-status">团队成员名单与联系渠道将在确认后统一公布。</p>
      </header>
      <section className="paper-section">
        <h2 className="paper-heading">课题组与学术指导</h2>
        <dl className="grid gap-4 md:grid-cols-3 md:gap-7">
          {roles.map(([name, description]) => (
            <div key={name} className="paper-ruled">
              <dt className="font-semibold">{name}</dt>
              <dd className="mt-1 text-sm text-secondary">{description}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="paper-section paper-split">
        <div>
          <h2 className="paper-heading">研究与实验工作</h2>
          <p className="paper-lead">围绕资料、研究和教育实践展开协作。</p>
        </div>
        <dl className="divide-y divide-rule">
          {work.map(([name, description]) => (
            <div key={name} className="grid gap-1 py-3 first:pt-0 md:grid-cols-[8rem_1fr]">
              <dt className="text-sm font-semibold">{name}</dt>
              <dd className="text-sm text-secondary">{description}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section id="join" className="paper-section scroll-mt-24 bg-accent-tint px-6 pb-6">
        <h2 className="paper-heading">加入我们</h2>
        <p className="paper-lead">欢迎关注古文字、儿童发展与教育实践的同学和研究者参与。</p>
      </section>
    </div>
  );
}
