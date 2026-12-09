import { readFileSync, readdirSync, realpathSync, statSync } from "node:fs";
import { basename, dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import {
  findNodeAtLocation,
  getNodeValue,
  parseTree,
  printParseErrorCode,
  type JSONPath,
  type Node,
  type ParseError,
} from "jsonc-parser";
import type { DataTables, ImageAsset } from "../../types/domain";
import { scriptAssetFolders } from "../data/vocabulary";
import { forbiddenText, personalField } from "./rules";
import { dataSchema } from "./schemas";

type TableName = keyof DataTables;
type Report = (path: JSONPath, message: string) => void;
const root = fileURLToPath(new URL("../../", import.meta.url));
const publicDir = join(root, "public");
const errors: string[] = [];
const documents = new Map<TableName, { content: string; tree: Node }>();
const tableNames = Object.keys(dataSchema.shape) as TableName[];

function reportOffset(table: TableName, content: string, offset: number, path: JSONPath, message: string) {
  const lines = content.slice(0, offset).split("\n");
  const field = path.reduce<string>((result, part) =>
    typeof part === "number" ? result + "[" + part + "]" : result ? result + "." + part : part, "");
  errors.push("data/" + table + ".json:" + lines.length + ":" + (lines.at(-1)!.length + 1)
    + (field ? " " + field : "") + " · " + message);
}

function report(table: TableName, path: JSONPath, message: string) {
  const document = documents.get(table);
  if (!document) return;
  const { content, tree } = document;
  const node = findNodeAtLocation(tree, path) ?? findNodeAtLocation(tree, path.slice(0, -1)) ?? tree;
  reportOffset(table, content, node.offset, path, message);
}

function inspectJson(node: Node, path: JSONPath, issue: Report) {
  if (node.type === "object") {
    const keys = new Set<string>();
    for (const property of node.children ?? []) {
      const [keyNode, valueNode] = property.children ?? [];
      const key = String(keyNode.value);
      const fieldPath = [...path, key];
      if (keys.has(key)) issue(fieldPath, "JSON 字段重复");
      keys.add(key);
      if (/^(?:name|phone|address|school|class|photo|audio|child|children|student|participant|idnumber)$/i.test(key)
        || personalField.test(key.replace(/[_\s-]/g, ""))) {
        issue(fieldPath, "疑似儿童或个人信息字段");
      }
      inspectJson(valueNode, fieldPath, issue);
    }
  }
  if (node.type === "array") {
    node.children?.forEach((child, index) => inspectJson(child, [...path, index], issue));
  }
  if (node.type === "string") {
    for (const { pattern, message } of forbiddenText) {
      if (pattern.test(node.value)) issue(path, message);
    }
  }
}

function readTable(table: TableName): unknown {
  const path = "data/" + table + ".json";
  try {
    const content = readFileSync(join(root, path), "utf8");
    const parseErrors: ParseError[] = [];
    const tree = parseTree(content, parseErrors, { disallowComments: true });
    for (const error of parseErrors) {
      reportOffset(table, content, error.offset, [], "JSON 语法错误 " + printParseErrorCode(error.error));
    }
    if (parseErrors.length) return undefined;
    if (!tree) {
      reportOffset(table, content, 0, [], "JSON 文件为空");
      return undefined;
    }
    documents.set(table, { content, tree });
    inspectJson(tree, [], (field, message) => report(table, field, message));
    return getNodeValue(tree);
  } catch (error) {
    errors.push(path + " · 无法读取文件 (" + (error as NodeJS.ErrnoException).code + ")");
    return undefined;
  }
}

function indexRows<T>(rows: T[], idField: keyof T & string, table: TableName) {
  const index = new Map<T[typeof idField], T>();
  rows.forEach((row, position) => {
    const id = row[idField];
    if (index.has(id)) report(table, [position, idField], "重复编号 " + id);
    index.set(id, row);
  });
  return index;
}

function checkImagePath(image: ImageAsset, conceptId: string, key: "src" | "thumbnailSrc", issue: Report) {
  const src = image[key];
  if (src === null) return;
  const variant = key === "thumbnailSrc" ? image.variant + "-thumb" : image.variant;
  const stem = [conceptId, image.scriptSystem, variant, image.version].join("_");
  const prefix = "/assets/" + scriptAssetFolders[image.scriptSystem] + "/" + stem;
  if (!src.startsWith(prefix) || !/^\.(svg|png|jpe?g|webp|avif|gif)$/i.test(src.slice(prefix.length))) {
    issue([key], "路径应使用 " + prefix + ".<图片扩展名>");
    return;
  }
  const absolute = join(publicDir, src.slice(1));
  try {
    const fromPublic = relative(realpathSync(publicDir), realpathSync(absolute));
    if (!fromPublic.startsWith("assets/") || !statSync(absolute).isFile()
      || !readdirSync(dirname(absolute)).includes(basename(absolute))) {
      issue([key], "图片须位于 public/assets，文件名大小写须一致");
    }
  } catch {
    issue([key], "未找到图片文件 " + src);
  }
}

function validateRelations(data: DataTables) {
  const concepts = indexRows(data.concepts, "conceptId", "concepts");
  const glyphs = indexRows(data.glyphs, "glyphId", "glyphs");
  const sources = indexRows(data.sources, "sourceId", "sources");
  indexRows(data.mappings, "mappingId", "mappings");
  indexRows(data["subjective-ratings"], "recordId", "subjective-ratings");
  indexRows(data["objective-metrics"], "metricId", "objective-metrics");
  indexRows(data["complexity-metrics"], "metricId", "complexity-metrics");

  function checkSource(row: { sourceId: string; dataStatus: ImageAsset["dataStatus"] }, issue: Report) {
    const source = sources.get(row.sourceId);
    if (!source) {
      issue(["sourceId"], "找不到来源 " + row.sourceId);
    } else if ((row.dataStatus === "real" || row.dataStatus === "expert")
      && (source.sourceType === "placeholder" || !["real", "expert"].includes(source.dataStatus))) {
      issue(["sourceId"], "真实或专家整理记录需要对应的真实出处");
    }
  }

  const images = new Map<string, { image: ImageAsset; conceptId: string; issue: Report }>();

  function checkImages(assets: ImageAsset[] | null, conceptId: string, system: ImageAsset["scriptSystem"], issue: Report) {
    assets?.forEach((image, index) => {
      const imageIssue: Report = (path, message) => issue([index, ...path], message);
      if (images.has(image.imageId)) imageIssue(["imageId"], "重复图像编号 " + image.imageId);
      if (image.scriptSystem !== system) imageIssue(["scriptSystem"], "图像类型与所属记录不一致");
      images.set(image.imageId, { image, conceptId, issue: imageIssue });
      checkSource(image, imageIssue);
      checkImagePath(image, conceptId, "src", imageIssue);
      if (image.thumbnailSrc !== image.src) checkImagePath(image, conceptId, "thumbnailSrc", imageIssue);
    });
  }

  function checkSubject(conceptId: string, glyphId: string | null, issue: Report) {
    if (!concepts.has(conceptId)) issue(["conceptId"], "找不到概念 " + conceptId);
    if (glyphId !== null && glyphs.get(glyphId)?.conceptId !== conceptId) {
      issue(["glyphId"], "未找到此概念下的符号 " + glyphId);
    }
  }

  data.concepts.forEach((row, index) => {
    checkSource(row, (path, message) => report("concepts", [index, ...path], message));
    checkImages(row.objectImages, row.conceptId, "object",
      (path, message) => report("concepts", [index, "objectImages", ...path], message));
  });

  data.glyphs.forEach((row, index) => {
    const issue: Report = (path, message) => report("glyphs", [index, ...path], message);
    checkSource(row, issue);
    checkSubject(row.conceptId, null, issue);
    checkImages(row.images, row.conceptId, row.scriptSystem, (path, message) => issue(["images", ...path], message));
    if (row.dataStatus === "demo") {
      for (const key of ["meaning", "pronunciation", "period"] as const) {
        if (row[key] !== null) issue([key], "占位符号的专业字段必须保留 null");
      }
    }
  });

  for (const { image, conceptId, issue } of images.values()) {
    const parent = image.derivedFromImageId;
    if (parent === image.imageId || (parent !== null && images.get(parent)?.conceptId !== conceptId)) {
      issue(["derivedFromImageId"], "派生图须引用同概念下的另一张已有图像");
    }
  }

  data.mappings.forEach((row, index) => {
    const issue: Report = (path, message) => report("mappings", [index, ...path], message);
    checkSource(row, issue);
    checkSubject(row.conceptId, row.glyphId, issue);
  });

  // Each row stores one scope. Strict schemas reject combined columns and arrays
  // in measures, tasks, age groups and versions.
  const metricTables = ["subjective-ratings", "objective-metrics", "complexity-metrics"] as const;
  for (const table of metricTables) {
    data[table].forEach((row, index) => {
      const issue: Report = (path, message) => report(table, [index, ...path], message);
      checkSource(row, issue);
      checkSubject(row.conceptId, row.glyphId, issue);
      if ("inputImageId" in row && row.inputImageId !== null
        && images.get(row.inputImageId)?.conceptId !== row.conceptId) {
        issue(["inputImageId"], "未找到此概念下的输入图像 " + row.inputImageId);
      }
      if (row.dataStatus !== "real" && row.dataStatus !== "expert") {
        // Metadata and research values in unfilled templates remain explicitly null.
        const templateKeys = new Set(["recordId", "metricId", "conceptId", "glyphId", "dataStatus", "sourceId"]);
        for (const [key, value] of Object.entries(row)) {
          if (!templateKeys.has(key) && value !== null) issue([key], "演示模板研究字段必须为 null，含 0 的示意值须与研究字段分开");
        }
      }
    });
  }
}

const result = dataSchema.safeParse(Object.fromEntries(tableNames.map((table) => [table, readTable(table)])));
if (result.success) {
  validateRelations(result.data);
} else {
  for (const issue of result.error.issues) {
    const [table, ...path] = issue.path as JSONPath;
    const name = table as TableName;
    if (issue.code === "unrecognized_keys") {
      issue.keys.forEach((key) => report(name, [...path, key], "字段不在数据模板中"));
    } else {
      report(name, path, "字段缺失或格式无效 (" + issue.message + ")");
    }
  }
}

if (errors.length || !result.success) {
  console.error(errors.join("\n"));
  console.error("数据校验失败，共 " + errors.length + " 项问题。");
  process.exitCode = 1;
} else {
  console.log("数据校验通过，共 " + tableNames.length + " 表，" + result.data.concepts.length + " 条概念记录。");
}
