// 社区安装只下载插件三件套，节假日数据须从 holidays.json 同步到 main.js。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const mainPath = path.join(root, "main.js");
const jsonPath = path.join(root, "holidays.json");

const BEGIN = "/* === BUILTIN_HOLIDAYS:BEGIN === */";
const END = "/* === BUILTIN_HOLIDAYS:END === */";
const ANCHOR = "// 内置节假日兜底数据已外置为插件目录下的 holidays.json";

const data = JSON.parse(fs.readFileSync(jsonPath, "utf8"));

const KEYS = ["date", "name", "type", "isOff"];
function entryLine(h) {
  const parts = KEYS.filter((k) => k in h).map((k) => `${JSON.stringify(k)}: ${JSON.stringify(h[k])}`);
  const extra = Object.keys(h).filter((k) => !KEYS.includes(k));
  if (extra.length) throw new Error(`holidays.json 里 ${h.date} 有意料之外的字段: ${extra.join(", ")}`);
  return `    { ${parts.join(", ")} }`;
}

const years = Object.keys(data).sort();
const body = [
  BEGIN,
  "/* 由 scripts/sync-holidays.mjs 从 holidays.json 生成，请勿手改本块。",
  "   改数据请改 holidays.json 再跑同步脚本；CI 会拦住两者漂移。 */",
  "var BUILTIN_HOLIDAYS = {",
  ...years.map((y, i) => {
    const rows = data[y].map(entryLine).join(",\n");
    return `  ${JSON.stringify(y)}: [\n${rows}\n  ]${i < years.length - 1 ? "," : ""}`;
  }),
  "};",
  END,
].join("\n");

const buf = fs.readFileSync(mainPath);
const src = buf.toString("utf8");
const eol = src.includes("\r\n") ? "\r\n" : "\n";
const block = body.replace(/\n/g, eol);

let out;
const bi = src.indexOf(BEGIN);
const ei = src.indexOf(END);
if (bi >= 0 && ei > bi) {
  out = src.slice(0, bi) + block + src.slice(ei + END.length);
} else {
  const ai = src.indexOf(ANCHOR);
  if (ai < 0) throw new Error("main.js 里既没有标记块也没有插入锚点，请先确认文件结构");
  const lineEnd = src.indexOf(eol, ai);
  const insertAt = lineEnd < 0 ? src.length : lineEnd + eol.length;
  out = src.slice(0, insertAt) + eol + block + eol + src.slice(insertAt);
}

if (process.argv.includes("--check")) {
  if (out !== src) {
    console.error("main.js 的 BUILTIN_HOLIDAYS 块与 holidays.json 不一致，请跑 node scripts/sync-holidays.mjs");
    process.exit(1);
  }
  console.log(`内置节假日数据与 holidays.json 一致（${years.length} 个年份，${years.reduce((n, y) => n + data[y].length, 0)} 条）`);
} else {
  if (out === src) {
    console.log("已是最新，无需改动");
  } else {
    fs.writeFileSync(mainPath, out, "utf8");
    console.log(`已同步 ${years.length} 个年份 / ${years.reduce((n, y) => n + data[y].length, 0)} 条到 main.js`);
  }
}