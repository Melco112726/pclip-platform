# 象形文字适幼大模型智能平台（PCLIP）

> **项目单位**：儿童文化与脑智实验室  
> **英文全称**：Pictographic Culture & Learning Intelligence Platform（PCLIP）  
> **当前版本**：V1.0 演示原型（纯静态导出，零后端与零密钥依赖）  
> **在线演示地址**：https://melco112726.github.io/pclip-platform/

PCLIP 围绕「**符号资源特征 → 儿童感知与理解 → 情境化学习 → 学习表现评价**」的闭环研究与教育应用逻辑，以同一现实对象或概念下的**实物图、甲骨文、东巴文、简体汉字**跨符号对照为入口，独立呈现**幼儿主观象似性**、**客观象似性（计算机视觉 / 拓扑）**与**视觉复杂度**三类原始指标，并提供端到端可交互应用演示原型。

---

## 一、快速启动与本地验证

推荐使用 **Node.js 24**（见 [`.nvmrc`](.nvmrc)，`package.json` 要求 `>=22.12.0`）。

```sh
# 1. 安装锁定依赖
npm ci

# 2. 启动本地开发服务器（默认 http://localhost:3000）
npm run dev

# 3. 单独运行 7 表校验与「水」「鱼」的查字、材料、分组和刻度测试
npm run validate:data

# 4. TypeScript 静态类型检查
npx tsc --noEmit

# 5. 纯静态构建（先自动执行 validate:data，再导出静态站点至 out/）
# 5a. 根路径模式（适用于 Cloudflare Pages / 自定义根域名）
npm run build

# 5b. 子路径模式（复现 GitHub Pages /pclip-platform 部署）
NEXT_PUBLIC_BASE_PATH=/pclip-platform npm run build
```

---

## 二、技术栈与目录结构

- **技术底座**：Next.js 16（App Router，`output: "export"`，`trailingSlash: true`，`images: { unoptimized: true }`）+ React 19 + TypeScript + Tailwind CSS 4 + Lucide React + Recharts + Zod
- **设计依据**：[docs/设计.md](docs/设计.md)（已冻结唯一架构依据）、[docs/data-dictionary.md](docs/data-dictionary.md)（数据字典与替换指南）、[docs/architecture-map.html](docs/architecture-map.html)（交互式架构总图）

```text
.
├── app/                         # 25 个页面路由，共导出 27 个内容页（含 3 个示范概念详情）
├── components/
│   ├── application/             # 资源分析、活动设计、匿名任务演示、学习报告交互组件
│   ├── charts/                  # Recharts 中性学术柱状图与同步可读数据表
│   ├── layout/                  # 全站导航、面包屑、PageShell 与指标页框架
│   ├── metrics/                 # 口径与方法说明卡、指标筛选器、三类独立数据表
│   ├── resource/                # 样例翻页、四图对照与放大查验、缺图安全占位
│   └── status/                  # 5 类真实性标签、审核标签、null 缺失值与空态组件
├── data/                        # 7 张示范资源表及独立的 application/water.json 研究汇总
├── public/assets/               # 图像资产目录（objects / oracle-bone / dongba / simplified-chinese）
├── lib/
│   ├── adapters/                # AI 适配器接口层（ai-adapter.ts）与匿名临时会话（demo-session.ts）
│   ├── data/                    # 数据读取、查询聚合、词典常量与独立图表示意模块（chart-demo.ts）
│   ├── validation/              # Zod Schema、学术与隐私红线正则、构建期校验脚本
│   ├── paths.ts                 # 统一 basePath 静态资源路径拼接 helper
│   └── routes.ts                # 一级导航与子页面路由定义
├── types/domain.ts              # 全站 TypeScript 领域实体类型
└── .github/workflows/deploy-pages.yml  # GitHub Pages 自动校验、构建与部署工作流
```

---

## 三、页面路由

全站使用两级导航。桌面端悬停「应用」可展开四项，手机端从「全部栏目」点开「应用」。选「幼儿园应用」默认进入「水」体验，在字符分析页点击「查字」，输入「水」或「鱼」即可切换。首页的「浏览测试集」仍可查阅原有材料，和新建的数据训练集分开。下表中标为「仅标题」的页面暂时留空。

