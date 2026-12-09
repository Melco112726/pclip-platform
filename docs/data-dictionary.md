# 象形文字文化教育智能平台（PCLIP）· 数据字典与替换指南

> **适用版本**：V1.0 演示原型（静态导出）  
> **强校验依据**：[lib/validation/schemas.ts](../lib/validation/schemas.ts)、[lib/validation/rules.ts](../lib/validation/rules.ts)、[lib/validation/validate-data.ts](../lib/validation/validate-data.ts)、[lib/data/vocabulary.ts](../lib/data/vocabulary.ts)  
> **架构总依据**：[一期设计文档](设计.md)

---

## 一、数据治理总则

1. **单一真相源**：全站所有页面、卡片与图表均从 `data/` 目录下的 **7 份静态 JSON 表** 读取数据（经 [lib/data/store.ts](../lib/data/store.ts) 解析并校验），页面组件严禁散落硬编码研究数值。
2. **缺失值严禁写 `0`**：任何尚未提供、尚未采集或待实验室确认的字段，一律填写 JSON `null`，页面自动展示为「暂无数据」或「未提供」，图表按空位处理，绝不补 `0`。
3. **三类指标独立存储**：幼儿主观象似性、客观象似性（CV / 拓扑）、视觉复杂度分别独立建表、独立建图；不同年龄组、量表、任务、算法版本不混排，不合成为单一“教育价值总分”。
4. **概念对应 ≠ 历史演变**：`mappings.json` 仅允许录入概念对应、对象对应、语义对应或形态关联，不自动推导历史演变谱系。
5. **儿童隐私红线**：7 张表严禁出现任何儿童姓名、出生日期、学校、班级、电话、照片、录音或可回溯个体记录字段；校验脚本会对疑似 PII 字段名直接报错阻断构建。
6. **图表示意值物理隔离**：一期用于预览 Recharts 柱状图与同步表格的通用示意数值存于 [lib/data/chart-demo.ts](../lib/data/chart-demo.ts)，与 `data/` 下的 7 张研究表完全分离，并始终挂牌「示意占位值，非真实研究结论」。

---

## 二、全局枚举词典

### 2.1 `dataStatus`（5 类内容真实性标签，必填）

| 枚举值 | 页面展示标签 | 含义与使用规则 |
| :--- | :--- | :--- |
| `real` | `真实数据` | 实验室已采集、计算或审核通过的研究数据；其关联 `sourceId` 须为真实出处（不能为 `placeholder`） |
| `expert` | `专家整理` | 专业人员整理录入但非自动计算的资料；其关联 `sourceId` 须为真实出处 |
| `demo` | `演示数据（非真实研究结果）` | 一期演示模板记录；处于此状态的指标表研究字段及符号释义/读音/时期必须保持 `null` |
| `simulated` | `模拟演示（预置结果）` | 一期应用层预置模板或规则演示输出 |
| `planned` | `功能规划中（待接入）` | 二期规划中的真实模型、视觉算法、待开展测试或待授权案例 |

### 2.2 `scriptSystem`（文字系统与资产子目录映射）

| 枚举值 | 中文名称 | `public/assets/` 对应目录 | 说明 |
| :--- | :--- | :--- | :--- |
| `object` | `实物图` | `public/assets/objects/` | 仅用于 `concepts.json` 的 `objectImages` |
| `oracle_bone` | `甲骨文` | `public/assets/oracle-bone/` | 用于 `glyphs.json` |
| `dongba` | `东巴文` | `public/assets/dongba/` | 用于 `glyphs.json` |
| `simplified_hanzi` | `简体字` | `public/assets/simplified-chinese/` | 用于 `glyphs.json` |
| `other` | `其他文字` | `public/assets/other/` | 扩展预留，用于 `glyphs.json` |

### 2.3 其他标准枚举

- **`expertReviewStatus`**：`"pending"`（待专家审核） \| `"reviewed"`（已审核） \| `null`（未提供）
- **`relationType`**（对应关系类型）：
  - `"concept_correspondence"`（概念对应）
  - `"object_correspondence"`（对象对应）
  - `"semantic_correspondence"`（语义对应）
  - `"form_association"`（形态关联）
