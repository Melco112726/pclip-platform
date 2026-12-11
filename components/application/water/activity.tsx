import { assetPath } from "@/lib/paths";

const cards = [
  { file: "card-river", label: "溪水照片卡" },
  { file: "card-oracle", label: "甲骨文字卡" },
  { file: "card-modern", label: "现代汉字卡" },
];

export function WaterActivity() {
  return (
    <div className="water-activity">
      <section className="water-schedule">
        <div><h2>教学安排</h2><a className="text-link" href="https://zika-ku.pages.dev/">查看字卡库课次</a></div>
        <dl><div><dt>中班</dt><dd>10 月第 3 周、第 4 周</dd></div>
          <div><dt>大班</dt><dd>10 月第 2 周、第 3 周，11 月第 1 周</dd></div></dl>
      </section>
      <section><h2>水的造字故事</h2>
        <div className="water-media">
          <figure><img src={assetPath("/assets/water/storybook.webp")} alt="仓颉站在溪水中，手拿树枝，身后是弯弯的河流" /><figcaption>绘本画面</figcaption></figure>
          <figure><video controls playsInline preload="metadata" poster={assetPath("/assets/water/story-poster.webp")} aria-label="播放水的造字故事" src={assetPath("/assets/water/water-story-clip.mp4")} /><figcaption>水的造字故事 · 23 秒</figcaption></figure>
        </div>
        <p className="water-story">仓颉来到哗哗流水的小河，河水溅起亮晶晶的小水珠。他认真看着流水的模样，把弯弯的河水和小水珠画下来——"这就是水，它可以长这样"</p>
      </section>
      <section><h2>自主游戏任务</h2>
        <div className="water-cards">{cards.map(card => <figure key={card.file}>
          <img src={assetPath("/assets/water/" + card.file + ".webp")} alt={card.label} />
          <figcaption>{card.label}</figcaption></figure>)}</div>
        <p className="water-story">找出小河照片，把最像流水的字卡放在它旁边，再把今天的“水”字也摆过来吧！</p>
      </section>
    </div>
  );
}