| 栏目 | 路由路径 | 页面说明 |
| :--- | :--- | :--- |
| 主页 | `/` | 精选资源、研究指标切换、造字故事与教学情境 |
| 形象与中华文化脑研究 | `/research/` | 仅标题 |
| 全球象形文字语料库 | `/corpus/` | 仅标题 |
| 数据训练集 | `/training-set/` | 仅标题 |
| 应用 · 小学应用 | `/application/primary-school/` | 仅标题 |
| 应用 · 海外华文应用 | `/application/overseas-chinese/` | 仅标题 |
| 应用 · 国际汉语应用 | `/application/international-chinese/` | 仅标题 |
| 发生学绘本 | `/picture-books/` | 仅标题 |
| 测试集 | `/resources/` | 示范概念 A/B/C 翻页与「水」研究材料分签展示，支持放大与三个指标专题 |
| 测试集 | `/resources/[resourceId]/` | 资源详情页（一期导出 `DEMO_A`、`DEMO_B`、`DEMO_C`），四图对照与放大查验、概念对应说明、三类独立指标与来源 |
| 指标体系 | `/metrics/` | 三类指标口径与覆盖总览、概念覆盖矩阵、儿童测评框架说明 |
| 指标体系 | `/metrics/subjective-similarity/` | 幼儿主观象似性专题页（独立分组出图 + 同步表 + 口径卡） |
| 指标体系 | `/metrics/objective-similarity/` | 客观象似性（CV / 拓扑）专题页 |
| 指标体系 | `/metrics/visual-complexity/` | 视觉复杂度专题页 |
| 应用体验 | `/application/`、`/application/fish/` | 「水」「鱼」各自包含字符分析、活动与游戏、学习评测。各屏支持 #analysis、#activity、#assessment 直达，#game 直达摆卡任务 |
| 应用体验 | `/application/resource-analysis/` | 资源特征分析体验（读取静态指标 + 预置摘要 + 置灰二期视觉算法占位） |
| 应用体验 | `/application/activity-design/` | 情境化活动设计（3–7 岁四段 × 学校/家庭/社会三场景 × 时长与目标匹配预置模板） |
| 应用体验 | `/application/learning-demo/` | 匿名儿童学习任务演示（自动生成 `DEMO-SESSION-*`，大字号圆角交互，零 PII） |
| 应用体验 | `/application/learning-report/` | 学习表现报告（支持读取本次匿名会话或一键载入预置演示报告，含一键回跳闭环） |
| 模型 | `/model/` | 三层结构图，三步输入输出示例与对应体验入口 |
| 测试案例 | `/evaluation/` | 领域基准测试与对照测试框架（未执行项均标注「待开展」）、三类指标口径说明卡 |
| 测试案例 | `/cases/` | 学校/家庭/社会三类场景应用案例标准登记框架（未授权不公开真实机构信息） |
| 团队 | `/team/` | 实验室简介、研究分工与加入我们 |
| 隐私政策 | `/privacy/` | 九节数据与使用说明，保留儿童隐私审核提示 |
| 关于 | `/about/` | 旧地址兼容页，链接至团队与隐私政策 |

---

## 四、数据文件格式与图像资产目录说明

完整字段字典与校验规则请见 **[docs/data-dictionary.md](docs/data-dictionary.md)**。

### 4.1 一期内置 3 个示范概念模板
- **`DEMO_A`（示范概念 A）**：马的四类对照图像齐全，三类指标模板结构完备；图表布局预览使用物理隔离的 `lib/data/chart-demo.ts` 并醒目标注「示意占位值，非真实研究结论」，研究表字段本身保持 `null`。
- **`DEMO_B`（示范概念 B）**：东巴文 `images` 为 `null`，且 `objective-metrics.json` 无记录，用于演示缺图占位与 `null` 空态绝不画为 `0`。
- **`DEMO_C`（示范概念 C）**：`expertReviewStatus` 为 `"pending"`（待专家审核），用于演示专家审核状态。

### 4.2 图像资产命名与目录规范
示范概念图片路径从 `data/*.json` 读取，经 `assetPath()` 兼容子路径部署，存放于 `public/assets/`。
- 路径格式：`/assets/<scriptFolder>/{conceptId}_{scriptSystem}_{variant}_{version}.{ext}`
- 子目录映射：`objects/`（实物图）、`oracle-bone/`（甲骨文）、`dongba/`（东巴文）、`simplified-chinese/`（简体汉字）、`other/`（其他文字）。

### 4.3 后续如何替换真实实验室 Excel 与图片
1. 将经审核与版权核实的真实图片按上述命名规则放入 `public/assets/` 对应子目录。
2. 先在 `data/sources.json` 中录入真实文献、采集或算法来源（`dataStatus` 为 `"real"` 或 `"expert"`，`sourceType` 非 `"placeholder"`）。
3. 将实验室 Excel 7 表（`Concepts`、`Glyphs`、`Mappings`、`SubjectiveRatings`、`ObjectiveMetrics`、`ComplexityMetrics`、`Sources`）按 [docs/data-dictionary.md](docs/data-dictionary.md) 字段规范导出并替换 `data/*.json`；所有空单元格必须转为 `null` 而非 `0` 或空字符串。
4. 运行 `npm run validate:data && npx tsc --noEmit && npm run build`，确认全部红线检查通过后提交推送即可自动上线。

---

## 五、功能状态边界与已知限制

