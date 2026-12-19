import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { dataStatusLabels } from "@/lib/data/vocabulary";

const stops = [1, 2, 3, 4, 5];

export function LearnerProfile({ concept }: { concept: string }) {
  const [grade, setGrade] = useState("中班");
  const [age, setAge] = useState("4.5");
  const [literacy, setLiteracy] = useState("5");
  const [experience, setExperience] = useState(1);
  const [scene, setScene] = useState("学校（幼儿园）");
  const [matched, setMatched] = useState(false);
  const sample = grade === "中班" && scene === "学校（幼儿园）";

  function chooseStop(n: number) {
    if (experience === n) return;
    setExperience(n);
    setMatched(false);
  }
  return (
    <aside className="water-profile" aria-labelledby="learner-heading">
      <h3 id="learner-heading">学习者与情境</h3>
      <form
        autoComplete="off"
        onChange={() => setMatched(false)}
        onSubmit={(e) => {
          e.preventDefault();
          setMatched(true);
        }}
      >
        <div className="learner-fields">
          <label>
            教学班级
            <select value={grade} onChange={(e) => setGrade(e.target.value)}>
              {["中班", "大班", "小班", "托班"].map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </label>
          <label>
            年龄（岁）
            <input
              required
              type="number"
              step="0.1"
              min="0.1"
              max="10"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </label>
          <label>
            识字量（个）
            <input
              required
              type="number"
              step="1"
              min="0"
              value={literacy}
              onChange={(e) => setLiteracy(e.target.value)}
            />
          </label>
        </div>
        <div className="experience-slider">
          <div className="folio-row">
            <label htmlFor="experience">已有经验</label>
            <output htmlFor="experience" aria-live="off">
              {experience} / 5
            </output>
          </div>
          <div className="slider-track">
            <div className="slider-stops" aria-hidden>
              <span style={{ width: (experience - 1) * 25 + "%" }} />
              {stops.map((n) => (
                <i key={n} className={n <= experience ? "filled" : undefined} />
              ))}
            </div>
            <input
              type="range"
              id="experience"
              min="1"
              max="5"
              step="1"
              value={experience}
              aria-valuetext={"第 " + experience + " 档，共 5 档"}
              onChange={(e) => chooseStop(Number(e.target.value))}
            />
          </div>
          <div className="slider-steps" role="group" aria-label="选择经验档位">
            {stops.map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={experience === n}
                aria-label={"已有经验第 " + n + " 档"}
                onClick={() => chooseStop(n)}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
        <label>
          学习情境
          <select value={scene} onChange={(e) => setScene(e.target.value)}>
            {["学校（幼儿园）", "家庭", "社会"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <button className="btn-primary">
          查看匹配结果
          <ChevronRight size={18} aria-hidden />
        </button>
      </form>
      <p className="paper-note">{dataStatusLabels.simulated}</p>
      <div role="status">
        {matched && (
          <div className="profile-result">
            <h4>{sample ? "甲骨文「" + concept + "」 · 中班幼儿园案例" : "当前提供中班幼儿园案例，供参考。"}</h4>
            <p>
              {grade} · {age} 岁 · 识字量 {literacy} 个 · 已有经验 {experience} 档 · {scene}
            </p>
            <a href="#activity" className="go">
              查看活动与游戏
              <ChevronRight aria-hidden />
            </a>
          </div>
        )}
      </div>
    </aside>
  );
}