- **`methodFamily`**（客观指标方法类别）：`"computer_vision"`（计算机视觉） \| `"topology"`（拓扑） \| `"other"`（其他方法） \| `null`
- **`licenseStatus`**（版权许可状态）：`"placeholder"`（占位示意） \| `"confirmed"`（已确认授权） \| `"pending"`（待核实） \| `"restricted"`（仅内部使用） \| `null`
- **`sourceType`**（来源类别）：`"literature"`（学术文献） \| `"collection"`（采集记录） \| `"study"`（研究项目） \| `"algorithm"`（算法说明） \| `"placeholder"`（演示模板） \| `"other"`（其他来源）

---

## 三、通用子结构：`ImageAsset`（图像资产对象）

`concepts[].objectImages` 与 `glyphs[].images` 均采用 `ImageAsset[] | null` 结构。

| 字段名 | 类型 | 必填 | 校验与业务说明 |
| :--- | :--- | :--- | :--- |
| `imageId` | `string` | 是 | 全站唯一图像编号，仅含字母、数字、`_`、`-` |
| `scriptSystem` | `ScriptSystem` | 是 | 必须与所属记录一致（`concepts` 中必为 `object`，`glyphs` 中与该符号 `scriptSystem` 一致） |
| `variant` | `string` | 是 | 图像变体标识（字母、数字、`-`，如 `photo`、`glyph`、`placeholder`） |
| `version` | `string` | 是 | 版本号（字母、数字、`-`，如 `v1`、`v2`） |
| `src` | `string` | 是 | 相对站点根的路径，须严格匹配 `/assets/<目录>/<conceptId>_<scriptSystem>_<variant>_<version>.<ext>` |
| `thumbnailSrc` | `string \| null` | 是 | 可选缩略图路径；若与 `src` 不同，须符合 `..._<variant>-thumb_<version>.<ext>` 命名规范 |
| `alt` | `string` | 是 | 非空无障碍替代文本（首尾不留空白） |
| `licenseStatus` | `LicenseStatus \| null` | 是 | 版权许可状态 |
| `preprocessing` | `string \| null` | 是 | 裁切或预处理说明，未提供填 `null` |
| `derivedFromImageId` | `string \| null` | 是 | 若为裁切/派生图，须引用同一概念下另一张已有 `imageId`；原图填 `null` |
| `dataStatus` | `DataStatus` | 是 | 该图像资产的真实性标签 |
| `sourceId` | `string` | 是 | 外键，须存在于 `data/sources.json` |

**支持的图片扩展名**：`.svg`、`.png`、`.jpg`、`.jpeg`、`.webp`、`.avif`、`.gif`（文件名大小写必须与磁盘文件完全一致，防止 Linux CI 环境找不到文件）。

---

## 四、7 张核心数据表结构（对应实验室 Excel 7 表）

> 说明：所有表格均采用 Zod `strictObject` 校验，**不允许出现未定义的额外字段**；所有非空字符串不得包含首尾空白；编号类字段仅允许 `[A-Za-z0-9][A-Za-z0-9_-]*`；日期字段须使用 ISO 格式 `YYYY-MM-DD`。

### 4.1 `data/concepts.json`（对应 Excel `Concepts` 表）
每行代表一个现实对象/概念。

| 字段名 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `conceptId` | `string` | 是 | 概念唯一编号（用作 `/resources/[resourceId]/` 静态路由参数，如 `DEMO_A`、`CONCEPT_001`） |
| `conceptName` | `string` | 是 | 概念名称（由实验室确认） |
| `description` | `string \| null` | 是 | 概念简短说明；待补充时填 `null` |
| `objectImages` | `ImageAsset[] \| null` | 是 | 实物图列表；缺图填 `null` |
| `expertReviewStatus` | `ReviewStatus \| null` | 是 | 专家审核状态 |
| `updatedAt` | `YYYY-MM-DD \| null` | 是 | 最近更新日期 |
| `dataStatus` | `DataStatus` | 是 | 数据真实性标签 |
| `sourceId` | `string` | 是 | 外键 → `sources.sourceId` |

### 4.2 `data/glyphs.json`（对应 Excel `Glyphs` 表）
每行代表某一文字系统中的一个具体符号版本（不含 `object`）。