### 5.1 已实现功能
- 第六版首页与测试集、模型、应用体验、团队共用酒红页头、黑体和折角页签。首页课堂实拍的公开取景存于 `public/assets/classroom/`，团队页工作台插画存于 `public/assets/illustrations/`。二者只用于展示。更新照片时，在项目外裁去可识别信息并去除元数据，保留原片在项目外。
- 「水」「鱼」的汇总、参照图和施测材料与示范概念分开。默认全体、八轴、甲骨文单图，可切换研究分组、五至八轴和五图对比。取用位置见[材料索引](docs/材料包/应用体验/取用索引.md)。
- 「水」的共读绘本、原声片段与三张实拍字卡在 `public/assets/water/`。「鱼」的绘本和字卡在 `public/assets/fish/`。待收到视频后，将片段和封面放入该目录，在 `lib/data/character-lessons.ts` 填写 `lessons.fish.video` 的 `src`、`poster` 和 `duration`，并相应更新媒体校验。字段为空时，页面只提供绘本共读和放大。
- 全站静态生成、响应式桌面/平板/手机适配、详情页面包屑与导航。
- 7 张静态 JSON 数据表的严格 TypeScript 类型约束与构建期红线体检脚本（拦截 `0` 代 `null`、敏感 PII 字段、禁写表述、断链图片与伪造真实出处）。
- 概念翻页、四图对照、键盘可访问的放大查验及缺图占位。
- 三类原始指标独立 Recharts 可视化、同步可读数据表、口径与方法说明卡（未定项标「待实验室专业口径确认」）。
- 端到端智能应用体验闭环及 `lib/adapters/ai-adapter.ts` 5 个标准异步接口隔离层。

### 5.2 模拟演示功能（一期 `mode = "demo"`）
- 示范概念 A/B/C 为规范占位模板，标注「演示数据（非真实研究结果）」；通用图表示意值标注「示意占位值，非真实研究结论」。
- 资源特征分析摘要、情境化活动方案、匿名儿童学习任务交互反馈及学习表现报告由本地预置规则模板生成，顶部显式标注「模拟演示（预置结果）」，不冒充实时大模型输出。

### 5.3 待接入功能（二期规划）
- 除「水」「鱼」的现有汇总外，其他正式审核的古文字图像、释义与研究指标仍待导入。
- 真实多模态大模型、计算机视觉/拓扑客观指标计算服务及授权图像上传（二期须经服务端代理调用，前端零密钥）。
- 经实验室审定效度的正式儿童学习测评题库、常模计分规则、领域基准对照测试结果及获授权公开的真实应用案例。

### 5.4 已知限制
- 一期为纯静态托管原型，无后台数据库与用户账号系统；匿名任务作答仅保存在当前浏览器临时 `sessionStorage`（刷新或关闭标签页后不留存云端个人数据）。
- 说明书附录 B 所列 7 项专业口径（主观象似性定义与量尺、客观指标正式名与方向、视觉复杂度子指标等）待课题组专家拍板定稿后回填至数据源。

---

## 六、上线部署指南（GitHub Pages 与 Cloudflare Pages 双兼容）

### 6.1 GitHub Pages 自动部署（当前主上线方式）
- **目标仓库**：公开仓库 `Melco112726/pclip-platform`
- **访问地址**：`https://melco112726.github.io/pclip-platform/`
- **工作流文件**：[`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml)
- 工作流在推送到 `main` 分支或手动触发 `workflow_dispatch` 时自动执行：读取 GitHub Pages 配置的 `base_path`（`/pclip-platform`）→ 运行 `npm ci` → 运行 `npm run validate:data` 与 `next build` → 上传 `out/` 产物并发布；任何校验或构建失败均会阻断发布，不覆盖线上版本。

### 6.2 零改动挂接 Cloudflare Pages（随时可切换或双活镜像）
本项目为 100% 纯静态导出产物，无需修改任何代码即可直接连接同一个 GitHub 仓库部署至 Cloudflare Pages：
1. 在 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**，选择 `Melco112726/pclip-platform` 仓库与 `main` 分支。
2. 构建设置填写：
   - **Framework preset**：`Next.js (Static HTML Export)`（或 `None`）
   - **Build command**：`npm run build`
   - **Build output directory**：`out`
3. 环境变量设置：
   - `NODE_VERSION` = `24`
   - **不要设置 `NEXT_PUBLIC_BASE_PATH`**（保持为空，使站点自动按根路径 `/` 构建，所有路由与 `public/assets/` 图像均可直接从根路径正常加载）。
4. 保存并部署即可获得独立公网 HTTPS 域名。

---

## 七、不可突破的 6 条红线

1. **缺失值严禁写 `0`**：一律存 `null`，显示「暂无数据 / 未提供」。
2. **禁止擅自合并指标**：主观象似性、客观象似性、视觉复杂度独立存储与出图，不跨年龄组/量表/版本混排，不合成为“教育价值总分”。
3. **概念对应 ≠ 历史演变**：按同一概念下的跨符号对照呈现，除非专业资料明确支持，不写成历史演变谱系。
4. **严格标注 5 类真实性标签**：`真实数据` / `专家整理` / `演示数据（非真实研究结果）` / `模拟演示（预置结果）` / `功能规划中（待接入）`。
5. **儿童隐私与非诊断伦理边界**：公开版零儿童个人信息采集、零未经授权上传；学习报告只给教育支持建议，绝不输出临床诊断或发展障碍判断。
6. **静态部署兼容与密钥零暴露**：严格支持 `output: "export"` 与 `basePath`，前端代码与静态产物零 API Key。
