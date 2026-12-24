// 手势行为检查：从 main.js 提取长按添加与弹窗下滑关闭两个方法，
// 用桩 DOM 验证触发、取消、拦截与回弹路径。node scripts/check-gestures.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import assert from "node:assert/strict";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = readFileSync(join(root, "main.js"), "utf8");

function extractMethod(name, nextMarker) {
  const start = src.indexOf(`  ${name}(`);
  assert.ok(start >= 0, `找不到方法 ${name}`);
  const end = src.indexOf(nextMarker, start);
  assert.ok(end > start, `找不到 ${name} 的结束边界 ${nextMarker}`);
  const body = src.slice(start, end).trimEnd();
  assert.ok(body.endsWith("}"), `${name} 提取不完整`);
  // 类方法文本 → 独立函数表达式
  return new Function(`return (${body.replace(/^/, "function ")})`)();
}

const longPress = extractMethod("_mtEnableLongPressAdd", "  renderTimeGrid(");
const sheetDrag = extractMethod("_mtEnableSheetDrag", "  switchToTask(");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function makeStyle() {
  return {
    transition: "", transform: "", opacity: "",
    removeProperty(k) { this[k] = ""; },
  };
}

function makeEl(extra = {}) {
  const listeners = {};
  const classes = new Set();
  const el = {
    classes,
    style: makeStyle(),
    offsetHeight: 400,
    ownerDocument: { defaultView: globalThis },
    addEventListener(ev, fn, cap) {
      const key = ev + (cap === true ? ":cap" : "");
      (listeners[key] ||= []).push(fn);
    },
    addClass: (c) => classes.add(c),
    removeClass: (c) => classes.delete(c),
    fire(ev, e = {}, cap = false) {
      for (const f of listeners[ev + (cap ? ":cap" : "")] || []) f(e);
    },
    ...extra,
  };
  return el;
}

const touch = (x, y, n = 1) => ({
  touches: Array(n).fill({ clientX: x, clientY: y }),
  timeStamp: Date.now(),
  defaultPrevented: false,
  cancelable: true,
  target: null,
  preventDefault() { this.defaultPrevented = true; },
});

let passed = 0;
function ok(cond, label) {
  assert.ok(cond, label);
  passed++;
  console.log(`  ✓ ${label}`);
}

// ---------- 长按格子添加 ----------
console.log("长按格子添加：");
const lpStart = passed;
{
  const ctx = { opened: [], openCreateTaskModal(d, t) { this.opened.push([d, t]); } };
  const bind = (cell) => longPress.call(ctx, cell, "2026-12-24", []);

  // L1 长按触发：按住超过阈值弹出添加窗口，全程不出现高亮边框，触发后拦截误勾选
  let c = makeEl();
  bind(c);
  c.fire("touchstart", touch(100, 100));
  ok(!c.classes.has("mt-longpress-arming") && !c.classes.has("mt-longpress-fired"), "L1a 按下不出现高亮边框");
  await sleep(520);
  ok(ctx.opened.length === 1, "L1b 长按弹出添加窗口");
  ok(!c.classes.has("mt-longpress-arming") && !c.classes.has("mt-longpress-fired"), "L1c 触发后也不出现高亮边框");
  c.fire("touchend");
  let suppressed = false;
  c.fire("click", { stopPropagation: () => { suppressed = true; }, preventDefault: () => {} }, true);
  ok(suppressed, "L1d 触发后拦截随后的 click");

  // L2 移动超过阈值取消
  c = makeEl(); ctx.opened = [];
  bind(c);
  c.fire("touchstart", touch(100, 100));
  c.fire("touchmove", touch(100, 130));
  await sleep(520);
  ok(ctx.opened.length === 0, "L2 移动超阈值取消");

  // L3 提前抬手取消
  c = makeEl(); ctx.opened = [];
  bind(c);
  c.fire("touchstart", touch(100, 100));
  await sleep(120);
  c.fire("touchend");
  await sleep(520);
  ok(ctx.opened.length === 0, "L3 提前抬手取消");

  // L4 格内滑动（touchmove 已被 pan preventDefault）取消
  c = makeEl(); ctx.opened = [];
  bind(c);
  c.fire("touchstart", touch(100, 100));
  c.fire("touchmove", { touches: [{ clientX: 100, clientY: 105 }], defaultPrevented: true });
  await sleep(520);
  ok(ctx.opened.length === 0, "L4 格内滑动取消长按");

  // L5 短按不拦截 click（单击勾选任务不受影响）
  c = makeEl(); ctx.opened = [];
  bind(c);
  c.fire("touchstart", touch(100, 100));
  await sleep(120);
  c.fire("touchend");
  let blocked = false;
  c.fire("click", { stopPropagation: () => { blocked = true; }, preventDefault: () => {} }, true);
  ok(!blocked && ctx.opened.length === 0, "L5 短按 click 正常放行");

  // L6 触发后即使没有后续 click，拦截标记也会自动复位
  c = makeEl(); ctx.opened = [];
  bind(c);
  c.fire("touchstart", touch(100, 100));
  await sleep(520);
  c.fire("touchend");
  await sleep(750);
  blocked = false;
  c.fire("click", { stopPropagation: () => { blocked = true; }, preventDefault: () => {} }, true);
  ok(!blocked, "L6 拦截标记超时自动复位");

  // L7 多指不触发
  c = makeEl(); ctx.opened = [];
  bind(c);
  c.fire("touchstart", touch(100, 100, 2));
  await sleep(520);
  ok(ctx.opened.length === 0, "L7 多指触摸不触发");

  // L8 起手点在任务项 / 「+N」上：不进入长按、不加高亮、不拦截随后的 click
  //    （长按已有任务不能误开「新建」窗口，也不能吞掉勾选 / 展开）
  for (const sel of [".task-item", ".more-tasks"]) {
    c = makeEl(); ctx.opened = [];
    bind(c);
    const ev = touch(100, 100);
    ev.target = { closest: (s) => (s.split(",").some((p) => p.trim() === sel) ? {} : null) };
    c.fire("touchstart", ev);
    ok(!c.classes.has("mt-longpress-arming") && !c.classes.has("mt-longpress-fired"), `L8a 起点在 ${sel} 上不出现高亮边框`);
    await sleep(520);
    ok(ctx.opened.length === 0, `L8b 起点在 ${sel} 上长按不弹新建窗口`);
    let blocked2 = false;
    c.fire("click", { stopPropagation: () => { blocked2 = true; }, preventDefault: () => {} }, true);
    ok(!blocked2, `L8c 起点在 ${sel} 上不拦截 click`);
  }

  // L9 起手点没有 closest 方法（异常节点）时不抛错，长按照常触发
  c = makeEl(); ctx.opened = [];
  bind(c);
  const ev2 = touch(100, 100);
  ev2.target = {};
  c.fire("touchstart", ev2);
  await sleep(520);
  ok(ctx.opened.length === 1, "L9 target 无 closest 时长按照常触发");
}
const lpCount = passed - lpStart;