| 字段名 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `glyphId` | `string` | 是 | 符号唯一编号 |
| `conceptId` | `string` | 是 | 外键 → `concepts.conceptId` |
| `scriptSystem` | `oracle_bone \| dongba \| simplified_hanzi \| other` | 是 | 所属文字系统 |
| `displayName` | `string \| null` | 是 | 符号展示名称 |
| `meaning` | `string \| null` | 是 | 专业释义（`dataStatus === "demo"` 时强制 `null`） |
| `pronunciation` | `string \| null` | 是 | 读音说明（`dataStatus === "demo"` 时强制 `null`） |
| `period` | `string \| null` | 是 | 历史时期/年代说明（`dataStatus === "demo"` 时强制 `null`） |
| `variant` | `string \| null` | 是 | 异体字/字形变体说明 |
| `version` | `string \| null` | 是 | 符号版本说明 |
| `images` | `ImageAsset[] \| null` | 是 | 字形图像列表；缺图填 `null`（如 `DEMO_B_dongba`） |
| `expertReviewStatus` | `ReviewStatus \| null` | 是 | 专家审核状态 |
| `updatedAt` | `YYYY-MM-DD \| null` | 是 | 最近更新日期 |
| `dataStatus` | `DataStatus` | 是 | 数据真实性标签 |
| `sourceId` | `string` | 是 | 外键 → `sources.sourceId` |

### 4.3 `data/mappings.json`（对应 Excel `Mappings` 表）
每行代表一条概念与文字符号之间的对应关系记录。

| 字段名 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `mappingId` | `string` | 是 | 映射记录唯一编号 |
| `conceptId` | `string` | 是 | 外键 → `concepts.conceptId` |
| `glyphId` | `string` | 是 | 外键 → `glyphs.glyphId`（且必须属于同一 `conceptId`） |
| `relationType` | `RelationType \| null` | 是 | 仅限概念/对象/语义对应或形态关联 |
| `explanation` | `string \| null` | 是 | 对应关系文字说明（禁止出现历史演变谱系误写） |
| `expertReviewStatus` | `ReviewStatus \| null` | 是 | 专家审核状态 |
| `dataStatus` | `DataStatus` | 是 | 数据真实性标签 |
| `sourceId` | `string` | 是 | 外键 → `sources.sourceId` |

### 4.4 `data/subjective-ratings.json`（对应 Excel `SubjectiveRatings` 表）
每行代表**单一量表、单一任务、单一年龄组**的幼儿主观象似性汇总记录。

| 字段名 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `recordId` | `string` | 是 | 主观评分记录唯一编号 |
| `conceptId` | `string` | 是 | 外键 → `concepts.conceptId` |
| `glyphId` | `string \| null` | 是 | 可选外键 → `glyphs.glyphId`（概念级评分填 `null`） |
| `measureName` | `string \| null` | 是 | 实验室原始量表名称，不自行改名 |
| `taskName` | `string \| null` | 是 | 具体评分任务名称 |
| `ageGroup` | `string \| null` | 是 | 原研究年龄组定义（严禁跨组混排） |
| `sampleSize` | `正整数 \| null` | 是 | 有效样本量；未知填 `null`，显示「未提供」 |
| `scoreMean` | `number \| null` | 是 | 原始均值，保留原始精度 |
| `scoreSD` | `非负数 \| null` | 是 | 标准差（原研究提供哪个记哪个，不互相替代） |
| `scoreSE` | `非负数 \| null` | 是 | 标准误 |
| `scoreMin` | `number \| null` | 是 | 量尺下限 |
| `scoreMax` | `number \| null` | 是 | 量尺上限 |
| `standardizedScore` | `number \| null` | 是 | 标准化分（与原始均值分开存储，不覆盖原值） |
| `distribution` | `{ score: number; count: 非负整数 }[] \| null` | 是 | 汇总分布（仅限授权汇总频次，绝不存儿童个体行） |
| `definition` | `string \| null` | 是 | 指标定义（供口径与方法说明卡读取） |
| `direction` | `string \| null` | 是 | 数值方向说明；未确认填 `null` |
| `version` | `string \| null` | 是 | 研究或量表版本 |
| `updatedAt` | `YYYY-MM-DD \| null` | 是 | 更新日期 |
| `dataStatus` | `DataStatus` | 是 | 数据真实性标签 |
| `sourceId` | `string` | 是 | 外键 → `sources.sourceId` |

