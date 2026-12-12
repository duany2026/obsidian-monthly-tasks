#!/usr/bin/env node
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../main.js", import.meta.url), "utf8");
const LANGS = ["zh-CN", "zh-TW", "en"];
const errors = [];

const start = src.indexOf("var I18N = {");
if (start === -1) {
  console.error("找不到 var I18N = {");
  process.exit(1);
}
const braceStart = src.indexOf("{", start);
let depth = 0, end = -1;
for (let i = braceStart; i < src.length; i++) {
  const ch = src[i];
  if (ch === "{") depth++;
  else if (ch === "}") {
    depth--;
    if (depth === 0) { end = i + 1; break; }
  }
}
if (end === -1) { console.error("I18N 对象括号不配对"); process.exit(1); }
const I18N = new Function(`return (${src.slice(braceStart, end)})`)();

const baseKeys = Object.keys(I18N["zh-CN"]).sort();
for (const lang of ["zh-TW", "en"]) {
  const keys = new Set(Object.keys(I18N[lang] || {}));
  const missing = baseKeys.filter((k) => !keys.has(k));
  const extra = [...keys].filter((k) => !baseKeys.includes(k));
  if (missing.length) errors.push(`${lang} 缺少 ${missing.length} 个 key: ${missing.slice(0, 10).join(", ")}${missing.length > 10 ? "…" : ""}`);
  if (extra.length) errors.push(`${lang} 多出 ${extra.length} 个 key: ${extra.slice(0, 10).join(", ")}${extra.length > 10 ? "…" : ""}`);
}

const known = new Set(baseKeys);
const called = new Set();
for (const m of src.matchAll(/\btr\(\s*"([^"]+)"/g)) called.add(m[1]);
const unknown = [...called].filter((k) => {
  if (k.endsWith(".")) {
    return !baseKeys.some((real) => real.startsWith(k));
  }
  return !known.has(k);
});
if (unknown.length) errors.push(`tr() 引用了不存在的 key: ${unknown.join(", ")}`);

const DYNAMIC_KEYS = {
  // ["var", "数组变量名"]：从代码里的数组字面量取取值域；["list", [...]]：直接给取值域
  "view.mode.": ["var", "VIEW_MODES"],
  "view.mode.desc.": ["var", "VIEW_MODES"],
};
for (const [prefix, spec] of Object.entries(DYNAMIC_KEYS)) {
  let values;
  if (spec[0] === "var") {
    const vm = src.match(new RegExp(`var ${spec[1]} = `));
    if (!vm) { errors.push(`找不到动态 key 取值域 ${spec[1]}`); continue; }
    const openIdx = src.slice(vm.index).search(/[{[]/);
    const lit = extractLiteral(src, vm.index + openIdx);
    values = [...lit.matchAll(/"([^"]+)"/g)].map((x) => x[1]);
  } else {
    values = spec[1];
  }
  for (const raw of values) {
    const v = raw.startsWith(prefix) ? raw.slice(prefix.length) : raw;
    if (!known.has(prefix + v)) errors.push(`词典缺动态 key: ${prefix + v}`);
  }
}
const registeredPrefixes = Object.keys(DYNAMIC_KEYS);
for (const k of [...called].filter((k) => k.endsWith(".") && !registeredPrefixes.includes(k))) {
  if (!baseKeys.some((real) => real.startsWith(k))) errors.push(`tr() 引用了不存在的 key: ${k}…`);
}

const REQUIRE_ALL_THREE = true;
const isKeyPos = (s, idx) => {
  let i = idx - 1;
  while (i >= 0 && /\s/.test(s[i])) i--;
  return i >= 0 && (s[i] === "{" || s[i] === ",");
};
const seenMaps = new Set();
for (const m of src.matchAll(/(?:"zh-CN"|"zh-TW"|"en"|en)\s*:/g)) {
  if (!isKeyPos(src, m.index)) continue;
  let depth = 0, open = -1;
  for (let i = m.index - 1; i >= 0; i--) {
    const c = src[i];
    if (c === "}") depth++;
    else if (c === "{") { if (depth === 0) { open = i; break; } depth--; }
  }
  if (open === -1 || seenMaps.has(open)) continue;
  seenMaps.add(open);
  const lit = extractLiteral(src, open);
  const topKeys = new Set();
  let d = 0;
  for (const km of lit.matchAll(/(?:"zh-CN"|"zh-TW"|"en"|en)\s*:/g)) {
    d = 0;
    for (let i = 0; i < km.index; i++) {
      if (lit[i] === "{") d++;
      else if (lit[i] === "}") d--;
    }
    if (d === 1 && isKeyPos(lit, km.index)) topKeys.add(km[0].replace(/["\s:]/g, ""));
  }
  if (!topKeys.size) continue;
  const required = REQUIRE_ALL_THREE ? LANGS : ["zh-TW", "en"];
  for (const lang of required) {
    if (!topKeys.has(lang)) {
      errors.push(`语言映射缺 ${lang}: ${lit.slice(0, 80)}…`);
      break;
    }
  }
}

function extractLiteral(s, open) {
  const OPEN = s[open], CLOSE = OPEN === "{" ? "}" : "]";
  let d = 0;
  for (let i = open; i < s.length; i++) {
    if (s[i] === OPEN) d++;
    else if (s[i] === CLOSE) { d--; if (d === 0) return s.slice(open, i + 1); }
  }
  return s.slice(open);
}

if (errors.length) {
  for (const e of errors) console.error("✗", e);
  process.exit(1);
}
console.log(`i18n 检查通过：${baseKeys.length} 个 key × 3 语言，${called.size} 个 tr() 调用点全部命中`);