// ---------- 弹窗下滑关闭 ----------
console.log("弹窗下滑关闭：");
const sheetStart = passed;
{
  function makeModal() {
    const grabber = makeEl();
    const dateInfo = makeEl();
    const modalEl = makeEl({
      querySelector: (sel) => (sel === ".mt-modal-grabber" ? grabber : null),
    });
    const body = { querySelector: (sel) => (sel === ".modal-date-info" ? dateInfo : null) };
    const bgEl = makeEl();
    const ctx = {
      modalEl, bgEl, containerEl: null, closed: 0,
      close() { this.closed++; },
    };
    sheetDrag.call(ctx, body);
    return { ctx, grabber, dateInfo, modalEl, bgEl };
  }

  // S1 拖过阈值松手关闭：跟手位移、遮罩渐淡、动画后 close
  let m = makeModal();
  m.grabber.fire("touchstart", touch(200, 100));
  m.grabber.fire("touchmove", touch(200, 220));
  ok(m.modalEl.style.transform === "translateY(120px)", "S1a 跟手下移");
  ok(Number(m.bgEl.style.opacity) < 1, "S1b 遮罩渐淡");
  m.grabber.fire("touchmove", touch(200, 320));
  m.grabber.fire("touchend", { timeStamp: Date.now() + 800 });
  await sleep(260);
  ok(m.ctx.closed === 1, "S1c 拖过阈值松手关闭");

  // S2 没拖够回弹，不关闭
  m = makeModal();
  m.grabber.fire("touchstart", touch(200, 100));
  m.grabber.fire("touchmove", touch(200, 130));
  m.grabber.fire("touchend", { timeStamp: Date.now() + 800 });
  await sleep(260);
  ok(m.ctx.closed === 0 && m.modalEl.style.transform === "", "S2 未过阈值回弹");

  // S3 快速轻扫（距离不大但速度快）关闭
  m = makeModal();
  const t0 = Date.now();
  m.grabber.fire("touchstart", { ...touch(200, 100), timeStamp: t0 });
  m.grabber.fire("touchmove", touch(200, 160));
  m.grabber.fire("touchend", { timeStamp: t0 + 80 });
  await sleep(260);
  ok(m.ctx.closed === 1, "S3 快速轻扫关闭");

  // S4 touchcancel 回弹不关闭
  m = makeModal();
  m.grabber.fire("touchstart", touch(200, 100));
  m.grabber.fire("touchmove", touch(200, 320));
  m.grabber.fire("touchcancel");
  await sleep(260);
  ok(m.ctx.closed === 0 && m.modalEl.style.transform === "", "S4 touchcancel 回弹");

  // S5 向上拖不产生位移、不关闭
  m = makeModal();
  m.grabber.fire("touchstart", touch(200, 200));
  m.grabber.fire("touchmove", touch(200, 80));
  m.grabber.fire("touchend", { timeStamp: Date.now() + 800 });
  await sleep(260);
  ok(m.ctx.closed === 0 && m.modalEl.style.transform === "", "S5 向上拖不触发");

  // S6 日期标题区同样可起拖
  m = makeModal();
  m.dateInfo.fire("touchstart", touch(200, 100));
  m.dateInfo.fire("touchmove", touch(200, 320));
  m.dateInfo.fire("touchend", { timeStamp: Date.now() + 800 });
  await sleep(260);
  ok(m.ctx.closed === 1, "S6 日期标题区起拖可关闭");

  // S7 关闭动画期间重复触摸不再次触发
  m = makeModal();
  m.grabber.fire("touchstart", touch(200, 100));
  m.grabber.fire("touchmove", touch(200, 320));
  m.grabber.fire("touchend", { timeStamp: Date.now() + 800 });
  m.grabber.fire("touchstart", touch(200, 100));
  m.grabber.fire("touchmove", touch(200, 320));
  m.grabber.fire("touchend", { timeStamp: Date.now() + 800 });
  await sleep(260);
  ok(m.ctx.closed === 1, "S7 关闭过程防重复触发");
}
const sheetCount = passed - sheetStart;

console.log(`手势检查通过：${passed} 项（长按添加 ${lpCount} 项 + 下滑关闭 ${sheetCount} 项）`);