### 4.5 `data/objective-metrics.json`（对应 Excel `ObjectiveMetrics` 表）
每行代表**单一算法与版本**计算得出的一项计算机视觉或拓扑客观象似性指标。

| 字段名 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `metricId` | `string` | 是 | 客观指标记录唯一编号 |
| `conceptId` | `string` | 是 | 外键 → `concepts.conceptId` |
| `glyphId` | `string \| null` | 是 | 可选外键 → `glyphs.glyphId` |
| `metricName` | `string \| null` | 是 | 实验室正式指标名称，原样保留 |
| `methodFamily` | `computer_vision \| topology \| other \| null` | 是 | 方法类别 |
| `algorithmName` | `string \| null` | 是 | 具体算法名称 |
| `algorithmVersion` | `string \| null` | 是 | 算法或脚本版本（不同版本自动分图，不混比） |
| `value` | `number \| null` | 是 | 原始数值；缺失填 `null` |
| `standardizedValue` | `number \| null` | 是 | 标准化值（与原值分开） |
| `unit` | `string \| null` | 是 | 单位或无量纲说明 |
| `normalization` | `string \| null` | 是 | 归一化方法及参照范围 |
| `inputImageId` | `string \| null` | 是 | 外键 → 同概念下某张 `imageId`，记录本次计算输入图像 |
| `parameters` | `Record<string, 基础值或数组> \| null` | 是 | 算法参数 JSON 对象 |
| `definition` | `string \| null` | 是 | 指标定义 |
| `direction` | `string \| null` | 是 | 数值方向说明；未确认填 `null` |
| `computedAt` | `YYYY-MM-DD \| null` | 是 | 计算日期 |
| `dataStatus` | `DataStatus` | 是 | 数据真实性标签 |
| `sourceId` | `string` | 是 | 外键 → `sources.sourceId` |

### 4.6 `data/complexity-metrics.json`（对应 Excel `ComplexityMetrics` 表）
每行代表一项独立的视觉复杂度子指标（不默认理解为单一总分）。

| 字段名 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `metricId` | `string` | 是 | 复杂度指标记录唯一编号 |
| `conceptId` | `string` | 是 | 外键 → `concepts.conceptId` |
| `glyphId` | `string \| null` | 是 | 可选外键 → `glyphs.glyphId` |
| `metricName` | `string \| null` | 是 | 正式复杂度子指标名称 |
| `methodDescription` | `string \| null` | 是 | 计算方法简要说明 |
| `algorithmName` | `string \| null` | 是 | 算法名称 |
| `algorithmVersion` | `string \| null` | 是 | 算法或脚本版本 |
| `value` | `number \| null` | 是 | 原始数值；缺失填 `null` |
| `standardizedValue` | `number \| null` | 是 | 标准化值 |
| `unit` | `string \| null` | 是 | 单位或无量纲说明 |
| `normalization` | `string \| null` | 是 | 归一化说明 |
| `inputImageId` | `string \| null` | 是 | 外键 → 同概念下某张 `imageId` |
| `parameters` | `Record<string, 基础值或数组> \| null` | 是 | 算法参数 JSON 对象 |
| `definition` | `string \| null` | 是 | 指标定义 |
| `direction` | `string \| null` | 是 | 数值方向说明；未确认填 `null` |
| `computedAt` | `YYYY-MM-DD \| null` | 是 | 计算日期 |
| `dataStatus` | `DataStatus` | 是 | 数据真实性标签 |
| `sourceId` | `string` | 是 | 外键 → `sources.sourceId` |

### 4.7 `data/sources.json`（对应 Excel `Sources` 表）
每行代表一条文献、采集记录、算法说明或版权来源记录。

| 字段名 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `sourceId` | `string` | 是 | 来源唯一编号（被其他 6 表引用） |
| `dataStatus` | `DataStatus` | 是 | 来源记录真实性标签 |
| `sourceType` | `SourceType` | 是 | 来源类别 |
| `title` | `string` | 是 | 来源题名或简明标题 |
| `description` | `string \| null` | 是 | 来源补充说明 |
| `url` | `http(s) URL \| null` | 是 | 可访问网址（可选） |
| `reference` | `string \| null` | 是 | 文献引用格式或档案编号 |
| `licenseStatus` | `LicenseStatus \| null` | 是 | 授权/公开范围状态 |
| `updatedAt` | `YYYY-MM-DD \| null` | 是 | 更新日期 |

---

## 五、构建期自动校验红线（`npm run validate:data`）

每次运行 `npm run validate:data`（或 `npm run build` 的 `prebuild` 阶段），程序会自动扫描 7 份 JSON 文件并精确报告到 `文件:行:列 字段`，以下任意一项不通过都会**直接阻断构建**：

1. **JSON 语法与重复键检查**：禁止注释、尾逗号、重复 JSON 字段名。
2. **严格 Schema 检查**：缺字段、多出未定义字段、字符串首尾空白、非法编号或日期格式均报错。
3. **疑似儿童隐私（PII）字段拦截**：自动拦截 `name`、`phone`、`school`、`class`、`childName`、`birthDate`、`facePhoto`、`rawResponses`、`姓名`、`联系方式` 等中英文敏感字段名。
4. **学术与伦理禁用词拦截**：自动拦截“教育价值总分/排名”“越高越好”“历史演变谱系”“诊断为/发展障碍风险/智力水平”等违规表述。
5. **跨表外键与来源真实性校验**：`conceptId`、`glyphId`、`sourceId`、`inputImageId`、`derivedFromImageId` 必须存在且同概念匹配；标注为 `real` 或 `expert` 的记录禁止引用 `placeholder` 来源。
6. **图像命名与磁盘存在性校验**：核查路径格式与 `public/assets/` 真实文件（含大小写一致），防止线上裂图。
7. **演示模板防造假校验**：`dataStatus === "demo"` 的指标记录中所有研究字段必须保持 `null`，`demo` 符号记录的 `meaning / pronunciation / period` 必须保持 `null`。

---

## 六、后续替换真实 Excel 数据与图片的操作步骤

当实验室整理好经专家审核的正式 Excel 7 表与授权图片后，按以下 5 步即可无缝切换，无需重写页面代码：

1. **整理并放置真实图像**
   - 将审核授权后的图片按 `{conceptId}_{scriptSystem}_{variant}_{version}.{ext}` 命名，放入对应目录：
     - 实物图 → `public/assets/objects/`
     - 甲骨文 → `public/assets/oracle-bone/`
     - 东巴文 → `public/assets/dongba/`
     - 简体汉字 → `public/assets/simplified-chinese/`
   - 保留原图；若有缩略图，命名为 `{conceptId}_{scriptSystem}_{variant}-thumb_{version}.{ext}` 并填写 `thumbnailSrc`；若为裁切派生图，填写 `preprocessing` 与 `derivedFromImageId`。

2. **先更新 `data/sources.json`**
   - 录入真实的文献、研究项目、采集或算法出处，将 `dataStatus` 设为 `"real"` 或 `"expert"`，`sourceType` 设为对应真实类别（不能为 `"placeholder"`），并核对 `licenseStatus`。

3. **将 Excel 7 表转换为 `data/*.json`**
   - 按第四章字段表逐表替换 `concepts.json`、`glyphs.json`、`mappings.json`、`subjective-ratings.json`、`objective-metrics.json`、`complexity-metrics.json`。
   - 缺失单元格一律转为 `null`，严禁在 Excel 导出脚本中将空单元格转为 `0` 或空字符串 `""`。
   - 正式数据的 `dataStatus` 设为 `"real"` 或 `"expert"`；若仍保留演示样例对照，则演示样例继续保持 `"demo"`。

4. **运行红线体检与类型检查**
   ```sh
   npm run validate:data
   npx tsc --noEmit
   ```
   - 若某条记录有缺字段、图片文件名不匹配或触发红线词，脚本会直接给出 `文件名:行号:列号` 定位，修正后重新运行直至通过。

5. **运行双路径静态构建并推送上线**
   ```sh
   # 验证 Cloudflare Pages（根路径）兼容构建
   npm run build

   # 验证 GitHub Pages（子路径）构建
   NEXT_PUBLIC_BASE_PATH=/pclip-platform npm run build
   ```
   - 确认本地构建与页面浏览无误后提交并推送到 `main` 分支，GitHub Actions 将自动校验并更新线上站点。
