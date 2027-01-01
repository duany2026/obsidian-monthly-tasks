/*
 * 月历任务插件 (Monthly Tasks Plugin)
 * 版本：1.9.1
 * 作者：duany
 * 许可证：MIT
 */

var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

/* global module -- 宿主以 CommonJS 加载 main.js，module 由加载器注入 */
var main_exports = {};
__export(main_exports, {
  default: () => MonthlyTasksPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require("obsidian");

var I18N = {
  "zh-CN": {
    "cmd.open": "打开月历任务视图",
    "cmd.refresh": "刷新月历任务视图",
    "cmd.toggle": "循环切换月历视图（大月 / 小月 / 大周 / 小周 / 三天视图）",
    "error.badDateConsole": "月历任务：无法识别的日期任务行 ({path}:{line}): {text}",
    "error.builtinHoliday": "月历任务：插件目录下的 holidays.json 解析失败，已改用随包内置的节假日数据",
    "error.createFail": "创建任务失败:",
    "error.delayRefresh": "延迟刷新失败:",
    "error.deleteFail": "删除任务失败:",
    "error.deleteOldFail": "删除原任务行失败:",
    "error.fileNotFound": "文件不存在: {path}",
    "error.fileNotFound2": "文件不存在: {path}",
    "error.folderCreate": "在文件夹「{folder}」创建任务文件失败:",
    "error.holidayApi": "节假日数据：{year} 年 API 调用失败",
    "error.holidayApiEmpty": "节假日数据：{year} 年 API 返回了 holiday 字段但未解析出任何有效条目，响应结构可能已变化",
    "error.holidayApiFormat": "API格式错误",
    "error.holidayCN": "月历任务：holiday-cn 数据源获取 {year} 年失败，尝试 timor.tech",
    "error.holidayCNFormat": "holiday-cn 数据格式错误",
    "error.holidayTimeout1": "请求超时（8s）：{year}年节假日数据",
    "error.holidayTimeout2": "请求超时（8s）：{year}年 holiday-cn 数据",
    "error.holidaysDataFormat": "月历任务：holidaysData 中 {year} 年的数据格式非法，已忽略",
    "error.holidaysDataKey": "月历任务：holidaysData 中键「{year}」不是合法年份，已忽略",
    "error.holidaysJsonFormat": "月历任务：holidays.json 中 {year} 年的数据格式非法，已忽略",
    "error.lineInvalid1": "行号已失效，该行不是任务：{line}",
    "error.lineInvalid2": "行号已失效，该行不是目标任务：{line}",
    "error.lineInvalidDel1": "行号已失效，该行不是任务，拒绝删除：{line}",
    "error.lineInvalidDel2": "行号已失效，该行不是目标任务，拒绝删除：{line}",
    "error.lineRange": "行号超出范围: {line}",
    "error.loadTasks": "加载任务失败:",
    "error.noteSaveFail": "备注保存失败:",
    "error.oversizedConsole": "月历任务：跨天任务区间 {start} ~ {due} 超过 {limit} 天，仅挂载首尾两日 ({path}:{line}): {content}",
    "error.parseFile": "解析文件失败: {path}",
    "error.postCreateRefresh": "创建后刷新视图失败:",
    "error.rawLineNotFound": "按 rawLine 未找到任务行: {path}",
    "error.refreshHoliday": "刷新节假日数据失败:",
    "error.refreshView": "刷新月历视图失败:",
    "error.renderGrid": "重绘日历网格失败:",
    "error.settingsLoad": "设置加载失败，使用默认设置:",
    "error.settingsSave": "设置保存失败:",
    "error.toggleFail": "切换任务状态失败:",
    "file.autoCreated": "由「月历任务」插件自动创建。",
    "holiday.workday": "班",
    "lunar.branch.1": "子",
    "lunar.branch.10": "酉",
    "lunar.branch.11": "戌",
    "lunar.branch.12": "亥",
    "lunar.branch.2": "丑",
    "lunar.branch.3": "寅",
    "lunar.branch.4": "卯",
    "lunar.branch.5": "辰",
    "lunar.branch.6": "巳",
    "lunar.branch.7": "午",
    "lunar.branch.8": "未",
    "lunar.branch.9": "申",
    "lunar.day.1": "初一",
    "lunar.day.10": "初十",
    "lunar.day.11": "十一",
    "lunar.day.12": "十二",
    "lunar.day.13": "十三",
    "lunar.day.14": "十四",
    "lunar.day.15": "十五",
    "lunar.day.16": "十六",
    "lunar.day.17": "十七",
    "lunar.day.18": "十八",
    "lunar.day.19": "十九",
    "lunar.day.2": "初二",
    "lunar.day.20": "二十",
    "lunar.day.21": "廿一",
    "lunar.day.22": "廿二",
    "lunar.day.23": "廿三",
    "lunar.day.24": "廿四",
    "lunar.day.25": "廿五",
    "lunar.day.26": "廿六",
    "lunar.day.27": "廿七",
    "lunar.day.28": "廿八",
    "lunar.day.29": "廿九",
    "lunar.day.3": "初三",
    "lunar.day.30": "三十",
    "lunar.day.4": "初四",
    "lunar.day.5": "初五",
    "lunar.day.6": "初六",
    "lunar.day.7": "初七",
    "lunar.day.8": "初八",
    "lunar.day.9": "初九",
    "lunar.leap": "闰{monthName}月",
    "lunar.month.1": "正",
    "lunar.month.10": "十",
    "lunar.month.11": "冬",
    "lunar.month.12": "腊",
    "lunar.month.2": "二",
    "lunar.month.3": "三",
    "lunar.month.4": "四",
    "lunar.month.5": "五",
    "lunar.month.6": "六",
    "lunar.month.7": "七",
    "lunar.month.8": "八",
    "lunar.month.9": "九",
    "lunar.monthSuffix": "{monthName}月",
    "lunar.rangeError": "年份超出支持范围（1900-2100）",
    "lunar.stem.1": "甲",
    "lunar.stem.10": "癸",
    "lunar.stem.2": "乙",
    "lunar.stem.3": "丙",
    "lunar.stem.4": "丁",
    "lunar.stem.5": "戊",
    "lunar.stem.6": "己",
    "lunar.stem.7": "庚",
    "lunar.stem.8": "辛",
    "lunar.stem.9": "壬",
    "lunar.zodiac.1": "鼠",
    "lunar.zodiac.10": "鸡",
    "lunar.zodiac.11": "狗",
    "lunar.zodiac.12": "猪",
    "lunar.zodiac.2": "牛",
    "lunar.zodiac.3": "虎",
    "lunar.zodiac.4": "兔",
    "lunar.zodiac.5": "龙",
    "lunar.zodiac.6": "蛇",
    "lunar.zodiac.7": "马",
    "lunar.zodiac.8": "羊",
    "lunar.zodiac.9": "猴",
    "modal.create.add": "添加任务",
    "modal.create.allDay": "全天",
    "modal.create.cancel": "取消",
    "modal.create.catMore": "更多",
    "modal.create.category": "类别",
    "modal.create.categoryAria": "类别 {label}",
    "modal.create.collapse": "收起",
    "modal.create.dateLine": "{m}月{day}日 · {weekday}",
    "modal.create.delete": "删除任务",
    "task.deletedToast": "已删除",
    "task.undo": "撤销",
    "task.conflict": "笔记已变化或无法安全写入，请刷新后重试",
    "task.yaml": "请先补全笔记顶部的 YAML 属性区结束标记 ---",
    "task.movePartial": "移动状态未确认，请核对源文件与目标文件后再操作",
    "task.undoFail": "撤销失败，请手动补回",
    "modal.create.deleteFail": "删除失败，该任务可能已被修改，将刷新列表",
    "modal.create.displayDate": "{y}/{m}/{d}",
    "modal.create.dragToClose": "下滑关闭",
    "modal.create.edit": "编辑任务",
    "modal.create.empty": "任务内容不能为空（元数据标记已被自动剥离）",
    "modal.create.endBeforeStart": "结束日期不能早于开始日期",
    "modal.create.endBeforeStartTime": "结束时间须晚于开始时间",
    "modal.create.endNeedToggle": "先勾选跨天",
    "modal.create.existingCount": "该日已有 {n} 个任务",
    "modal.create.expand": "展开",
    "modal.create.fail": "创建任务失败，请重试",
    "modal.create.fillBoth": "请同时填写开始与结束时间",
    "modal.create.goto": "跳转到文档",
    "modal.create.high": "高",
    "modal.create.medium": "中",
    "modal.create.multiDay": "跨天任务",
    "modal.create.noDateMark": "该任务没有日期标记，无法定位编辑",
    "modal.create.none": "普通",
    "modal.create.note": "备注",
    "modal.create.noteAdd": "＋添加备注",
    "modal.create.noteAria": "为这条任务写备注",
    "modal.create.notePlaceholder": "输入备注，可多行...",
    "modal.create.placeholder": "输入任务内容...",
    "modal.create.pleaseSelect": "请选择日期",
    "modal.create.priority": "优先级",
    "modal.create.save": "保存",
    "modal.create.setTime": "+ 设置时间",
    "modal.create.time": "时间",
    "modal.create.timeInvalidKept": "任务里的时间值 {time} 不是有效的时钟时间，已原样保留；如需修改请直接编辑笔记中该行",
    "modal.create.to": "至",
    "modal.create.toggleComplete": "切换完成状态",
    "modal.create.toggleFail": "操作失败，该任务可能已被修改，将刷新列表",
    "modal.create.viewAll": "查看全部 {n} 个任务",
    "modal.create.weekday.fri": "周五",
    "modal.create.weekday.mon": "周一",
    "modal.create.weekday.sat": "周六",
    "modal.create.weekday.sun": "周日",
    "modal.create.weekday.thu": "周四",
    "modal.create.weekday.tue": "周二",
    "modal.create.weekday.wed": "周三",
    "modal.date.confirm": "确定",
    "modal.date.currentYear": "当前年份: {year}",
    "modal.date.month": "月份",
    "modal.date.monthSuffix": "{m}月",
    "modal.date.title": "选择日期",
    "modal.date.year": "年份",
    "modal.date.yearSuffix": "{y}年",
    "modal.filter.all": "全部",
    "modal.filter.selected": "已选 {n}",
    "modal.filter.title": "按类别筛选",
    "modal.filter.untagged": "无标签",
    "notice.badDate": "月历任务：发现 📅/🛫 后日期无法识别（含非法日期如 2026-02-30）的任务行，已忽略（详情见控制台）",
    "notice.cantOpenView": "月历任务：无法打开视图，请重启 Obsidian 后重试",
    "notice.catExists": "类别「{name}」已存在",
    "notice.catInvalid": "类别名不合法：不能为空、不能含空格或 #、不能是纯数字",
    "notice.createdRefreshFail": "任务已创建，刷新失败请手动切换月份",
    "notice.editSavedBut": "编辑已保存，但原任务行未能自动删除，请检查是否重复",
    "notice.holidayPartial": "节假日数据已刷新（{ok}/{total} 年成功）",
    "notice.holidayNoData": "节假日数据已更新；{years} 官方尚未公告，已跳过",
    "notice.holidayRefreshFail": "刷新节假日数据失败，请检查网络",
    "notice.holidayRefreshed": "节假日数据已刷新！",
    "notice.opFail": "操作失败，请重试",
    "notice.taskFileElsewhere": "月历任务：库里已有同名任务文件「{path}」，任务写在它里面（不在所设的记录位置内）。想改用所设位置，请把该文件移过去",
    "notice.oversized": "月历任务：跨天任务区间超过 {limit} 天，仅显示开始与结束日期（详情见控制台）",
    "notice.settingsLoadFail": "设置加载失败，已回退默认设置",
    "notice.settingsBackup": "设置读取失败，已回退默认值；原文件已另存为 data.corrupt-时间戳.json，需要时可手动恢复",
    "notice.settingsBackupFail": "无法备份损坏的设置文件，已取消保存以保护原文件；请检查插件目录的文件权限与磁盘空间",
    "notice.settingsSaveFail": "设置保存失败，请检查磁盘空间与文件权限",
    "settings.archive.desc": "决定新任务写入哪个文件。切换后不影响已有文件，历史任务仍会全部显示。",
    "settings.archive.month": "按月（{file}）",
    "settings.archive.year": "按年（{file}）",
    "settings.autoHoliday.desc": "启动时预取节假日，浏览其他年份时按需获取。",
    "settings.autoHoliday.name": "启动时自动刷新节假日",
    "settings.catAdd": "添加",
    "settings.catColor": "颜色 {name}",
    "settings.catColorNames": "蓝,紫,绿,橙,红,青,粉,灰",
    "settings.catDelete": "删除",
    "settings.catDeleteAria": "删除类别 {name}",
    "settings.catDown": "下移 {name}",
    "settings.catEmpty": "暂无已知类别，用下方输入框添加",
    "settings.catKnown.desc": "维护创建弹窗与漏斗面板的顺序和颜色。类别本身是任务行尾的 #标签，在这里增删不会修改任何笔记。",
    "settings.catKnown.name": "已知类别",
    "settings.catPlaceholder": "新类别名称，如：健身",
    "settings.catUp": "上移 {name}",
    "settings.defaultAllDay.desc": "新建任务时默认为全天任务（不带具体时间）",
    "settings.defaultAllDay.name": "默认全天任务",
    "settings.firstDow.desc": "设置日历每周的起始日",
    "settings.firstDow.name": "每周第一天",
    "settings.folder.dead": "{folder}（已失效）",
    "settings.folder.default": "默认（任务）",
    "settings.folder.desc": "新建任务列表文件时优先使用此文件夹。如果这里没有对应年份或月份的文件，插件会先查找并使用其他文件夹中已有的对应文件。更改位置不会移动旧文件。",
    "settings.hideStrike.desc": "同时隐藏已完成任务的过期标记。",
    "settings.hideStrike.name": "已完成隐藏删除线",
    "settings.loading": "加载中...",
    "settings.refreshBtn": "刷新",
    "settings.refreshHoliday.desc": "从 holiday-cn / timor.tech 数据源获取最新节假日数据",
    "settings.refreshHoliday.name": "刷新节假日数据",
    "settings.section.archive": "归档周期",
    "settings.section.category": "类别管理",
    "settings.section.display": "显示",
    "settings.section.folder": "记录位置",
    "settings.longPressToAdd.desc": "手机月视图和大周视图中，长按空白处代替轻点添加。",
    "settings.longPressToAdd.name": "长按格子添加任务",
    "settings.section.holiday": "节假日数据",
    "settings.confirmStorage": "保存",
    "settings.pendingPath": "待应用",
    "settings.changeNative": "更改",
    "settings.manageNative": "管理",
    "settings.storageTitle": "数据与存储",
    "settings.discard": "取消",
    "settings.section.storage": "任务",
    "settings.showCompleted.desc": "在月历中显示已完成的任务",
    "settings.showCompleted.name": "显示已完成任务",
    "settings.showHoliday.desc": "标注法定节假日和调休信息",
    "settings.showHoliday.name": "显示节假日",
    "settings.showLunar.desc": "在日期下方显示农历日期和节气",
    "settings.showLunar.name": "显示农历",
    "settings.taskSource.desc": "选择月历从哪些文件读取任务。两种模式下，勾选、编辑或删除都会修改任务所在的文件。选择「读取全库」后，普通笔记中的带日期任务也会显示。",
    "settings.taskSource.files": "仅任务列表文件",
    "settings.taskSource.name": "任务来源",
    "settings.taskSource.vault": "读取全库",
    "settings.tasksLimit.desc": "控制日期格和当天面板默认显示的任务数。",
    "settings.tasksLimit.name": "每日任务显示数量",
    "settings.view.desc": "下次打开时使用上次选择的视图。",
    "settings.view.name": "默认视图",
    "view.agenda.addOne": "添加",
    "view.agenda.clearFilterAria": "清除当前类别筛选",
    "view.agenda.emptyDay": "这天没安排",
    "view.agenda.emptyFiltered": "当前筛选下这天没有任务",
    "view.agenda.hasTaskDot": "这天有安排",
    "view.agenda.manageDay": "管理",
    "view.agenda.overdueDot": "这天有逾期未完成",
    "view.cell.category": "类别：{category}",
    "view.cell.duration": "{days}天",
    "view.cell.loadError": "任务加载失败，请查看控制台",
    "view.cell.longPressHint": "长按格子约半秒可添加任务，单击空白处不会新建",
    "view.cell.timeDuration": "{time} · {days}天",
    "view.header.nextMonth": "下月",
    "view.header.nextThreeDay": "下三天",
    "view.header.nextWeek": "下一周",
    "view.header.pickView": "切换视图",
    "view.header.prevMonth": "上月",
    "view.header.prevThreeDay": "上三天",
    "view.header.prevWeek": "上一周",
    "view.header.thisWeek": "回到本周",
    "view.header.title": "月历任务",
    "view.header.titleTip": "点击快速切换日期",
    "view.header.today": "回到本月",
    "view.menu.title": "视图",
    "view.mode.agenda": "小月视图",
    "view.mode.bigWeek": "大周视图",
    "view.mode.desc.agenda": "整月铺满屏幕，任务在下方明细区",
    "view.mode.desc.bigWeek": "只看一周，任务写在格子里",
    "view.mode.desc.list": "整月铺满屏幕，任务写在格子里",
    "view.mode.desc.timeGrid": "三天按小时铺开，拖动排任务",
    "view.mode.desc.week": "只看一周，任务在下方明细区",
    "view.mode.list": "大月视图",
    "view.mode.timeGrid": "三天视图",
    "view.mode.week": "小周视图",
    "view.month.1": "1月",
    "view.month.10": "10月",
    "view.month.11": "11月",
    "view.month.12": "12月",
    "view.month.2": "2月",
    "view.month.3": "3月",
    "view.month.4": "4月",
    "view.month.5": "5月",
    "view.month.6": "6月",
    "view.month.7": "7月",
    "view.month.8": "8月",
    "view.month.9": "9月",
    "view.month.title": "{year}年 {monthName}",
    "view.week.load": "共 {n} 项 · 完成 {m}",
    "view.week.loadHiddenHint": "其中 {m} 项已完成，按当前设置未在格子中显示",
    "view.week.number": "第 {n} 周",
    "view.week.relative.next": "下周",
    "view.week.relative.prev": "上周",
    "view.week.relative.this": "本周",
    "view.week.title": "{a} – {b}",
    "view.timegrid.addTask": "新建任务",
    "view.timegrid.badTime": "时间段无效：结束不晚于开始",

    "view.timegrid.alldayLabel": "全天",
    "view.timegrid.alldayCollapse": "收起全天任务",
    "view.timegrid.alldayCount": "{n} 项",
    "view.timegrid.alldayExpand": "展开全天任务",
    "view.timegrid.today": "今天",
    "view.timegrid.updateFail": "时间没能写入，请重试",
    "view.weekday.fri": "五",
    "view.weekday.mon": "一",
    "view.weekday.sat": "六",
    "view.weekday.sun": "日",
    "view.weekday.thu": "四",
    "view.weekday.tue": "二",
    "view.weekday.wed": "三"
  },
  "zh-TW": {
    "cmd.open": "開啟月曆任務視圖",
    "cmd.refresh": "重新整理月曆任務視圖",
    "cmd.toggle": "迴圈切換月曆檢視（大月 / 小月 / 大週 / 小週 / 三天檢視）",
    "error.badDateConsole": "月曆任務：無法識別的日期任務行 ({path}:{line}): {text}",
    "error.builtinHoliday": "月曆任務：插件目錄下的 holidays.json 解析失敗，已改用隨包內建的節假日資料",
    "error.createFail": "建立任務失敗：",
    "error.delayRefresh": "延遲重新整理失敗：",
    "error.deleteFail": "刪除任務失敗：",
    "error.deleteOldFail": "刪除原任務行失敗：",
    "error.fileNotFound": "檔案不存在：{path}",
    "error.fileNotFound2": "檔案不存在：{path}",
    "error.folderCreate": "在資料夾「{folder}」建立任務檔案失敗：",
    "error.holidayApi": "節假日數據：{year} 年 API 呼叫失敗",
    "error.holidayApiEmpty": "節假日數據：{year} 年 API 傳回了 holiday 欄位但未解析出任何有效條目，回應結構可能已變化",
    "error.holidayApiFormat": "API 格式錯誤",
    "error.holidayCN": "月曆任務：holiday-cn 數據源取得 {year} 年失敗，嘗試 timor.tech",
    "error.holidayCNFormat": "holiday-cn 數據格式錯誤",
    "error.holidayTimeout1": "請求逾時（8s）：{year}年節假日數據",
    "error.holidayTimeout2": "請求逾時（8s）：{year}年 holiday-cn 數據",
    "error.holidaysDataFormat": "月曆任務：holidaysData 中 {year} 年的數據格式非法，已忽略",
    "error.holidaysDataKey": "月曆任務：holidaysData 中鍵「{year}」不是合法年份，已忽略",
    "error.holidaysJsonFormat": "月曆任務：holidays.json 中 {year} 年的數據格式非法，已忽略",
    "error.lineInvalid1": "行號已失效，該行不是任務：{line}",
    "error.lineInvalid2": "行號已失效，該行不是目標任務：{line}",
    "error.lineInvalidDel1": "行號已失效，該行不是任務，拒絕刪除：{line}",
    "error.lineInvalidDel2": "行號已失效，該行不是目標任務，拒絕刪除：{line}",
    "error.lineRange": "行號超出範圍：{line}",
    "error.loadTasks": "載入任務失敗：",
    "error.noteSaveFail": "備註儲存失敗：",
    "error.oversizedConsole": "月曆任務：跨天任務區間 {start} ~ {due} 超過 {limit} 天，僅掛載首尾兩日 ({path}:{line}): {content}",
    "error.parseFile": "解析檔案失敗：{path}",
    "error.postCreateRefresh": "建立後重新整理視圖失敗：",
    "error.rawLineNotFound": "按 rawLine 未找到任務行：{path}",
    "error.refreshHoliday": "重新整理節假日數據失敗：",
    "error.refreshView": "重新整理月曆檢視失敗：",
    "error.renderGrid": "重繪月曆網格失敗：",
    "error.settingsLoad": "設定載入失敗，使用預設值：",
    "error.settingsSave": "設定儲存失敗：",
    "error.toggleFail": "切換任務狀態失敗：",
    "file.autoCreated": "由「月曆任務」插件自動創建。",
    "holiday.workday": "班",
    "lunar.branch.1": "子",
    "lunar.branch.10": "酉",
    "lunar.branch.11": "戌",
    "lunar.branch.12": "亥",
    "lunar.branch.2": "丑",
    "lunar.branch.3": "寅",
    "lunar.branch.4": "卯",
    "lunar.branch.5": "辰",
    "lunar.branch.6": "巳",
    "lunar.branch.7": "午",
    "lunar.branch.8": "未",
    "lunar.branch.9": "申",
    "lunar.day.1": "初一",
    "lunar.day.10": "初十",
    "lunar.day.11": "十一",
    "lunar.day.12": "十二",
    "lunar.day.13": "十三",
    "lunar.day.14": "十四",
    "lunar.day.15": "十五",
    "lunar.day.16": "十六",
    "lunar.day.17": "十七",
    "lunar.day.18": "十八",
    "lunar.day.19": "十九",
    "lunar.day.2": "初二",
    "lunar.day.20": "二十",
    "lunar.day.21": "廿一",
    "lunar.day.22": "廿二",
    "lunar.day.23": "廿三",
    "lunar.day.24": "廿四",
    "lunar.day.25": "廿五",
    "lunar.day.26": "廿六",
    "lunar.day.27": "廿七",
    "lunar.day.28": "廿八",
    "lunar.day.29": "廿九",
    "lunar.day.3": "初三",
    "lunar.day.30": "三十",
    "lunar.day.4": "初四",
    "lunar.day.5": "初五",
    "lunar.day.6": "初六",
    "lunar.day.7": "初七",
    "lunar.day.8": "初八",
    "lunar.day.9": "初九",
    "lunar.leap": "閏{monthName}月",
    "lunar.month.1": "正",
    "lunar.month.10": "十",
    "lunar.month.11": "冬",
    "lunar.month.12": "臘",
    "lunar.month.2": "二",
    "lunar.month.3": "三",
    "lunar.month.4": "四",
    "lunar.month.5": "五",
    "lunar.month.6": "六",
    "lunar.month.7": "七",
    "lunar.month.8": "八",
    "lunar.month.9": "九",
    "lunar.monthSuffix": "{monthName}月",
    "lunar.rangeError": "年份超出支援範圍（1900-2100）",
    "lunar.stem.1": "甲",
    "lunar.stem.10": "癸",
    "lunar.stem.2": "乙",
    "lunar.stem.3": "丙",
    "lunar.stem.4": "丁",
    "lunar.stem.5": "戊",
    "lunar.stem.6": "己",
    "lunar.stem.7": "庚",
    "lunar.stem.8": "辛",
    "lunar.stem.9": "壬",
    "lunar.zodiac.1": "鼠",
    "lunar.zodiac.10": "雞",
    "lunar.zodiac.11": "狗",
    "lunar.zodiac.12": "豬",
    "lunar.zodiac.2": "牛",
    "lunar.zodiac.3": "虎",
    "lunar.zodiac.4": "兔",
    "lunar.zodiac.5": "龍",
    "lunar.zodiac.6": "蛇",
    "lunar.zodiac.7": "馬",
    "lunar.zodiac.8": "羊",
    "lunar.zodiac.9": "猴",
    "modal.create.add": "新增任務",
    "modal.create.allDay": "全天",
    "modal.create.cancel": "取消",
    "modal.create.catMore": "更多",
    "modal.create.category": "類別",
    "modal.create.categoryAria": "類別 {label}",
    "modal.create.collapse": "收起",
    "modal.create.dateLine": "{m}月{day}日 · {weekday}",
    "modal.create.delete": "刪除任務",
    "task.deletedToast": "已刪除",
    "task.undo": "撤銷",
    "task.conflict": "筆記已變更或無法安全寫入，請重新整理後再試",
    "task.yaml": "請先補全筆記頂部的 YAML 屬性區結束標記 ---",
    "task.movePartial": "移動狀態未確認，請核對來源與目標檔案後再操作",
    "task.undoFail": "撤銷失敗，請手動補回",
    "modal.create.deleteFail": "刪除失敗，該任務可能已被修改，將重新整理列表",
    "modal.create.displayDate": "{y}/{m}/{d}",
    "modal.create.dragToClose": "下滑關閉",
    "modal.create.edit": "編輯任務",
    "modal.create.empty": "任務內容不能為空（元數據標記已被自動剝離）",
    "modal.create.endBeforeStart": "結束日期不能早於開始日期",
    "modal.create.endBeforeStartTime": "結束時間須晚於開始時間",
    "modal.create.endNeedToggle": "先勾選跨天",
    "modal.create.existingCount": "該日已有 {n} 個任務",
    "modal.create.expand": "展開",
    "modal.create.fail": "建立任務失敗，請重試",
    "modal.create.fillBoth": "請同時填寫開始與結束時間",
    "modal.create.goto": "跳轉到文檔",
    "modal.create.high": "高",
    "modal.create.medium": "中",
    "modal.create.multiDay": "跨天任務",
    "modal.create.noDateMark": "該任務沒有日期標記，無法定位編輯",
    "modal.create.none": "普通",
    "modal.create.note": "備註",
    "modal.create.noteAdd": "＋新增備註",
    "modal.create.noteAria": "為這條任務寫備註",
    "modal.create.notePlaceholder": "輸入備註，可多行...",
    "modal.create.placeholder": "輸入任務內容…",
    "modal.create.pleaseSelect": "請選擇日期",
    "modal.create.priority": "優先級",
    "modal.create.save": "儲存",
    "modal.create.setTime": "+ 設定時間",
    "modal.create.time": "時間",
    "modal.create.timeInvalidKept": "任務裡的時間值 {time} 不是有效的時鐘時間，已原樣保留；如需修改請直接編輯筆記中該行",
    "modal.create.to": "至",
    "modal.create.toggleComplete": "切換完成狀態",
    "modal.create.toggleFail": "操作失敗，該任務可能已被修改，將重新整理列表",
    "modal.create.viewAll": "檢視全部 {n} 個任務",
    "modal.create.weekday.fri": "週五",
    "modal.create.weekday.mon": "週一",
    "modal.create.weekday.sat": "週六",
    "modal.create.weekday.sun": "週日",
    "modal.create.weekday.thu": "週四",
    "modal.create.weekday.tue": "週二",
    "modal.create.weekday.wed": "週三",
    "modal.date.confirm": "確定",
    "modal.date.currentYear": "目前年份：{year}",
    "modal.date.month": "月份",
    "modal.date.monthSuffix": "{m}月",
    "modal.date.title": "選擇日期",
    "modal.date.year": "年份",
    "modal.date.yearSuffix": "{y}年",
    "modal.filter.all": "全部",
    "modal.filter.selected": "已選 {n}",
    "modal.filter.title": "按類別篩選",
    "modal.filter.untagged": "無標籤",
    "notice.badDate": "月曆任務：發現 📅/🛫 後日期無法識別（含非法日期如 2026-02-30）的任務行，已忽略（詳情見主控台）",
    "notice.cantOpenView": "月曆任務：無法開啟視圖，請重啟 Obsidian 後重試",
    "notice.catExists": "類別「{name}」已存在",
    "notice.catInvalid": "類別名不合法：不能為空、不能含空格或 #、不能是純數字",
    "notice.createdRefreshFail": "任務已建立，重新整理失敗請手動切換月份",
    "notice.editSavedBut": "編輯已儲存，但原任務行未能自動刪除，請檢查是否重複",
    "notice.holidayPartial": "節假日數據已重新整理（{ok}/{total} 年成功）",
    "notice.holidayNoData": "節假日資料已更新；{years} 官方尚未公告，已略過",
    "notice.holidayRefreshFail": "重新整理節假日數據失敗，請檢查網路",
    "notice.holidayRefreshed": "節假日數據已重新整理！",
    "notice.opFail": "操作失敗，請重試",
    "notice.taskFileElsewhere": "月曆任務：庫裡已有同名任務檔案「{path}」，任務寫在它裡面（不在所設的記錄位置內）。想改用所設位置，請把該檔案移過去",
    "notice.oversized": "月曆任務：跨天任務區間超過 {limit} 天，僅顯示開始與結束日期（詳情見主控台）",
    "notice.settingsLoadFail": "設定載入失敗，已回退預設值",
    "notice.settingsBackup": "設定讀取失敗，已回退預設值；原檔案已另存為 data.corrupt-時間戳.json，需要時可手動還原",
    "notice.settingsBackupFail": "無法備份損毀的設定檔，已取消儲存以保護原檔；請檢查外掛目錄的檔案權限與磁碟空間",
    "notice.settingsSaveFail": "設定儲存失敗，請檢查磁碟空間與檔案權限",
    "settings.archive.desc": "決定新任務寫入哪個檔案。切換後不影響已有檔案，歷史任務仍會全部顯示。",
    "settings.archive.month": "按月（{file}）",
    "settings.archive.year": "按年（{file}）",
    "settings.autoHoliday.desc": "啟動時預取節假日，瀏覽其他年份時按需取得。",
    "settings.autoHoliday.name": "啟動時自動重新整理節假日",
    "settings.catAdd": "新增",
    "settings.catColor": "顏色 {name}",
    "settings.catColorNames": "藍,紫,綠,橙,紅,青,粉,灰",
    "settings.catDelete": "刪除",
    "settings.catDeleteAria": "刪除類別 {name}",
    "settings.catDown": "下移 {name}",
    "settings.catEmpty": "暫無已知類別，用下方輸入框新增",
    "settings.catKnown.desc": "維護建立彈窗與漏斗面板的順序和顏色。類別本身是任務行尾的 #標籤，在這裡增刪不會修改任何筆記。",
    "settings.catKnown.name": "已知類別",
    "settings.catPlaceholder": "新類別名稱，如：健身",
    "settings.catUp": "上移 {name}",
    "settings.defaultAllDay.desc": "新建任務時預設為全天任務（不帶具體時間）",
    "settings.defaultAllDay.name": "預設全天任務",
    "settings.firstDow.desc": "設定日曆每週的起始日",
    "settings.firstDow.name": "每週第一天",
    "settings.folder.dead": "{folder}（已失效）",
    "settings.folder.default": "預設（任務）",
    "settings.folder.desc": "新增任務列表檔案時優先使用此資料夾。如果這裡沒有對應年份或月份的檔案，外掛會先尋找並使用其他資料夾中已有的對應檔案。變更位置不會移動舊檔案。",
    "settings.hideStrike.desc": "同時隱藏已完成任務的逾期標記。",
    "settings.hideStrike.name": "已完成隱藏刪除線",
    "settings.loading": "載入中…",
    "settings.refreshBtn": "重新整理",
    "settings.refreshHoliday.desc": "從 holiday-cn / timor.tech 數據源取得最新節假日數據",
    "settings.refreshHoliday.name": "重新整理節假日數據",
    "settings.section.archive": "歸檔週期",
    "settings.section.category": "類別管理",
    "settings.section.display": "顯示",
    "settings.section.folder": "記錄位置",
    "settings.longPressToAdd.desc": "手機月檢視和大週檢視中，長按空白處代替輕點新增。",
    "settings.longPressToAdd.name": "長按格子新增任務",
    "settings.section.holiday": "節假日數據",
    "settings.confirmStorage": "儲存",
    "settings.pendingPath": "待套用",
    "settings.changeNative": "變更",
    "settings.manageNative": "管理",
    "settings.storageTitle": "資料與儲存",
    "settings.discard": "取消",
    "settings.section.storage": "任務",
    "settings.showCompleted.desc": "在月曆中顯示已完成的任務",
    "settings.showCompleted.name": "顯示已完成任務",
    "settings.showHoliday.desc": "標註法定節假日和調休資訊",
    "settings.showHoliday.name": "顯示節假日",
    "settings.showLunar.desc": "在日期下方顯示農曆日期和節氣",
    "settings.showLunar.name": "顯示農曆",
    "settings.taskSource.desc": "選擇月曆從哪些檔案讀取任務。兩種模式下，勾選、編輯或刪除都會修改任務所在的檔案。選擇「讀取全庫」後，一般筆記中有日期的任務也會顯示。",
    "settings.taskSource.files": "僅任務列表檔案",
    "settings.taskSource.name": "任務來源",
    "settings.taskSource.vault": "讀取全庫",
    "settings.tasksLimit.desc": "控制日期格和當天面板預設顯示的任務數。",
    "settings.tasksLimit.name": "每日任務顯示數量",
    "settings.view.desc": "下次開啟時使用上次選擇的檢視。",
    "settings.view.name": "預設檢視",
    "view.agenda.addOne": "添加",
    "view.agenda.clearFilterAria": "清除目前類別篩選",
    "view.agenda.emptyDay": "這天沒安排",
    "view.agenda.emptyFiltered": "目前篩選下這天沒有任務",
    "view.agenda.hasTaskDot": "這天有安排",
    "view.agenda.manageDay": "管理",
    "view.agenda.overdueDot": "這天有逾期未完成",
    "view.cell.category": "類別：{category}",
    "view.cell.duration": "{days}天",
    "view.cell.loadError": "任務載入失敗，請查看主控台",
    "view.cell.longPressHint": "長按格子約半秒可新增任務，單擊空白處不會新增",
    "view.cell.timeDuration": "{time} · {days}天",
    "view.header.nextMonth": "下月",
    "view.header.nextThreeDay": "下三天",
    "view.header.nextWeek": "下一週",
    "view.header.pickView": "切換檢視",
    "view.header.prevMonth": "上月",
    "view.header.prevThreeDay": "上三天",
    "view.header.prevWeek": "上一週",
    "view.header.thisWeek": "回到本週",
    "view.header.title": "月曆任務",
    "view.header.titleTip": "點擊快速切換日期",
    "view.header.today": "回到本月",
    "view.menu.title": "檢視",
    "view.mode.agenda": "小月檢視",
    "view.mode.bigWeek": "大週檢視",
    "view.mode.desc.agenda": "整月鋪滿螢幕，任務在下方明細區",
    "view.mode.desc.bigWeek": "只看一週，任務寫在格子裡",
    "view.mode.desc.list": "整月鋪滿螢幕，任務寫在格子裡",
    "view.mode.desc.timeGrid": "三天按小時鋪開，拖動排任務",
    "view.mode.desc.week": "只看一週，任務在下方明細區",
    "view.mode.list": "大月檢視",
    "view.mode.timeGrid": "三天檢視",
    "view.mode.week": "小週檢視",
    "view.month.1": "1月",
    "view.month.10": "10月",
    "view.month.11": "11月",
    "view.month.12": "12月",
    "view.month.2": "2月",
    "view.month.3": "3月",
    "view.month.4": "4月",
    "view.month.5": "5月",
    "view.month.6": "6月",
    "view.month.7": "7月",
    "view.month.8": "8月",
    "view.month.9": "9月",
    "view.month.title": "{year}年 {monthName}",
    "view.week.load": "共 {n} 項 · 完成 {m}",
    "view.week.loadHiddenHint": "其中 {m} 項已完成，依目前設定未在格子中顯示",
    "view.week.number": "第 {n} 週",
    "view.week.relative.next": "下週",
    "view.week.relative.prev": "上週",
    "view.week.relative.this": "本週",
    "view.week.title": "{a} – {b}",
    "view.timegrid.addTask": "新建任務",
    "view.timegrid.badTime": "時間段無效：結束不晚於開始",

    "view.timegrid.alldayLabel": "全天",
    "view.timegrid.alldayCollapse": "收合全天任務",
    "view.timegrid.alldayCount": "{n} 項",
    "view.timegrid.alldayExpand": "展開全天任務",
    "view.timegrid.today": "今天",
    "view.timegrid.updateFail": "時間沒能寫入，請重試",
    "view.weekday.fri": "五",
    "view.weekday.mon": "一",
    "view.weekday.sat": "六",
    "view.weekday.sun": "日",
    "view.weekday.thu": "四",
    "view.weekday.tue": "二",
    "view.weekday.wed": "三"
  },
  "en": {
    "cmd.open": "Open Monthly Tasks View",
    "cmd.refresh": "Refresh Monthly Tasks View",
    "cmd.toggle": "Cycle views (Month Cells / Month Agenda / Week Cells / Week Agenda / 3-Day Timeline)",
    "error.badDateConsole": "Monthly Tasks: Unrecognizable date task line ({path}:{line}): {text}",
    "error.builtinHoliday": "Monthly Tasks: Failed to parse holidays.json in the plugin folder; using the built-in holiday data instead.",
    "error.createFail": "Create task failed:",
    "error.delayRefresh": "Delayed refresh failed:",
    "error.deleteFail": "Delete task failed:",
    "error.deleteOldFail": "Delete original task line failed:",
    "error.fileNotFound": "File not found: {path}",
    "error.fileNotFound2": "File not found: {path}",
    "error.folderCreate": "Create task file in folder \"{folder}\" failed:",
    "error.holidayApi": "Holiday data: {year} API call failed",
    "error.holidayApiEmpty": "Holiday data: {year} API returned holiday field but no valid entries parsed, response structure may have changed",
    "error.holidayApiFormat": "API format error",
    "error.holidayCN": "Monthly Tasks: holiday-cn data source fetch {year} failed, trying timor.tech",
    "error.holidayCNFormat": "holiday-cn data format error",
    "error.holidayTimeout1": "Request timeout (8s): {year} holiday data",
    "error.holidayTimeout2": "Request timeout (8s): {year} holiday-cn data",
    "error.holidaysDataFormat": "Monthly Tasks: {year} data format in holidaysData is invalid, ignored",
    "error.holidaysDataKey": "Monthly Tasks: key \"{year}\" in holidaysData is not a valid year, ignored",
    "error.holidaysJsonFormat": "Monthly Tasks: {year} data format in holidays.json is invalid, ignored",
    "error.lineInvalid1": "Line number invalid, line is not a task: {line}",
    "error.lineInvalid2": "Line number invalid, line is not target task: {line}",
    "error.lineInvalidDel1": "Line number invalid, line is not a task, delete refused: {line}",
    "error.lineInvalidDel2": "Line number invalid, line is not target task, delete refused: {line}",
    "error.lineRange": "Line number out of range: {line}",
    "error.loadTasks": "Load tasks failed:",
    "error.noteSaveFail": "Save note failed:",
    "error.oversizedConsole": "Monthly Tasks: Multi-day task range {start} ~ {due} exceeds {limit} days, only mounting start and end dates ({path}:{line}): {content}",
    "error.parseFile": "Parse file failed: {path}",
    "error.postCreateRefresh": "Post-create refresh view failed:",
    "error.rawLineNotFound": "Task line not found by rawLine: {path}",
    "error.refreshHoliday": "Refresh holiday data failed:",
    "error.refreshView": "Refresh calendar view failed:",
    "error.renderGrid": "Render calendar grid failed:",
    "error.settingsLoad": "Settings load failed, using defaults:",
    "error.settingsSave": "Settings save failed:",
    "error.toggleFail": "Toggle task status failed:",
    "file.autoCreated": "Auto-created by the Monthly Tasks plugin.",
    "holiday.workday": "Work",
    "lunar.branch.1": "Zi",
    "lunar.branch.10": "You",
    "lunar.branch.11": "Xu",
    "lunar.branch.12": "Hai",
    "lunar.branch.2": "Chou",
    "lunar.branch.3": "Yin",
    "lunar.branch.4": "Mao",
    "lunar.branch.5": "Chen",
    "lunar.branch.6": "Si",
    "lunar.branch.7": "Wu",
    "lunar.branch.8": "Wei",
    "lunar.branch.9": "Shen",
    "lunar.day.1": "1st",
    "lunar.day.10": "10th",
    "lunar.day.11": "11th",
    "lunar.day.12": "12th",
    "lunar.day.13": "13th",
    "lunar.day.14": "14th",
    "lunar.day.15": "15th",
    "lunar.day.16": "16th",
    "lunar.day.17": "17th",
    "lunar.day.18": "18th",
    "lunar.day.19": "19th",
    "lunar.day.2": "2nd",
    "lunar.day.20": "20th",
    "lunar.day.21": "21st",
    "lunar.day.22": "22nd",
    "lunar.day.23": "23rd",
    "lunar.day.24": "24th",
    "lunar.day.25": "25th",
    "lunar.day.26": "26th",
    "lunar.day.27": "27th",
    "lunar.day.28": "28th",
    "lunar.day.29": "29th",
    "lunar.day.3": "3rd",
    "lunar.day.30": "30th",
    "lunar.day.4": "4th",
    "lunar.day.5": "5th",
    "lunar.day.6": "6th",
    "lunar.day.7": "7th",
    "lunar.day.8": "8th",
    "lunar.day.9": "9th",
    "lunar.leap": "Leap {monthName}",
    "lunar.month.1": "1st",
    "lunar.month.10": "10th",
    "lunar.month.11": "11th",
    "lunar.month.12": "12th",
    "lunar.month.2": "2nd",
    "lunar.month.3": "3rd",
    "lunar.month.4": "4th",
    "lunar.month.5": "5th",
    "lunar.month.6": "6th",
    "lunar.month.7": "7th",
    "lunar.month.8": "8th",
    "lunar.month.9": "9th",
    "lunar.monthSuffix": "{monthName}",
    "lunar.rangeError": "Year out of supported range (1900-2100)",
    "lunar.stem.1": "Jia",
    "lunar.stem.10": "Gui",
    "lunar.stem.2": "Yi",
    "lunar.stem.3": "Bing",
    "lunar.stem.4": "Ding",
    "lunar.stem.5": "Wu",
    "lunar.stem.6": "Ji",
    "lunar.stem.7": "Geng",
    "lunar.stem.8": "Xin",
    "lunar.stem.9": "Ren",
    "lunar.zodiac.1": "Rat",
    "lunar.zodiac.10": "Rooster",
    "lunar.zodiac.11": "Dog",
    "lunar.zodiac.12": "Pig",
    "lunar.zodiac.2": "Ox",
    "lunar.zodiac.3": "Tiger",
    "lunar.zodiac.4": "Rabbit",
    "lunar.zodiac.5": "Dragon",
    "lunar.zodiac.6": "Snake",
    "lunar.zodiac.7": "Horse",
    "lunar.zodiac.8": "Goat",
    "lunar.zodiac.9": "Monkey",
    "modal.create.add": "Add Task",
    "modal.create.allDay": "All Day",
    "modal.create.cancel": "Cancel",
    "modal.create.catMore": "More",
    "modal.create.category": "Category",
    "modal.create.categoryAria": "Category {label}",
    "modal.create.collapse": "Collapse",
    "modal.create.dateLine": "{m}/{day} · {weekday}",
    "modal.create.delete": "Delete Task",
    "task.deletedToast": "Deleted",
    "task.undo": "Undo",
    "task.conflict": "Note changed or cannot be written safely. Refresh and retry.",
    "task.yaml": "Close the YAML frontmatter with --- first.",
    "task.movePartial": "Move status unknown. Check both files before retrying.",
    "task.undoFail": "Undo failed — re-add it manually",
    "modal.create.deleteFail": "Delete failed — the task may have changed; refreshing",
    "modal.create.displayDate": "{m}/{d}/{y}",
    "modal.create.dragToClose": "Swipe down to close",
    "modal.create.edit": "Edit Task",
    "modal.create.empty": "Task text can't be empty (date markers don't count)",
    "modal.create.endBeforeStart": "End date can't be earlier than start date",
    "modal.create.endBeforeStartTime": "End time must be later than start time",
    "modal.create.endNeedToggle": "Check multi-day first",
    "modal.create.existingCount": "{n} tasks on this day",
    "modal.create.expand": "Expand",
    "modal.create.fail": "Couldn't create the task — try again",
    "modal.create.fillBoth": "Fill in both start and end times",
    "modal.create.goto": "Open note",
    "modal.create.high": "High",
    "modal.create.medium": "Medium",
    "modal.create.multiDay": "Multi-day Task",
    "modal.create.noDateMark": "This task has no date marker, so its line can't be located for editing",
    "modal.create.none": "Normal",
    "modal.create.note": "Note",
    "modal.create.noteAdd": "+ Add note",
    "modal.create.noteAria": "Add a note to this task",
    "modal.create.notePlaceholder": "Add a note (multiple lines)…",
    "modal.create.placeholder": "Enter task content…",
    "modal.create.pleaseSelect": "Select a date",
    "modal.create.priority": "Priority",
    "modal.create.save": "Save",
    "modal.create.setTime": "+ Set Time",
    "modal.create.time": "Time",
    "modal.create.timeInvalidKept": "Time value {time} in this task is not a valid clock time, so it was kept as-is. Edit that line in the note to change it.",
    "modal.create.to": "to",
    "modal.create.toggleComplete": "Toggle completion status",
    "modal.create.toggleFail": "That didn't work — the task may have changed; refreshing",
    "modal.create.viewAll": "View all {n} tasks",
    "modal.create.weekday.fri": "Friday",
    "modal.create.weekday.mon": "Monday",
    "modal.create.weekday.sat": "Saturday",
    "modal.create.weekday.sun": "Sunday",
    "modal.create.weekday.thu": "Thursday",
    "modal.create.weekday.tue": "Tuesday",
    "modal.create.weekday.wed": "Wednesday",
    "modal.date.confirm": "OK",
    "modal.date.currentYear": "Current Year: {year}",
    "modal.date.month": "Month",
    "modal.date.monthSuffix": "{m}",
    "modal.date.title": "Select Date",
    "modal.date.year": "Year",
    "modal.date.yearSuffix": "{y}",
    "modal.filter.all": "All",
    "modal.filter.selected": "{n} Selected",
    "modal.filter.title": "Filter by Category",
    "modal.filter.untagged": "No Tag",
    "notice.badDate": "Monthly Tasks: skipped a task with an unreadable 📅/🛫 date (including invalid ones like 2026-02-30); see console",
    "notice.cantOpenView": "Monthly Tasks: couldn't open the view — restart Obsidian and try again",
    "notice.catExists": "Category \"{name}\" already exists",
    "notice.catInvalid": "Invalid category name: must not be empty, contain spaces or #, or be all digits",
    "notice.createdRefreshFail": "Task created, but the view didn't refresh — switch months to see it",
    "notice.editSavedBut": "Edit saved, but the original line couldn't be removed — check for duplicates",
    "notice.holidayPartial": "Holiday data refreshed ({ok} of {total} years)",
    "notice.holidayNoData": "Holiday data updated; {years} not yet announced, skipped",
    "notice.holidayRefreshFail": "Couldn't refresh holiday data — check your connection",
    "notice.holidayRefreshed": "Holiday data refreshed!",
    "notice.opFail": "That didn't work — try again",
    "notice.taskFileElsewhere": "Monthly Tasks: a task file with the same name already exists at \"{path}\", so tasks are written there (outside the configured location). Move that file to switch to the configured location",
    "notice.oversized": "Monthly Tasks: Multi-day range exceeds {limit} days, showing start and end only (see console)",
    "notice.settingsLoadFail": "Settings couldn't be loaded — reverted to defaults",
    "notice.settingsBackup": "Settings failed to load and reverted to defaults; the original file was preserved as data.corrupt-<timestamp>.json",
    "notice.settingsBackupFail": "The damaged settings file could not be backed up. Saving was cancelled to protect it; check plugin-folder permissions and disk space",
    "notice.settingsSaveFail": "Couldn't save settings — check disk space and file permissions",
    "settings.archive.desc": "Which file new tasks are written to. Switching doesn't affect existing files; history still shows.",
    "settings.archive.month": "By Month ({file})",
    "settings.archive.year": "By Year ({file})",
    "settings.autoHoliday.desc": "Fetch holidays at startup and load other years as needed.",
    "settings.autoHoliday.name": "Auto-refresh Holidays on Startup",
    "settings.catAdd": "Add",
    "settings.catColor": "Color {name}",
    "settings.catColorNames": "Blue,Purple,Green,Amber,Red,Cyan,Pink,Gray",
    "settings.catDelete": "Delete",
    "settings.catDeleteAria": "Delete Category {name}",
    "settings.catDown": "Move Down {name}",
    "settings.catEmpty": "No categories yet — add one below",
    "settings.catKnown.desc": "Order and color used in the create dialog and filter panel. A category is just a #tag at the end of a task line — editing here never changes your notes.",
    "settings.catKnown.name": "Known Categories",
    "settings.catPlaceholder": "New category name, e.g. Fitness",
    "settings.catUp": "Move Up {name}",
    "settings.defaultAllDay.desc": "New tasks default to all-day (no specific time)",
    "settings.defaultAllDay.name": "Default All Day Task",
    "settings.firstDow.desc": "Set calendar week start day",
    "settings.firstDow.name": "First Day of Week",
    "settings.folder.dead": "{folder} (missing)",
    "settings.folder.default": "Default (Tasks)",
    "settings.folder.desc": "Preferred folder for new task lists. If no file here matches the year or month, an existing match elsewhere is used before creating a file. Changing this setting does not move files.",
    "settings.hideStrike.desc": "Also hide overdue markers on completed tasks.",
    "settings.hideStrike.name": "Hide Strikethrough for Completed",
    "settings.loading": "Loading…",
    "settings.refreshBtn": "Refresh",
    "settings.refreshHoliday.desc": "Fetch the latest holiday data (holiday-cn → timor.tech)",
    "settings.refreshHoliday.name": "Refresh Holiday Data",
    "settings.section.archive": "Archive Period",
    "settings.section.category": "Category Management",
    "settings.section.display": "Display",
    "settings.section.folder": "Location",
    "settings.longPressToAdd.desc": "On mobile, long-press instead of tapping empty space in month and large week views.",
    "settings.longPressToAdd.name": "Long-press cell to add task",
    "settings.section.holiday": "Holiday Data",
    "settings.confirmStorage": "Save",
    "settings.pendingPath": "Preview",
    "settings.changeNative": "Change",
    "settings.manageNative": "Manage",
    "settings.storageTitle": "Data and storage",
    "settings.discard": "Cancel",
    "settings.section.storage": "Tasks",
    "settings.showCompleted.desc": "Show completed tasks in calendar",
    "settings.showCompleted.name": "Show Completed Tasks",
    "settings.showHoliday.desc": "Mark public holidays and make-up workdays",
    "settings.showHoliday.name": "Show Holidays",
    "settings.showLunar.desc": "Show lunar dates and solar terms under each date",
    "settings.showLunar.name": "Show Lunar Calendar",
    "settings.taskSource.desc": "Choose which files to scan. In both modes, checking, editing or deleting a task changes its original file. Entire vault also includes dated tasks from other notes.",
    "settings.taskSource.files": "Task-list files only",
    "settings.taskSource.name": "Task source",
    "settings.taskSource.vault": "Entire vault",
    "settings.tasksLimit.desc": "Limit tasks initially shown in each day cell and the daily panel.",
    "settings.tasksLimit.name": "Tasks per day",
    "settings.view.desc": "Reopen the last selected view.",
    "settings.view.name": "Default view",
    "view.agenda.addOne": "Add",
    "view.agenda.clearFilterAria": "Clear current category filter",
    "view.agenda.emptyDay": "Nothing planned",
    "view.agenda.emptyFiltered": "No tasks on this day under the current filter",
    "view.agenda.hasTaskDot": "Has tasks on this day",
    "view.agenda.manageDay": "Manage",
    "view.agenda.overdueDot": "Overdue on this day",
    "view.cell.category": "Category: {category}",
    "view.cell.duration": "{days}d",
    "view.cell.loadError": "Couldn't load tasks — see console",
    "view.cell.longPressHint": "Long-press a cell for about half a second to add a task; tapping empty space won't create one",
    "view.cell.timeDuration": "{time} · {days}d",
    "view.header.nextMonth": "Next Month",
    "view.header.nextThreeDay": "Next 3 days",
    "view.header.nextWeek": "Next week",
    "view.header.pickView": "Switch view",
    "view.header.prevMonth": "Previous month",
    "view.header.prevThreeDay": "Previous 3 days",
    "view.header.prevWeek": "Previous week",
    "view.header.thisWeek": "This week",
    "view.header.title": "Monthly Tasks",
    "view.header.titleTip": "Click to pick a date",
    "view.header.today": "Today",
    "view.menu.title": "View",
    "view.mode.agenda": "Month · Agenda",
    "view.mode.bigWeek": "Week · Cells",
    "view.mode.desc.agenda": "Whole month, tasks in the list below",
    "view.mode.desc.bigWeek": "One week only, tasks written in the cells",
    "view.mode.desc.list": "Whole month, tasks written in the cells",
    "view.mode.desc.timeGrid": "Three days by hour, drag to schedule",
    "view.mode.desc.week": "One week only, tasks in the list below",
    "view.mode.list": "Month · Cells",
    "view.mode.timeGrid": "3-Day Timeline",
    "view.mode.week": "Week · Agenda",
    "view.month.1": "Jan",
    "view.month.10": "Oct",
    "view.month.11": "Nov",
    "view.month.12": "Dec",
    "view.month.2": "Feb",
    "view.month.3": "Mar",
    "view.month.4": "Apr",
    "view.month.5": "May",
    "view.month.6": "Jun",
    "view.month.7": "Jul",
    "view.month.8": "Aug",
    "view.month.9": "Sep",
    "view.month.title": "{monthName} {year}",
    "view.week.load": "{n} items · {m} done",
    "view.week.loadHiddenHint": "{m} done, hidden by the current setting",
    "view.week.number": "Week {n}",
    "view.week.relative.next": "Next week",
    "view.week.relative.prev": "Last week",
    "view.week.relative.this": "This week",
    "view.week.title": "{a} – {b}",
    "view.timegrid.addTask": "New task",
    "view.timegrid.badTime": "Invalid time range: end is not after start",

    "view.timegrid.alldayLabel": "all-day",
    "view.timegrid.alldayCollapse": "Hide all-day tasks",
    "view.timegrid.alldayCount": "{n} items",
    "view.timegrid.alldayExpand": "Show all-day tasks",
    "view.timegrid.today": "Today",
    "view.timegrid.updateFail": "Couldn't save the new time. Please try again.",
    "view.weekday.fri": "Fri",
    "view.weekday.mon": "Mon",
    "view.weekday.sat": "Sat",
    "view.weekday.sun": "Sun",
    "view.weekday.thu": "Thu",
    "view.weekday.tue": "Tue",
    "view.weekday.wed": "Wed"
  }
};

var I18N_LANG = "zh-CN";

function tr(key, vars) {
  var dict = I18N[I18N_LANG] || I18N["zh-CN"];
  var s = dict[key];
  if (s === undefined) s = I18N["zh-CN"][key];
  if (s === undefined) return key;
  if (!vars) return s;
  return s.replace(/\{(\w+)\}/g, function (m0, name) {
    return vars[name] === undefined || vars[name] === null ? m0 : String(vars[name]);
  });
}

function resolveLanguage(code) {
  if (!code || typeof code !== "string") return "en";
  const lower = code.toLowerCase();
  if (lower.indexOf("zh") !== 0 && lower.indexOf("cn") !== 0 && lower.indexOf("tw") !== 0 && lower.indexOf("hk") !== 0) {
    return "en";
  }
  if (/hant|tw|hk|mo/.test(lower)) return "zh-TW";
  return "zh-CN";
}

function applyLanguage(setting) {
  let code;
  if (setting && setting !== "auto") {
    code = setting;
  } else {
    try {
      if (typeof import_obsidian.getLanguage === "function") {
        code = import_obsidian.getLanguage();
      } else if (typeof window !== "undefined" && window.moment && typeof window.moment.locale === "function") {
        code = window.moment.locale();
      } else {
        code = navigator.language || "zh-CN";
      }
    } catch {
      code = navigator.language || "zh-CN";
    }
  }
  I18N_LANG = resolveLanguage(code);
  return I18N_LANG;
}

function measureBadge(el, target) {
  const doc = el.ownerDocument;
  const baseline = doc.createElement("span");
  try {
    const cs = (doc.defaultView || window).getComputedStyle(el);
    const fontSize = parseFloat(cs.fontSize);
    if (!(fontSize > 0)) return;
    baseline.className = "mt-measure-block";
    el.appendChild(baseline);
    const rect = el.getBoundingClientRect();
    const baselineTop = baseline.getBoundingClientRect().bottom - rect.top;
    if (!(rect.height > 0 && baselineTop > 0)) return;
    const ctx = doc.createElement("canvas").getContext("2d");
    if (!ctx) return;
    ctx.font = `${cs.fontWeight || "700"} ${fontSize}px ${cs.fontFamily || "sans-serif"}`;
    const m = ctx.measureText(el.textContent || "0");
    const inkHeight = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    if (!Number.isFinite(inkHeight)) return;
    const inkCenter = (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
    target.style.setProperty("--mt-badge-top", ((baselineTop - inkCenter) / fontSize).toFixed(4) + "em");
    target.style.setProperty("--mt-badge-ink", (inkHeight / fontSize).toFixed(4) + "em");
    target.style.setProperty("--mt-badge-w2", (ctx.measureText("00").width / fontSize).toFixed(4) + "em");
  } catch {
    // 旧 WebView 缺少字体度量时沿用 CSS 默认值。
  } finally {
    baseline.remove();
  }
}

function generateTaskId(filePath, lineNumber) {
  return `${filePath}:${lineNumber}`;
}

function parsePriority(content) {
  if (content.includes("\u{1F534}")) {
    return 3 ;
  }
  if (content.includes("\u{1F7E1}")) {
    return 2 ;
  }
  return 0 ;
}

function normalizeDateStr(s) {
  const parts = s.split("-");
  return `${parts[0]}-${parts[1].padStart(2, "0")}-${parts[2].padStart(2, "0")}`;
}
function isValidDateStr(s) {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const [y, m, d] = s.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}
function normalizeTimeStr(t) {
  return t.replace(/\d{1,2}:\d{1,2}/g, (m) => {
    const [h, min] = m.split(":");
    return `${h.padStart(2, "0")}:${min.padStart(2, "0")}`;
  });
}
let invalidDateNoticeShown = false;

// 只取行尾连续标签中的第一个合法标签作类别，其余标签保留在正文。
function cleanTaskContent(rawLine) {
  const norm = splitBlockId(rawLine).body;
  const bodyOnly = norm.replace(/^\s*[-*] \[[ x]\]\s*/i, "");
  const prefixLen = norm.length - bodyOnly.length;
  let category = "";
  let cleanedLine = norm;
  const run = bodyOnly.match(/(?:\s#[^\s#]+)+$/u);
  if (run) {
    let offset = 0;
    for (const raw of run[0].match(/\s(#[^\s#]+)/gu)) {
      const name = raw.trim().slice(1);
      if (/^\d+$/.test(name)) {
        offset += raw.length;
        continue;
      }
      category = name;
      const at = run.index + offset;
      cleanedLine = norm.slice(0, prefixLen + at) + norm.slice(prefixLen + at + raw.length);
      break;
    }
  }
  const content = cleanedLine.replace(/^\s*[-*] \[[ x]\]\s*/i, "").replace(/📅\s*\d{4}-\d{1,2}-\d{1,2}/gu, "").replace(/⏳\s*\d{4}-\d{1,2}-\d{1,2}/gu, "").replace(/🛫\s*\d{4}-\d{1,2}-\d{1,2}/gu, "").replace(/➕\s*\d{4}-\d{1,2}-\d{1,2}/gu, "").replace(/✅\s*\d{4}-\d{1,2}-\d{1,2}/gu, "").replace(/⏰\s*\d{1,2}:\d{1,2}(?:\s*[~～]\s*\d{1,2}:\d{1,2})?/gu, "").replace(/🔴|🟡|🟢/gu, "").replace(/\s+/g, " ").trim();
  return { content, category };
}

function extractPreservedMarkers(rawLine) {
  const markers = [];
  const re = /(?:⏳|➕|✅)\s*\d{4}-\d{1,2}-\d{1,2}|🟢/gu;
  for (const m of String(rawLine || "").matchAll(re)) markers.push(m[0]);
  return markers.join(" ");
}

function extractInvalidTimeMarker(rawLine) {
  const m = String(rawLine || "").match(/⏰\s*\d{1,2}:\d{1,2}(?:\s*[~～]\s*\d{1,2}:\d{1,2})?/u);
  if (!m) return "";
  const compact = m[0].replace(/^⏰/u, "").replace(/～/g, "~").replace(/\s*~\s*/g, "~").trim();
  return isValidTimeValue(compact) ? "" : `⏰ ${compact}`;
}

function extractDueDate(rawLine) {
  const match = rawLine.match(/📅\s*(\d{4}-\d{1,2}-\d{1,2})/u);
  if (!match) return void 0;
  const normalized = normalizeDateStr(match[1]);
  return isValidDateStr(normalized) ? normalized : void 0;
}

function extractStartDate(rawLine) {
  const match = rawLine.match(/🛫\s*(\d{4}-\d{1,2}-\d{1,2})/u);
  if (!match) return void 0;
  const normalized = normalizeDateStr(match[1]);
  return isValidDateStr(normalized) ? normalized : void 0;
}

function extractTime(rawLine) {
  const match = rawLine.match(/⏰\s*(\d{1,2}:\d{1,2}(?:\s*[~～]\s*\d{1,2}:\d{1,2})?)/u);
  if (!match) return void 0;
  const compact = match[1].replace(/～/g, "~").replace(/\s*~\s*/g, "~");
  if (!isValidTimeValue(compact)) return void 0;
  return normalizeTimeStr(compact);
}

const MONTH_NAMES_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MONTH_NAME_NUM = (() => { const m = {}; MONTH_NAMES_EN.forEach((n, i) => { m[n] = i + 1; }); return m; })();
const TASK_FOLDER_NAMES = { "zh-CN": "任务", "zh-TW": "任務", "en": "Tasks" };

function parseTaskListName(name) {
  const base = String(name || "");
  let m = base.match(/^(\d{4})年(?:(\d{2})月)?(任务列表|任務列表)$/);
  if (!m) m = base.match(/^Tasks (\d{4})(?:-(\d{2}))?$/);
  if (!m) return null;
  const month = m[2] ? +m[2] : 0;
  if (m[2] && (month < 1 || month > 12)) return null;
  const lang = m[3] === "任務列表" ? "zh-TW" : m[3] === "任务列表" ? "zh-CN" : "en";
  return { year: +m[1], month, lang };
}
function isTaskListName(name) { return parseTaskListName(name) !== null; }

function taskListFileName(periodId, period, lang) {
  if (lang === "en") {
    const mm = period === "month" ? `-${periodId.slice(5, 7)}` : "";
    return `Tasks ${periodId.slice(0, 4)}${mm}.md`;
  }
  const suffix = lang === "zh-TW" ? "任務列表" : "任务列表";
  return `${periodId}${period === "month" ? "" : "年"}${suffix}.md`;
}
function defaultTaskFolder(lang) { return TASK_FOLDER_NAMES[lang] || TASK_FOLDER_NAMES["zh-CN"]; }
function monthSectionTitle(y, m, lang) {
  return lang === "en" ? `${MONTH_NAMES_EN[parseInt(m, 10) - 1]} ${y}` : `${y}年${m}月`;
}

function isTaskListFile(file) {
  if (!file || file.extension !== "md") return false;
  return isTaskListName(file.basename || "");
}

function isTaskListPath(path) {
  const name = String(path == null ? "" : path).split("/").pop() || "";
  if (!/\.md$/i.test(name)) return false;
  return isTaskListName(name.slice(0, -3));
}
function isTaskLine(line) {
  return /^\s*[-*] \[[ x]\]\s*/i.test(line);
}

function splitBlockId(line) {
  const s = String(line == null ? "" : line).replace(/\s+$/u, "");
  const m = s.match(/\s+\^[A-Za-z0-9-]+$/);
  return m ? { body: s.slice(0, m.index), blockId: m[0].trim() } : { body: s, blockId: "" };
}

function isValidTimeValue(value) {
  const s = String(value == null ? "" : value);
  if (!/^\d{1,2}:\d{1,2}(?:~\d{1,2}:\d{1,2})?$/.test(s)) return false;
  return s.split("~").every((part) => {
    const [h, min] = part.split(":").map(Number);
    return h <= 23 && min <= 59;
  });
}

// 与 Obsidian 的判定一致：首行恰好是 --- 才算属性区开始，结束于下一行行首的 ---。
// Obsidian 不校验 YAML 内容是否合法（无效属性同样整块隐藏），... 也不是结束标记。
const FM_BOUNDARY = /^---[ \t]*\r?$/;
function frontmatterEnd(lines) {
  if (!FM_BOUNDARY.test((lines[0] || "").replace(/^\uFEFF/, ""))) return -1;
  for (let i = 1; i < lines.length; i++) if (FM_BOUNDARY.test(lines[i])) return i;
  return lines.length; // 不完整的属性区只读，禁止将其当作任务正文。
}

// 遮罩与原文的 UTF-16 长度和换行一致，便于按匹配位置原位写回。
function maskFrontmatter(content) {
  const lines = content.split("\n");
  const end = frontmatterEnd(lines);
  for (let i = 0; i <= end && i < lines.length; i++) {
    const cr = lines[i].endsWith("\r") ? "\r" : "";
    lines[i] = "\u2588".repeat(lines[i].length - cr.length) + cr;
  }
  return lines;
}

function scanTaskMarkdown(content) {
  const lines = maskFrontmatter(content);
  const listIndents = [0];
  let fence = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const text = line.replace(/\r$/, "").replace(/^\s+/, ws => ws.replace(/\t/g, "    "));
    const indent = text.search(/\S/);
    if (indent === -1) continue;

    // 围栏缩进相对列表正文计算。退回上级列表时，未闭合的围栏也随之结束。
    if (fence && indent < fence.base) fence = null;
    let inside = !!fence;
    if (fence) {
      if (fence.close.test(text.slice(fence.base))) fence = null;
    } else {
      while (indent < listIndents[listIndents.length - 1]) listIndents.pop();
      let base = listIndents[listIndents.length - 1];
      const seg = text.slice(base);
      // 缩进超出容器基准 4 空格是缩进代码块或段落续行，里面的围栏和复选框都是字面文本。
      // 合法的嵌套列表项达不到这个深度（达到时 CommonMark 也不再视作列表项）。
      if (indent >= base + 4) {
        const cr = line.endsWith("\r") ? "\r" : "";
        lines[i] = "\u2588".repeat(line.length - cr.length) + cr;
        continue;
      }
      // 分隔线不是列表项（CommonMark 中分隔线优先），否则 - - - 会被当成列表。
      if (!/^ {0,3}([*_-])(?:[ \t]*\1){2,}[ \t]*$/.test(seg)) {
        const item = seg.match(/^ {0,3}(?:[-+*]|\d{1,9}[.)])(?=[ \t]|$)/);
        if (item) {
          let sp = 0;
          while (seg[item[0].length + sp] === " ") sp++;
          // 标记后超过 4 个空格时正文缩进只算 1 格，其余空格属于缩进代码。
          base += item[0].length + (sp > 4 ? 1 : sp || 1);
          listIndents.push(base);
        }
      }
      const open = text.slice(base).match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
      if (open && !(open[1][0] === "`" && open[2].includes("`"))) {
        const close = new RegExp(`^ {0,3}${open[1][0]}{${open[1].length},}[ \\t]*$`);
        fence = { base, close, line: i };
        inside = true;
      }
    }
    if (inside) {
      const cr = line.endsWith("\r") ? "\r" : "";
      lines[i] = "\u2588".repeat(line.length - cr.length) + cr;
    }
  }
  // 顶层围栏不会因退出列表而结束，须在开栏之前写入。
  const masked = lines.join("\n");
  const end = fence && fence.base === 0 ? lines.slice(0, fence.line).join("\n").length + (fence.line ? 1 : 0) : masked.length;
  return { masked, end };
}

// 拖动只改日期与时间标记，不能经过标题清洗再拼装，否则会改变第三方字段及列表符号。
function scheduledLine(raw, dateKey, time) {
  const { body, blockId } = splitBlockId(raw);
  let line = body;
  if (dateKey) {
    const dates = /(🛫|📅)\s*\d{4}-\d{1,2}-\d{1,2}/gu;
    if (!line.match(dates)) return null;
    line = line.replace(dates, (_, mark) => `${mark} ${dateKey}`);
  }
  const clock = /⏰\s*\d{1,2}:\d{1,2}(?:\s*[~～]\s*\d{1,2}:\d{1,2})?\s*/u;
  if (clock.test(line)) line = line.replace(clock, time ? `⏰ ${time} ` : "");
  else if (time) {
    const at = line.search(/\s*📅\s*\d{4}-\d{1,2}-\d{1,2}|(?:\s#[^\s#]+)+\s*$/u);
    line = at < 0 ? `${line.trimEnd()} ⏰ ${time}` : `${line.slice(0, at)} ⏰ ${time} ${line.slice(at).trimStart()}`;
  } else if (!dateKey) return null;
  return line.trimEnd() + (blockId ? ` ${blockId}` : "");
}
function validScheduleTime(time) {
  if (!time) return true;
  if (!isValidTimeValue(time)) return false;
  const [start, end] = normalizeTimeStr(time).split("~");
  return !end || start < end;
}
function buildTaskBody(f) {
  const priorityMarker = f.priority === 3 ? "\u{1F534} " : f.priority === 2 ? "\u{1F7E1} " : "";
  const dateMarker = f.startDate && f.startDate !== f.dueDate ? `\u{1F6EB} ${f.startDate} ` : "";
  const timeMarker = f.time && !f.isAllDay ? `⏰ ${f.time} ` : "";
  const dueMarker = f.dueDate ? `\u{1F4C5} ${f.dueDate}` : "";
  const preservedMarker = f.preserveFromRawLine ? extractPreservedMarkers(f.preserveFromRawLine) : "";
  // 改标题时保留无法解析的时间标记、第三方字段和块 ID。
  const invalidTime = !f.time && f.preserveFromRawLine ? extractInvalidTimeMarker(f.preserveFromRawLine) : "";
  const preservedSuffix = (preservedMarker || invalidTime) ? ` ${[preservedMarker, invalidTime].filter(Boolean).join(" ")}` : "";
  const categoryMarker = f.category ? ` #${f.category}` : "";
  const blockId = f.preserveFromRawLine ? splitBlockId(f.preserveFromRawLine).blockId : "";
  const body = `${f.content} ${priorityMarker}${dateMarker}${timeMarker}${dueMarker}${preservedSuffix}${categoryMarker}`.trimEnd();
  return blockId ? `${body} ${blockId}` : body;
}

function promoteChildLines(lines, taskIdx) {
  const indentOf = (s) => s.match(/^[ \t]*/)[0];
  const widthOf = (ws) => ws.replace(/\t/g, "    ").length;
  const isBlank = (s) => s.trim() === "";
  const base = widthOf(indentOf(lines[taskIdx]));
  let start = taskIdx + 1;
  while (start < lines.length && /^[ \t]*>/.test(lines[start])) start++;
  let end = start;
  let shift = 0;
  for (let i = start; i < lines.length; i++) {
    if (isBlank(lines[i])) continue;
    const w = widthOf(indentOf(lines[i]));
    if (w <= base) break;
    if (!shift) shift = w - base;
    end = i + 1;
  }
  let moved = 0;
  const promoted = [];
  for (let i = start; i < end; i++) {
    if (isBlank(lines[i])) continue;
    const before = lines[i];
    let ws = indentOf(lines[i]);
    const rest = lines[i].slice(ws.length);
    let removed = 0;
    while (ws && removed < shift) {
      removed += ws[0] === "\t" ? 4 : 1;
      ws = ws.slice(1);
    }
    lines[i] = ws + rest;
    promoted.push({ index: i, before, after: lines[i] });
    moved++;
  }
  return { moved, promoted };
}

function collectNoteAfter(lines, startIdx) {
  const parts = [];
  for (let i = startIdx; i < lines.length; i++) {
    const line = lines[i];
    if (!/^\s*>/.test(line)) break;
    parts.push(line.replace(/^\s*>\s?/, '').replace(/\r$/, '').trimEnd());
  }
  while (parts.length && parts[parts.length - 1] === '') parts.pop();
  return parts.length ? parts.join('\n') : '';
}

function noteTextToLines(text) {
  const parts = String(text == null ? "" : text).replace(/\r\n?/g, "\n").split("\n");
  while (parts.length && parts[parts.length - 1].trim() === "") parts.pop();
  return parts;
}
function noteBlock(lines, n) {
  let end = n + 1;
  while (end < lines.length && /^[ \t]*>/.test(lines[end])) end++;
  return lines.slice(n + 1, end);
}
// 只识别顶层任务后连续、明确缩进的子列表；混合正文不猜测归属。
function taskChildren(lines, start) {
  let end = start;
  for (let i = start; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;
    if (!/^[ \t]/.test(line)) break;
    if (!/^(?: {2,}|\t)(?:[-*+]\s+|\d+[.)]\s+|>)/.test(line) || (end === start && i !== start)) return null;
    end = i + 1;
  }
  return lines.slice(start, end);
}
function rememberTaskRows(tasks, lines) {
  const counts = new Map();
  for (const t of tasks) {
    const key = t.rawLine.trimEnd();
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  for (const t of tasks) {
    const n = t.lineNumber;
    const notes = noteBlock(lines, n);
    t.noteRaw = notes.join("\n");
    if (!/^[ \t]/.test(t.rawLine)) t.childRaw = taskChildren(lines, n + 1 + notes.length)?.join("\n");
    if (counts.get(t.rawLine.trimEnd()) > 1) {
      t.neighbors = [lines[n - 1], lines[n + 1 + notes.length]];
      t.twins = counts.get(t.rawLine.trimEnd());
    }
  }
  return tasks;
}
// 不根据标题猜测任务位置。移动过的行即使同名，也必须重新打开。
function findTaskLineIdx(lines, task, allowNewNote = false) {
  const n = task.lineNumber;
  if (!task.rawLine || !isTaskLine(lines[n] || "") || lines[n].trimEnd() !== task.rawLine.trimEnd()) return -1;
  const block = noteBlock(lines, n);
  const id = splitBlockId(task.rawLine).blockId;
  if (id && lines.filter(l => l.trimEnd().endsWith(id) && splitBlockId(l).blockId === id).length !== 1) return -1;
  const visible = scanTaskMarkdown(lines.join("\n")).masked.split("\n");
  if (!isTaskLine(visible[n] || "")) return -1;
  const raw = task.rawLine.trimEnd();
  if (visible.filter(l => l.trimEnd() === raw).length !== (task.twins || 1)) return -1;
  if (task.twins && (lines[n - 1] !== task.neighbors[0] || lines[n + 1 + block.length] !== task.neighbors[1])) return -1;
  if (!allowNewNote || task.twins) {
    if (task.noteRaw !== undefined ? task.noteRaw !== block.join("\n") : (task.note || "") !== collectNoteAfter(lines, n + 1)) return -1;
  }
  return n;
}

function writeNoteAfter(lines, taskIdx, noteText, crlf) {
  let end = taskIdx + 1;
  while (end < lines.length && /^\s*>/.test(lines[end])) end++;
  const removed = end - (taskIdx + 1);
  const indent = (removed > 0 ? lines[taskIdx + 1] : lines[taskIdx]).match(/^[ \t]*/)[0];
  if (removed > 0) lines.splice(taskIdx + 1, removed);
  const body = noteTextToLines(noteText);
  if (body.length) {
    const block = body.map((l) => {
      const text = indent + (l === "" ? ">" : "> " + l);
      return crlf ? text + "\r" : text;
    });
    lines.splice(taskIdx + 1, 0, ...block);
  }
  return removed;
}

function isTaskCompleted(line) {
  return /^\s*[-*] \[x\]\s*/i.test(line);
}

const MULTI_DAY_MOUNT_LIMIT = 366;
const oversizedNoticed = /* @__PURE__ */ new Set();

function groupTasksByDate(tasks, first, last) {
  const map = /* @__PURE__ */ new Map();
  const mountTask = (ds, task) => {
    if (first && (ds < first || ds > last)) return;
    const arr = map.get(ds) || [];
    arr.push(task);
    map.set(ds, arr);
  };
  for (const task of tasks) {
    if (!task.dueDate && !task.startDate)
      continue;
    if (task.startDate && task.dueDate && task.startDate !== task.dueDate) {
      const [sy, sm, sd] = task.startDate.split("-").map(Number);
      const [ey, em, ed] = task.dueDate.split("-").map(Number);
      const start = new Date(sy, sm - 1, sd);
      const end = new Date(ey, em - 1, ed);
      if (end >= start) {
        const spanDays = Math.round((end - start) / (1e3 * 60 * 60 * 24)) + 1;
        if (spanDays > MULTI_DAY_MOUNT_LIMIT) {
          mountTask(task.startDate, task);
          mountTask(task.dueDate, task);
          const oversizedKey = `${task.startDate}~${task.dueDate}`;
          if (!oversizedNoticed.has(oversizedKey)) {
            if (oversizedNoticed.size < 32) oversizedNoticed.add(oversizedKey);
            new import_obsidian.Notice(tr("notice.oversized", { limit: MULTI_DAY_MOUNT_LIMIT }));
          }
          console.warn(tr("error.oversizedConsole", { start: task.startDate, due: task.dueDate, limit: MULTI_DAY_MOUNT_LIMIT, path: task.filePath, line: task.lineNumber + 1, content: task.content }));
          continue;
        }
        if (first && (task.dueDate < first || task.startDate > last)) continue;
        const cur = first && task.startDate < first ? dateFromStr(first) : start;
        const stop = last && task.dueDate > last ? dateFromStr(last) : end;
        while (cur <= stop) {
          mountTask(formatDate(cur), task);
          cur.setDate(cur.getDate() + 1);
        }

        continue;
      }
    }
    mountTask(task.startDate || task.dueDate, task);
  }
  for (const [date, dateTasks] of map) {
    dateTasks.sort((a, b) => {
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }
      if (a.time && b.time) {
        return a.time.localeCompare(b.time);
      }
      if (a.time) return -1;
      if (b.time) return 1;
      return a.lineNumber - b.lineNumber;
    });
    map.set(date, dateTasks);
  }
  return map;
}
function getPeriodId(date, period) {
  const y = String(date.getFullYear());
  if (period === "month") {
    const m = String(date.getMonth() + 1).padStart(2, "0");
    return `${y}年${m}月`;
  }
  return y;
}
function isMultiDayTask(task) {
  return !!task.startDate && !!task.dueDate && task.startDate !== task.dueDate;
}

function getMultiDayDuration(task) {
  if (!isMultiDayTask(task))
    return 1;
  const [sy, sm, sd] = task.startDate.split("-").map(Number);
  const [ey, em, ed] = task.dueDate.split("-").map(Number);
  const start = new Date(sy, sm - 1, sd);
  const end = new Date(ey, em - 1, ed);
  const diffTime = end.getTime() - start.getTime();
  return Math.max(1, Math.round(diffTime / (1e3 * 60 * 60 * 24)) + 1);
}

function isOverdue(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  // 使用本地时间构造，避免 new Date("YYYY-MM-DD") 解析为 UTC 导致时区偏差
  const [y, m, d] = dateStr.split("-").map(Number);
  const checkDate = new Date(y, m - 1, d);
  return checkDate < today;
}

var TaskParser = class {
  constructor(app, plugin) {
    this.plugin = plugin || null;
    this.cache = null;
    this.lastParseTime = 0;
    this.CACHE_DURATION = 5e3;
    this.app = app;
    this.taskFileCache = /* @__PURE__ */ new Map();
    this.directReads = new Set();
    this.fileTaskCache = /* @__PURE__ */ new Map();
    this.writeQueue = Promise.resolve();

    this.parsingPromise = null;
  }
  async parseAllTasks(forceRefresh = false) {
    if (forceRefresh) { this.invalidateCache(); this.fileTaskCache.clear(); }
    if (!forceRefresh && this.cache && Date.now() - this.lastParseTime < this.CACHE_DURATION) {
      return this.cache;
    }
    if (this.parsingPromise && !forceRefresh) {
      return this.parsingPromise;
    }
    let mine;
    mine = (async () => {
      const mySeq = (this.parseSeq = (this.parseSeq || 0) + 1);
      try {
        invalidDateNoticeShown = false;
        const tasks = [];
        const vaultWide = !!(this.plugin && this.plugin.settings && this.plugin.settings.taskSource === "vault");
        const files = this.app.vault.getMarkdownFiles().filter((f) => vaultWide || isTaskListFile(f));
        const seenPaths = /* @__PURE__ */ new Set();
        for (const file of files) {
          seenPaths.add(file.path);
          try {
            const mtime = file.stat ? file.stat.mtime : 0;
            const hit = mtime ? this.fileTaskCache.get(file.path) : null;
            let fileTasks;
            if (hit && hit.mtime === mtime) {
              fileTasks = hit.tasks;
            } else {
              fileTasks = await this.parseFile(file, forceRefresh || this.directReads?.has(file.path));
              if (mySeq === this.parseSeq) this.directReads?.delete(file.path);
              if (mtime && mySeq === this.parseSeq) this.fileTaskCache.set(file.path, { mtime, tasks: fileTasks });
            }
            tasks.push(...fileTasks);
          } catch (e) {
            console.error(tr("error.parseFile", { path: file.path }), e);
          }
        }
        for (const cachedPath of this.fileTaskCache.keys()) {
          if (!seenPaths.has(cachedPath)) this.fileTaskCache.delete(cachedPath);
        }
        if (mySeq !== this.parseSeq) {
          return this.parsingPromise ?? this.cache ?? this.parseAllTasks(false);
        }

        const now = Date.now();
        this.cache = {
          tasks,

          parseTime: now
        };
        this.lastParseTime = now;
        return this.cache;
      } finally {
        if (this.parsingPromise === mine) this.parsingPromise = null;
      }
    })();
    this.parsingPromise = mine;
    // 全部文件命中缓存时，异步体可能在赋值之前完成。
    const release = () => { if (this.parsingPromise === mine) this.parsingPromise = null; };
    mine.then(release, release);
    return mine;
  }
  async parseFile(file, direct = false) {
    const tasks = [];
    // 任务列表写入后索引可能仍是旧的。全库模式下其他笔记继续用索引跳过无关文件。
    const cache = direct || isTaskListFile(file) ? null : this.app.metadataCache.getFileCache(file);
    if (cache && (!cache.listItems || cache.listItems.length === 0)) {
      return tasks;
    }
    if (cache && cache.listItems && !cache.listItems.some((item) => this.isTaskItem(item))) {
      return tasks;
    }
    const content = direct ? await this.app.vault.read(file) : await this.app.vault.cachedRead(file);
    const lines = content.split("\n");
    const masked = scanTaskMarkdown(content).masked.split("\n");
    if (cache && cache.listItems) {
      for (const item of cache.listItems) {
        if (!this.isTaskItem(item))
          continue;
        const lineNumber = item.position.start.line;
        const line = lines[lineNumber];
        if (!line || !isTaskLine(masked[lineNumber]))
          continue;
        const task = this.parseTaskLine(line, file.path, lineNumber);
        if (task) {
          task.note = collectNoteAfter(lines, lineNumber + 1);
          tasks.push(task);
        }
      }
    } else {
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (!isTaskLine(masked[i])) continue;
        const task = this.parseTaskLine(line, file.path, i);
        if (task) {
          task.note = collectNoteAfter(lines, i + 1);
          tasks.push(task);
        }
      }
    }
    return rememberTaskRows(tasks, lines);
  }
  isTaskItem(item) {
    return item.task !== void 0;
  }
  parseTaskLine(line, filePath, lineNumber) {
    const dueDate = extractDueDate(line);
    const startDate = extractStartDate(line);
    const time = extractTime(line);
    const { content, category } = cleanTaskContent(line);
    const badDue = !dueDate && line.includes("📅");
    const badStart = !startDate && line.includes("🛫");
    if (badDue || badStart) {
      if (!invalidDateNoticeShown) {
        invalidDateNoticeShown = true;
        new import_obsidian.Notice(tr("notice.badDate"));
      }
      console.warn(tr("error.badDateConsole", { path: filePath, line: lineNumber + 1, text: line }));
    }
    if (!content)
      return null;
    return {
      id: generateTaskId(filePath, lineNumber),
      content,
      category,
      rawLine: line,
      filePath,
      lineNumber,
      completed: isTaskCompleted(line),
      startDate,
      dueDate,
      time,
      priority: parsePriority(line),
      note: "",
      createdAt: Date.now()
    };
  }
  toggleTask(task) {
    const run = () => this._toggleTaskImpl(task);
    return this.enqueue(run);
  }
  async _toggleTaskImpl(task) {
    try {
      const file = this.app.vault.getAbstractFileByPath(task.filePath);
      if (!(file instanceof import_obsidian.TFile)) {
        console.error(tr("error.fileNotFound", { path: task.filePath }));
        return false;
      }
      const wrote = await this._mutateFile(file, (content) => {
      const lines = content.split("\n");
      if (findTaskLineIdx(lines, task) < 0) return false;
      const line = lines[task.lineNumber];

      let newLine;
      if (isTaskCompleted(line)) {
        newLine = line.replace(/([-*]) \[[xX]\]/, "$1 [ ]");
      } else {
        newLine = line.replace(/([-*]) \[ \]/, "$1 [x]");
      }
      if (newLine === line) return false;
      lines[task.lineNumber] = newLine;
      return lines.join("\n");
      });
      if (!wrote) return false;

      return true;
    } catch (error) {
      console.error(tr("error.toggleFail"), error);
      return false;
    }
  }
  async deleteTask(task) {
    const run = () => this._deleteTaskImpl(task);
    return this.enqueue(run);
  }
  async _deleteTaskImpl(task) {
    try {
      const file = this.app.vault.getAbstractFileByPath(task.filePath);
      if (!(file instanceof import_obsidian.TFile)) {
        console.error(tr("error.fileNotFound", { path: task.filePath }));
        return false;
      }
      let deltaOut = 0;
      let promotedOut = [];
      let undo;
      const wrote = await this._mutateFile(file, (content) => {
      const lines = content.split("\n");
      const lineCountBefore = lines.length;
      if (findTaskLineIdx(lines, task) < 0) return false;
      const lineToDelete = lines[task.lineNumber];

      const hadCRLF = /\r$/.test(lineToDelete);
      const blankLine = hadCRLF ? "\r" : "";
      promotedOut = promoteChildLines(lines, task.lineNumber).promoted;
      lines.splice(task.lineNumber, 1);
      let demoted = 0;
      while (task.lineNumber + demoted < lines.length && /^[ \t]*>/.test(lines[task.lineNumber + demoted])) {
        const raw = lines[task.lineNumber + demoted];
        const eol = /\r$/.test(raw) ? "\r" : "";
        const stripped = raw.replace(/\r$/, "").replace(/^[ \t]*>[ \t]?/, "").replace(/[ \t]+$/, "");
        if (stripped !== "") lines[task.lineNumber + demoted] = stripped + eol;
        else lines[task.lineNumber + demoted] = blankLine;
        demoted++;
      }
      if (demoted > 0 && lines[task.lineNumber].trim() !== "") {
        lines.splice(task.lineNumber, 0, blankLine);
      }
      const selfHealIdx = task.lineNumber + demoted;
      const prevLine = lines[selfHealIdx - 1];
      const nextLine = lines[selfHealIdx];
      if (prevLine !== undefined && nextLine !== undefined &&
          prevLine.trim() === "" && nextLine.trim() === "") {
        lines.splice(selfHealIdx, 1);
      }
      deltaOut = lines.length - lineCountBefore;
      const result = lines.join("\n");
      undo = { file, path: file.path, before: content, after: result };
      return result;
      });
      if (!wrote) return false;

      return { ok: true, undo, delta: deltaOut, promoted: promotedOut };
    } catch (error) {
      console.error(tr("error.deleteFail"), error);
      return false;
    }
  }
  enqueue(run) {
    const result = this.writeQueue.then(run, run);
    this.writeQueue = result.then(() => {}, () => {});
    return result;
  }
  // 只允许撤销刚才那一次写入，绝不拿旧快照覆盖后续编辑。
  undoDelete(token) {
    return this.enqueue(async () => {
      if (!token || this.app.vault.getAbstractFileByPath(token.path) !== token.file) return false;
      try {
        return await this._mutateFile(token.file, text => text === token.after ? token.before : false);
      } catch (err) {
        console.error(tr("task.undoFail"), err);
        return false;
      }
    });
  }
  moveTask(task, fields, folder) {
    return this.enqueue(async () => {
      const vault = this.app.vault;
      const source = vault.getAbstractFileByPath(task.filePath);
      if (!(source instanceof import_obsidian.TFile)) return false;
      const original = await vault.read(source);
      const rows = original.split("\n");
      const idx = findTaskLineIdx(rows, task);
      if (idx < 0) return false;
      if (!isValidDateStr(fields.startDate) || !isValidDateStr(fields.dueDate) || fields.dueDate < fields.startDate) return false;
      const sameMonth = (task.startDate || task.dueDate).slice(0, 7) === fields.startDate.slice(0, 7);
      const notes = noteBlock(rows, idx);
      const children = taskChildren(rows, idx + 1 + notes.length);
      // 子项单独改期时留在父项下；同月带子树的父项也无需重新排序。
      if (/^[ \t]/.test(rows[idx]) || (sameMonth && (!children || children.length))) {
        return fields.scheduleOnly ? this._writeSchedule(task, fields.startDate, fields.time) : this._rewriteTaskImpl(task, fields);
      }
      if (!children || children.join("\n") !== (task.childRaw || "")) return false;
      const tail = [...(fields.note === task.note ? notes : noteTextToLines(fields.note).map(l => l ? "> " + l : ">")), ...children];
      const ids = [task.rawLine, ...tail].map(l => splitBlockId(l).blockId).filter(Boolean);
      if (ids.length !== new Set(ids).size) return false;
      const targetPath = await this.getOrCreateDefaultTaskFile(dateFromStr(fields.startDate), folder);
      const dest = targetPath && vault.getAbstractFileByPath(targetPath);
      if (!(dest instanceof import_obsidian.TFile)) return false;
      const exactLine = fields.scheduleOnly ? scheduledLine(rows[idx], fields.startDate, fields.time) : null;
      if (fields.scheduleOnly && !exactLine) return false;
      const insert = text => {
        if (ids.length && text.split("\n").some(line => ids.includes(splitBlockId(line).blockId))) return false;
        return this._insertTask(text, dest, fields.content, fields.dueDate, fields.isAllDay,
          fields.time, fields.priority, fields.startDate, fields.category, task.completed, fields.note, task.rawLine, tail, exactLine);
      };
      rows.splice(idx, 1 + notes.length + children.length);
      const removed = rows.join("\n");
      if (dest === source) return this._mutateFile(source, data => data === original ? insert(removed) : false);
      // 两个文件没有联合事务：先写目标，再比较源文件；源文件变化时仅回滚未被改动的目标。
      let before, after;
      try {
        if (!await this._mutateFile(dest, text => {
          before = text;
          return after = insert(text);
        })) return false;
        // 目标被同步服务替换、移动或改写时，不再删除源任务。
        if (vault.getAbstractFileByPath(targetPath) !== dest || await vault.read(dest) !== after) {
          new import_obsidian.Notice(tr("task.movePartial"));
          return false;
        }
        if (vault.getAbstractFileByPath(task.filePath) === source &&
            await this._mutateFile(source, text => text === original ? removed : false)) return true;
      } catch (err) {
        // I/O 异常可能发生在实际提交之后，不能盲目删除目标副本。
        console.error(tr("task.movePartial"), err);
        new import_obsidian.Notice(tr("task.movePartial"));
        return false;
      }
      try {
        if (vault.getAbstractFileByPath(targetPath) === dest && await this._mutateFile(dest, text => text === after ? before : false)) return false;
      } catch (err) { console.error(tr("task.movePartial"), err); }
      new import_obsidian.Notice(tr("task.movePartial"));
      return false;
    });
  }

  async _mutateFile(file, transform) {
    const vault = this.app.vault;
    let written;
    const apply = data => {
      written = undefined;
      const lines = data.split("\n");
      if (frontmatterEnd(lines) === lines.length) {
        new import_obsidian.Notice(tr("task.yaml"));
        return data;
      }
      const next = transform(data);
      if (typeof next !== "string") return data;
      written = next;
      return next;
    };
    if (typeof vault.process === "function") await vault.process(file, apply);
    else {
      const old = await vault.read(file);
      const next = apply(old);
      if (written === undefined || old !== await vault.read(file)) return false;
      await vault.modify(file, next);
    }
    if (written === undefined) return false;
    this.directReads.add(file.path);
    this.invalidateFile(file);
    this.invalidateCache();
    this.plugin?.onTaskWrite?.(file, written);
    return true;
  }

  async updateTaskNote(task, noteText) {
    const run = () => this._updateTaskNoteImpl(task, noteText);
    return this.enqueue(run);
  }
  async _updateTaskNoteImpl(task, noteText) {
    try {
      const file = this.app.vault.getAbstractFileByPath(task.filePath);
      if (!(file instanceof import_obsidian.TFile)) {
        console.error(tr("error.fileNotFound", { path: task.filePath }));
        return false;
      }
      const wrote = await this._mutateFile(file, (content) => {
      const lines = content.split("\n");
      const idx = findTaskLineIdx(lines, task);
      if (idx === -1) {
        console.error(tr("error.rawLineNotFound", { path: task.filePath }));
        return false;
      }
      writeNoteAfter(lines, idx, noteText, content.includes("\r\n"));
      return lines.join("\n");
      });
      if (!wrote) return false;

      return true;
    } catch (error) {
      console.error(tr("error.noteSaveFail"), error);
      return false;
    }
  }
  async rewriteTask(task, fields) {
    const run = () => this._rewriteTaskImpl(task, fields);
    return this.enqueue(run);
  }
  async _rewriteTaskImpl(task, fields) {
    try {
      const file = this.app.vault.getAbstractFileByPath(task.filePath);
      if (!(file instanceof import_obsidian.TFile)) {
        console.error(tr("error.fileNotFound", { path: task.filePath }));
        return false;
      }
      const wrote = await this._mutateFile(file, (content) => {
        const lines = content.split("\n");
        const idx = findTaskLineIdx(lines, task, fields.note === task.note);
        if (idx === -1) {
          console.error(tr("error.rawLineNotFound", { path: task.filePath }));
          return false;
        }
        const rawLine = lines[idx];
        const cr = rawLine.endsWith("\r") ? "\r" : "";
        const old = cr ? rawLine.slice(0, -1) : rawLine;
        let prefix = old.match(/^\s*[-*] \[[ x]\]\s*/i)[0];
        if (!/\s$/.test(prefix)) prefix += " ";
        lines[idx] = (prefix + buildTaskBody({ ...fields, preserveFromRawLine: old })).replace(/\s+$/u, "") + cr;
        if (fields.note !== task.note) writeNoteAfter(lines, idx, fields.note, content.includes("\r\n"));
        return lines.join("\n");
      });
      if (!wrote) return false;

      return true;
    } catch (error) {
      console.error(tr("error.createFail"), error);
      return false;
    }
  }
  async updateTaskTime(task, time) {
    if (!validScheduleTime(time) || isMultiDayTask(task)) return false;
    return this.enqueue(() => this._writeSchedule(task, null, time));
  }
  async updateTaskSchedule(task, dateKey, time) {
    if (!isValidDateStr(dateKey) || isMultiDayTask(task) || !validScheduleTime(time)) return false;
    if (isTaskListPath(task.filePath) && (task.startDate || task.dueDate)?.slice(0, 7) !== dateKey.slice(0, 7)) {
      return this.moveTask(task, { ...task, time, isAllDay: !time, startDate: dateKey, dueDate: dateKey, scheduleOnly: true }, this.plugin?.settings.customTaskFolder);
    }
    return this.enqueue(() => this._writeSchedule(task, dateKey, time));
  }
  async _writeSchedule(task, dateKey, time) {
    const file = this.app.vault.getAbstractFileByPath(task.filePath);
    if (!(file instanceof import_obsidian.TFile)) return false;
    try {
      return await this._mutateFile(file, content => {
        const lines = content.split("\n");
        const idx = findTaskLineIdx(lines, task);
        if (idx < 0) return false;
        const next = scheduledLine(lines[idx], dateKey, time);
        if (!next) return false;
        lines[idx] = next + (lines[idx].endsWith("\r") ? "\r" : "");
        return lines.join("\n");
      });
    } catch (error) {
      console.error(tr("error.noteSaveFail"), error);
      return false;
    }
  }
  async createTask(filePath, content, dueDate, isAllDay, time, priority, startDate, category, completed, note, preserveFromRawLine) {
    const run = () => this._createTaskImpl(filePath, content, dueDate, isAllDay, time, priority, startDate, category, completed, note, preserveFromRawLine);
    return this.enqueue(run);
  }
  async _createTaskImpl(filePath, content, dueDate, isAllDay, time, priority, startDate, category, completed, note, preserveFromRawLine) {
    try {
      const file = this.app.vault.getAbstractFileByPath(filePath);
      if (!(file instanceof import_obsidian.TFile)) {
        console.error(tr("error.fileNotFound2", { path: filePath }));
        return false;
      }
      return await this._mutateFile(file, text => this._insertTask(text, file, content, dueDate, isAllDay, time, priority, startDate, category, completed, note, preserveFromRawLine));
    } catch (error) {
      console.error(tr("error.createFail"), error);
      return false;
    }
  }
  _insertTask(fileContent, file, content, dueDate, isAllDay, time, priority, startDate, category, completed, note, preserveFromRawLine, rawTail, exactLine) {

    const normDate = (s) => /^\d{4}-\d{1,2}-\d{1,2}$/.test(s) ? normalizeDateStr(s) : s;
    dueDate = normDate(dueDate);
    startDate = startDate ? normDate(startDate) : startDate;
    const taskLine = exactLine || `- [${completed ? "x" : " "}] ${buildTaskBody({ content, priority, startDate, dueDate, time, isAllDay, category, preserveFromRawLine })}`.trimEnd();
    const { masked, end } = scanTaskMarkdown(fileContent);
    const noteBody = rawTail ? rawTail.map(l => l.replace(/\r$/, "")) : noteTextToLines(note).map(l => l ? "> " + l : ">");

    const isMultiDay = startDate && startDate !== dueDate;
    const sortDate = isMultiDay ? startDate : dueDate;

    if (sortDate) {
      const [y, m] = sortDate.split("-");
      const fileLang = (parseTaskListName(file.name.replace(/\.md$/i, "")) || {}).lang || I18N_LANG;
      const mNum = parseInt(m, 10);
      const enMonth = MONTH_NAMES_EN[mNum - 1];
      const monthSection = `## ${monthSectionTitle(y, m, fileLang)}`;
      // 月份标题须匹配整行，避免将用户的日期标题误当成月份。
      const sectionMatch = masked.match(new RegExp(`^## (?:${y}年0*${mNum}月|${enMonth} ${y})[ \\t]*\\r?$`, "m"));
      const sectionIdx = sectionMatch ? sectionMatch.index : -1;
      if (sectionIdx === -1) {
        const monthRegex = /^## (?:(\d{4})年(\d{1,2})月|(January|February|March|April|May|June|July|August|September|October|November|December) (\d{4}))[ \t]*\r?$/gm;
        const months = [];
        let match;
        while ((match = monthRegex.exec(masked)) !== null) {
          months.push({
            year: parseInt(match[1] || match[4], 10),
            month: match[2] ? parseInt(match[2], 10) : MONTH_NAME_NUM[match[3]],
            pos: match.index
          });
        }
        const newYear = parseInt(y, 10);
        const newMonth = parseInt(m, 10);
        let insertPos = end;
        for (const mo of months) {
          if (mo.year > newYear || (mo.year === newYear && mo.month > newMonth)) {
            insertPos = mo.pos;
            break;
          }
        }
        const eol = fileContent.includes("\r\n") ? "\r\n" : "\n";
        const before = fileContent.slice(0, insertPos);
        const sepBefore = /(?:^|\n)---[ \t]*$/.test(before.replace(/(?:[ \t]*\r?\n)+$/, ""));
        const leadBlank = /(?:^|\n)[ \t]*\r?\n$/.test(before) ? "" : eol;
        const tailSep = insertPos < fileContent.length ? `---${eol}${eol}` : "";
        const noteStr = noteBody.length ? noteBody.join(eol) + eol : "";
        const newSection = sepBefore || !before.trim()
          ? `${leadBlank}${monthSection}${eol}${eol}${taskLine}${eol}${noteStr}${eol}${tailSep}`
          : `${leadBlank}---${eol}${eol}${monthSection}${eol}${eol}${taskLine}${eol}${noteStr}${eol}${tailSep}`;
        fileContent = fileContent.slice(0, insertPos) + newSection + fileContent.slice(insertPos);

      } else {
        const sectionBodyStart = sectionIdx + sectionMatch[0].length;
        const afterSection = masked.slice(sectionBodyStart);
        const boundaryMatch = afterSection.match(/^(?:#{1,6}[ \t]+.*|(?:-{3,}|\*{3,}|_{3,})[ \t]*)\r?$/m);
        const sectionEnd = boundaryMatch ? sectionBodyStart + boundaryMatch.index : end;
        const sectionContent = fileContent.slice(sectionIdx, sectionEnd);
        const newTime = time && !isAllDay ? time.split("~")[0] : null;
        const lines = sectionContent.split("\n");
        const maskedLines = masked.slice(sectionIdx, sectionEnd).split("\n");
        let insertIdx = lines.length;
        for (let i = 1; i < lines.length; i++) {
          if (/^[ \t]/.test(lines[i]) || !isTaskLine(maskedLines[i])) continue;
          const line = lines[i].trim();
          const existingSortDate = extractStartDate(line) || extractDueDate(line) || null;
          if (!existingSortDate) continue;
          if (existingSortDate > sortDate) {
            insertIdx = i;
            break;
          }
          if (existingSortDate === sortDate) {
            const taskTimeRaw = extractTime(line);
            const taskTime = taskTimeRaw ? taskTimeRaw.split("~")[0] : null;
            if (newTime && taskTime && newTime < taskTime) {
              insertIdx = i;
              break;
            }
            if (newTime && !taskTime) {
              insertIdx = i;
              break;
            }
          }
        }
        const useCRLF = fileContent.includes("\r\n");
        const taskLineWithEol = useCRLF ? taskLine + "\r" : taskLine;
        const parts = [taskLineWithEol];
        let emptySection = false;
        if (insertIdx >= lines.length) {
          while (insertIdx > 0 && lines[insertIdx - 1].trim() === "") insertIdx--;
          emptySection = insertIdx === 1;
        }
        // 插入时保持任务与紧随其后的引用备注相邻。
        const isNoteLine = (s) => /^[ \t]*>/.test(s);
        if (insertIdx > 0 && insertIdx < lines.length && isNoteLine(lines[insertIdx])) {
          while (insertIdx < lines.length && isNoteLine(lines[insertIdx])) insertIdx++;
        }
        for (const line of noteBody) parts.push(useCRLF ? line + "\r" : line);
        if (emptySection) {
          const blank = useCRLF ? "\r" : "";
          if (useCRLF && !lines[0].endsWith("\r")) lines[0] += "\r";
          const tail = sectionEnd < fileContent.length ? [blank, ""] : [""];
          lines.splice(1, lines.length - 1, blank, ...parts, ...tail);
          insertIdx = 2;
        } else {
          if (useCRLF && insertIdx === lines.length) {
            lines[insertIdx - 1] += "\r";
            parts.push("");
          }
          lines.splice(insertIdx, 0, ...parts);
        }
        fileContent = fileContent.slice(0, sectionIdx) + lines.join("\n") + fileContent.slice(sectionEnd);

      }
    } else {
      const eol = fileContent.includes("\r\n") ? "\r\n" : "\n";
      const before = fileContent.slice(0, end);
      const needEol = before.length > 0 && !/\r?\n$/.test(before);

      fileContent = before + (needEol ? eol : "") + [taskLine, ...noteBody].join(eol) + eol + fileContent.slice(end);
    }

    return fileContent;
  }

  async createTaskForDate(date, content, isAllDay = true, time, priority, endDate, customFolderPath, category, completed, note, preserveFromRawLine) {
    const run = () => this._createTaskForDateImpl(date, content, isAllDay, time, priority, endDate, customFolderPath, category, completed, note, preserveFromRawLine);
    return this.enqueue(run);
  }
  async _createTaskForDateImpl(date, content, isAllDay, time, priority, endDate, customFolderPath, category, completed, note, preserveFromRawLine) {
    const dateStr = this.formatDate(date);
    const endDateStr = endDate ? this.formatDate(endDate) : dateStr;
    const defaultFile = await this.getOrCreateDefaultTaskFile(date, customFolderPath);
    if (defaultFile) {
      return this._createTaskImpl(defaultFile, content, endDateStr, isAllDay, time, priority, dateStr, category, completed, note, preserveFromRawLine);
    }
    return false;
  }
  async getOrCreateDefaultTaskFile(date, customFolderPath) {
    const now = date || new Date();
    const period = this.plugin ? this.plugin.settings.taskFilePeriod : "year";
    const periodId = getPeriodId(now, period);
    const targetFileName = taskListFileName(periodId, period, I18N_LANG);

    const existingPath = this.findTaskFile(periodId, customFolderPath);
    if (existingPath) {
      return existingPath;
    }

    const candidates = customFolderPath ? [customFolderPath, defaultTaskFolder(I18N_LANG)] : [defaultTaskFolder(I18N_LANG)];
    for (const folderPath of candidates) {
      const filePath = `${folderPath}/${targetFileName}`;
      try {
        await this.ensureFolderExists(folderPath);
        const fileEol = await this.detectVaultEol(folderPath);
        const initialContent = `# ${targetFileName.slice(0, -3)}

> ${tr("file.autoCreated")}

`.replace(/\n/g, fileEol);
        await this.app.vault.create(filePath, initialContent);
        this.taskFileCache.set(`${period}|${periodId}`, filePath);
        return filePath;
      } catch (error) {
        console.error(tr("error.folderCreate", { folder: folderPath }), error);
        const existing = this.app.vault.getAbstractFileByPath(filePath);
        if (existing instanceof import_obsidian.TFile) {
          this.taskFileCache.set(`${period}|${periodId}`, existing.path);
          return existing.path;
        }
        if (folderPath === candidates[candidates.length - 1]) {
          return null;
        }
      }
    }
    return null;
  }
  async detectVaultEol(folderPath) {
    const MAX_SAMPLES = 24;
    const tally = async (files) => {
      let crlf = 0;
      let lf = 0;
      for (const f of files) {
        if (crlf + lf >= MAX_SAMPLES) break;
        try {
          const text = await this.app.vault.cachedRead(f);
          if (text.includes("\r\n")) crlf++;
          else if (text.includes("\n")) lf++;
        } catch {
        }
      }
      return [crlf, lf];
    };
    let all = [];
    try {
      all = this.app.vault.getMarkdownFiles() || [];
    } catch {
      return "\n";
    }
    let [crlf, lf] = await tally(all.filter((f) => isTaskListName(f.name.replace(/\.md$/i, ""))));
    if (crlf + lf === 0 && folderPath) {
      const norm = String(folderPath).replace(/\/+$/, "");
      [crlf, lf] = await tally(all.filter((f) => f.parent && f.parent.path === norm));
    }
    return crlf > lf ? "\r\n" : "\n";
  }
  async ensureFolderExists(folderPath) {
    const parts = folderPath.split("/");
    let currentPath = "";
    for (const part of parts) {
      currentPath = currentPath ? `${currentPath}/${part}` : part;
      const folder = this.app.vault.getAbstractFileByPath(currentPath);
      if (!folder) {
        await this.app.vault.createFolder(currentPath);
      }
    }
  }
  invalidateFile(file) {
    if (!file?.path) return;
    this.fileTaskCache.delete(file.path);
    // 正在读取的旧内容不能在事件发生后重新填入同 mtime 缓存。
    if (this.parsingPromise) this.invalidateCache();
  }
  invalidateCache() {
    this.parseSeq = (this.parseSeq || 0) + 1;
    this.parsingPromise = null;
    this.cache = null;
    this.lastParseTime = 0;
    this.taskFileCache.clear();
  }
  findTaskFile(periodId, customFolderPath) {
    const period = this.plugin ? this.plugin.settings.taskFilePeriod : "year";
    const cacheKey = `${period}|${periodId}`;
    const normalizedCustom = customFolderPath ? customFolderPath.replace(/\/+$/, "") : "";
    const want = period === "month"
      ? { year: parseInt(periodId.slice(0, 4), 10), month: parseInt(periodId.slice(5, 7), 10) }
      : { year: parseInt(periodId, 10), month: 0 };
    const samePeriodFile = (file) => {
      const p = parseTaskListName(file.name.replace(/\.md$/i, ""));
      return p !== null && p.year === want.year && p.month === want.month;
    };

    if (this.taskFileCache.has(cacheKey)) {
      const cachedPath = this.taskFileCache.get(cacheKey);
      const file = this.app.vault.getAbstractFileByPath(cachedPath);
      if (file instanceof import_obsidian.TFile) {
        if (!normalizedCustom || this.isPathInFolder(cachedPath, normalizedCustom)) {
          return cachedPath;
        }
      }
      this.taskFileCache.delete(cacheKey);
    }

    const files = this.app.vault.getMarkdownFiles();
    if (normalizedCustom) {
      for (const file of files) {
        if (samePeriodFile(file) && this.isPathInFolder(file.path, normalizedCustom)) {
          this.taskFileCache.set(cacheKey, file.path);
          return file.path;
        }
      }
    }
    let fallback = null;
    let fallbackRank = Infinity;
    for (const file of files) {
      if (!samePeriodFile(file)) continue;
      const rank = (/^(?:任务|任務|Tasks)\//.test(file.path) ? 0 : 1000) + file.path.split("/").length;
      if (rank < fallbackRank) {
        fallbackRank = rank;
        fallback = file;
      }
    }
    if (fallback) {
      if (normalizedCustom && !this.isPathInFolder(fallback.path, normalizedCustom)) {
        console.warn("[monthly-tasks] 任务文件回退命中位于所配置文件夹之外:", fallback.path);
        if (!this._elsewhereNoticed) this._elsewhereNoticed = new Set();
        if (!this._elsewhereNoticed.has(fallback.path)) {
          this._elsewhereNoticed.add(fallback.path);
          new import_obsidian.Notice(tr("notice.taskFileElsewhere", { path: fallback.path }), 8e3);
        }
      }
      this.taskFileCache.set(cacheKey, fallback.path);
      return fallback.path;
    }

    return null;
  }
  isPathInFolder(filePath, folderPath) {
    if (!folderPath) return true;
    const fp = filePath.replace(/^\/+/, "");
    const fpParts = fp.split("/");
    const folderParts = folderPath.replace(/^\/+/, "").replace(/\/+$/, "").split("/").filter(Boolean);
    if (folderParts.length === 0) return true;
    if (fpParts.length <= folderParts.length) return false;
    for (let i = 0; i < folderParts.length; i++) {
      if (fpParts[i] !== folderParts[i]) return false;
    }
    return true;
  }
  formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
};

function weekdayNames() {
  return [
    tr("view.weekday.sun"),
    tr("view.weekday.mon"),
    tr("view.weekday.tue"),
    tr("view.weekday.wed"),
    tr("view.weekday.thu"),
    tr("view.weekday.fri"),
    tr("view.weekday.sat")
  ];
}

function monthNames() {
  return [
    tr("view.month.1"),
    tr("view.month.2"),
    tr("view.month.3"),
    tr("view.month.4"),
    tr("view.month.5"),
    tr("view.month.6"),
    tr("view.month.7"),
    tr("view.month.8"),
    tr("view.month.9"),
    tr("view.month.10"),
    tr("view.month.11"),
    tr("view.month.12")
  ];
}

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}

function isToday(date) {
  const today = new Date();
  return date.getFullYear() === today.getFullYear() && date.getMonth() === today.getMonth() && date.getDate() === today.getDate();
}

function isWeekend(date) {
  const day = date.getDay();
  return day === 0 || day === 6;
}

function dateFromStr(str) {
  const [y, m, d] = str.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function generateMonthCalendar(year, month, firstDayOfWeek = 1) {
  const days = [];
  const daysInMonth = getDaysInMonth(year, month);
  const firstDayWeekday = getFirstDayOfMonth(year, month);

  let daysFromPrevMonth = firstDayWeekday - firstDayOfWeek;
  if (daysFromPrevMonth < 0) {
    daysFromPrevMonth += 7;
  }

  const prevMonth = month === 0 ? 11 : month - 1;
  const prevYear = month === 0 ? year - 1 : year;
  const daysInPrevMonth = getDaysInMonth(prevYear, prevMonth);

  for (let i = daysFromPrevMonth - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    const date = new Date(prevYear, prevMonth, day);
    days.push({
      date, day, month: prevMonth, year: prevYear,
      isCurrentMonth: false,
      isToday: isToday(date),
      isWeekend: isWeekend(date),
      dayOfWeek: date.getDay()
    });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    days.push({
      date, day, month, year,
      isCurrentMonth: true,
      isToday: isToday(date),
      isWeekend: isWeekend(date),
      dayOfWeek: date.getDay()
    });
  }

  const remainingDays = (7 - days.length % 7) % 7;
  const nextMonth = month === 11 ? 0 : month + 1;
  const nextYear = month === 11 ? year + 1 : year;
  for (let day = 1; day <= remainingDays; day++) {
    const date = new Date(nextYear, nextMonth, day);
    days.push({
      date, day, month: nextMonth, year: nextYear,
      isCurrentMonth: false,
      isToday: isToday(date),
      isWeekend: isWeekend(date),
      dayOfWeek: date.getDay()
    });
  }

  return { year, month, days, weekCount: days.length / 7 };
}

function getPrevMonth(year, month) {
  if (month === 0) {
    return { year: year - 1, month: 11 };
  }
  return { year, month: month - 1 };
}

function getNextMonth(year, month) {
  if (month === 11) {
    return { year: year + 1, month: 0 };
  }
  return { year, month: month + 1 };
}

function getCurrentYearMonth() {
  const now = new Date();
  return {
    year: now.getFullYear(),
    month: now.getMonth()
  };
}
function getMonthTitle(year, month) {
  return tr("view.month.title", { year: year, monthName: monthNames()[month] });
}
function weekStartFrom(date, firstDayOfWeek) {
  const fdow = [0, 1, 6].includes(firstDayOfWeek) ? firstDayOfWeek : 0;
  const diff = (date.getDay() - fdow + 7) % 7;
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate() - diff);
  return formatDate(d);
}
function weekEndFrom(startKey) {
  const d = dateFromStr(startKey);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 6);
}
function getWeekTitle(startKey) {
  const s = dateFromStr(startKey);
  const e = weekEndFrom(startKey);
  const p = (x) => String(x.getMonth() + 1) + "/" + String(x.getDate());
  return tr("view.week.title", { a: p(s), b: p(e) });
}
function getDayRangeTitle(startKey, count) {
  const s = dateFromStr(startKey);
  const e = new Date(s.getFullYear(), s.getMonth(), s.getDate() + count - 1);
  const p = (x) => String(x.getMonth() + 1) + "/" + String(x.getDate());
  return tr("view.week.title", { a: p(s), b: p(e) });
}

function lunarMonthNames() {
  return [
    tr("lunar.month.1"),
    tr("lunar.month.2"),
    tr("lunar.month.3"),
    tr("lunar.month.4"),
    tr("lunar.month.5"),
    tr("lunar.month.6"),
    tr("lunar.month.7"),
    tr("lunar.month.8"),
    tr("lunar.month.9"),
    tr("lunar.month.10"),
    tr("lunar.month.11"),
    tr("lunar.month.12")
  ];
}
function lunarDayNames() {
  return [
    tr("lunar.day.1"),
    tr("lunar.day.2"),
    tr("lunar.day.3"),
    tr("lunar.day.4"),
    tr("lunar.day.5"),
    tr("lunar.day.6"),
    tr("lunar.day.7"),
    tr("lunar.day.8"),
    tr("lunar.day.9"),
    tr("lunar.day.10"),
    tr("lunar.day.11"),
    tr("lunar.day.12"),
    tr("lunar.day.13"),
    tr("lunar.day.14"),
    tr("lunar.day.15"),
    tr("lunar.day.16"),
    tr("lunar.day.17"),
    tr("lunar.day.18"),
    tr("lunar.day.19"),
    tr("lunar.day.20"),
    tr("lunar.day.21"),
    tr("lunar.day.22"),
    tr("lunar.day.23"),
    tr("lunar.day.24"),
    tr("lunar.day.25"),
    tr("lunar.day.26"),
    tr("lunar.day.27"),
    tr("lunar.day.28"),
    tr("lunar.day.29"),
    tr("lunar.day.30")
  ];
}
function tianGan() {
  return [
    tr("lunar.stem.1"),
    tr("lunar.stem.2"),
    tr("lunar.stem.3"),
    tr("lunar.stem.4"),
    tr("lunar.stem.5"),
    tr("lunar.stem.6"),
    tr("lunar.stem.7"),
    tr("lunar.stem.8"),
    tr("lunar.stem.9"),
    tr("lunar.stem.10")
  ];
}
function diZhi() {
  return [
    tr("lunar.branch.1"),
    tr("lunar.branch.2"),
    tr("lunar.branch.3"),
    tr("lunar.branch.4"),
    tr("lunar.branch.5"),
    tr("lunar.branch.6"),
    tr("lunar.branch.7"),
    tr("lunar.branch.8"),
    tr("lunar.branch.9"),
    tr("lunar.branch.10"),
    tr("lunar.branch.11"),
    tr("lunar.branch.12")
  ];
}
function zodiacAnimals() {
  return [
    tr("lunar.zodiac.1"),
    tr("lunar.zodiac.2"),
    tr("lunar.zodiac.3"),
    tr("lunar.zodiac.4"),
    tr("lunar.zodiac.5"),
    tr("lunar.zodiac.6"),
    tr("lunar.zodiac.7"),
    tr("lunar.zodiac.8"),
    tr("lunar.zodiac.9"),
    tr("lunar.zodiac.10"),
    tr("lunar.zodiac.11"),
    tr("lunar.zodiac.12")
  ];
}
var TRADITIONAL_HOLIDAYS = {
  "1-1": "春节",
  "1-15": "元宵",
  "2-2": "龙抬头",
  "5-5": "端午",
  "7-7": "七夕",
  "7-15": "中元",
  "8-15": "中秋",
  "9-9": "重阳",
  "10-1": "寒衣",
  "10-15": "下元",
  "12-8": "腊八",
  "12-23": "小年"
};
var LUNAR_INFO = [
  48424,29984,59984,45733,25776,43440,109156,22176,46480,47778,29984,55894,45648,42160,107701,10960,
  22192,23378,55952,125223,59680,53840,53973,42336,11104,109908,27968,60048,62626,59680,27238,21168,
  42352,103781,46496,27968,95763,29840,110903,43312,21168,86454,43728,22176,121428,47680,46224,54450,
  43344,43735,21344,43728,109733,23328,55888,125475,54432,22872,43376,21856,22358,44368,27936,30036,
  59984,25760,25843,43440,44455,22176,46736,47909,46368,45648,45748,42160,43704,10960,22224,88726,
  55952,55584,59732,53840,58586,42336,11104,12118,27984,60048,62757,59680,53856,21219,42352,44392,
  13728,27984,46741,29840,26928,43444,21168,42416,43746,22176,56663,47680,46224,54581,43344,21200,
  21972,43856,47785,23840,55888,125094,54432,51536,43492,21856,43856,44450,27936,30294,29264,25776,
  25973,51888,21920,22243,46736,62763,46368,45648,118966,42160,19120,11189,23248,46752,55970,55584,
  59991,53840,42320,107733,19296,23376,93475,60560,63784,59680,53856,86374,42352,19808,79444,30032,
  29840,29875,26928,43703,21168,42416,43941,22176,46672,47780,46240,55640,43344,21200,22230,43856,
  23200,23892,55888,54432,58579,51552,52455,21856,43856,109861,27936,59984,29348,26800,27000,19120,
  21936,87398,46752,29984,47444,46160,43184,42226,19120
];
function getLunarYearDays(year) {
  let sum = 348;
  const info = LUNAR_INFO[year - 1900];
  for (let i = 32768; i > 8; i >>= 1) {
    sum += info & i ? 1 : 0;
  }
  return sum + getLeapDays(year);
}
function getLeapDays(year) {
  if (getLeapMonth(year)) {
    return LUNAR_INFO[year - 1900] & 65536 ? 30 : 29;
  }
  return 0;
}
function getLeapMonth(year) {
  return LUNAR_INFO[year - 1900] & 15;
}
function getLunarMonthDays(year, month) {
  return LUNAR_INFO[year - 1900] & (1 << (month + 3)) ? 30 : 29;
}
function solarToLunar(date) {
  let year = date.getFullYear();
  if (year < 1900 || year > 2100) {
    throw new Error(tr("lunar.rangeError"));
  }
  // 按本地日历日取 UTC 差，避免跨夏令时偏移一天。
  const dateUtcMs = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const baseUtcMs = Date.UTC(1900, 0, 31);
  let offset = Math.floor((dateUtcMs - baseUtcMs) / 864e5);
  if (offset < 0) {
    throw new Error(tr("lunar.rangeError"));
  }
  let lunarYear = 1900;
  let daysInYear = getLunarYearDays(lunarYear);
  while (offset >= daysInYear) {
    offset -= daysInYear;
    lunarYear++;
    daysInYear = getLunarYearDays(lunarYear);
  }
  if (lunarYear > 2100) {
    throw new Error(tr("lunar.rangeError"));
  }
  const leapMonth = getLeapMonth(lunarYear);
  let isLeap = false;
  let lunarMonth = 1;
  for (let i = 1; i <= 12; i++) {
    let daysInMonth = getLunarMonthDays(lunarYear, i);
    if (offset < daysInMonth) {
      lunarMonth = i;
      isLeap = false;
      break;
    }
    offset -= daysInMonth;
    if (leapMonth === i) {
      let leapDays = getLeapDays(lunarYear);
      if (offset < leapDays) {
        lunarMonth = i;
        isLeap = true;
        break;
      }
      offset -= leapDays;
    }
  }
  const lunarDay = offset + 1;
  const ganIndex = (lunarYear - 4) % 10;
  const zhiIndex = (lunarYear - 4) % 12;
  const ganZhiYear = tianGan()[ganIndex] + diZhi()[zhiIndex];
  const zodiac = zodiacAnimals()[zhiIndex];
  return {
    year: lunarYear,
    month: lunarMonth,
    day: lunarDay,
    isLeap,
    ganZhiYear,
    zodiac
  };
}
function getLunarDayText(lunarDate) {
  if (lunarDate.day < 1 || lunarDate.day > 30) return "";
  if (lunarDate.day === 1) {
    const monthName = lunarMonthNames()[lunarDate.month - 1];
    return lunarDate.isLeap ? tr("lunar.leap", { monthName: monthName }) : tr("lunar.monthSuffix", { monthName: monthName });
  }
  return lunarDayNames()[lunarDate.day - 1];
}
var HOLIDAY_NAME_EN = {
  "元旦": "New Year's Day",
  "春节": "Spring Festival",
  "除夕": "New Year's Eve",
  "元宵": "Lantern Festival",
  "元宵节": "Lantern Festival",
  "龙抬头": "Dragon Raises Head",
  "清明": "Qingming Festival",
  "清明节": "Qingming Festival",
  "劳动节": "Labor Day",
  "五一劳动节": "Labor Day",
  "端午": "Dragon Boat Festival",
  "端午节": "Dragon Boat Festival",
  "七夕": "Qixi Festival",
  "中元": "Ghost Festival",
  "秋报": "Ghost Festival",
  "中秋": "Mid-Autumn Festival",
  "中秋节": "Mid-Autumn Festival",
  "重阳": "Double Ninth Festival",
  "重阳节": "Double Ninth Festival",
  "寒衣": "Winter Clothing Festival",
  "下元": "Lower Yuan Festival",
  "冬至": "Winter Solstice",
  "小年": "Little New Year",
  "南方小年": "Little New Year",
  "腊八": "Laba Festival",
  "国庆": "National Day",
  "国庆节": "National Day",
  "十一国庆节": "National Day",
  "女神节": "Goddess Festival",
  "妇女节": "Women's Day",
  "儿童节": "Children's Day",
  "教师节": "Teachers' Day",
  "建军节": "Army Day",
  "惜光节": "Light-sparing Festival",
  "爱琳节": "Ailin Festival",
  "回鹋节": "Hui Festival",
  "晓八节": "Xiao and Ba Festival",
  "环境日": "Environment Day",
  "周末": "Weekend",
  "假日": "Holiday",
  "节假日": "Public Holiday",
  "班": "Work",
  "休": "Rest",
  "调休": "Make-up Day"
};

var HOLIDAY_NAME_TW = {
  "国庆": "國慶",
  "国庆节": "國慶節",
  "十一国庆节": "十一國慶節",
  "劳动节": "勞動節",
  "五一劳动节": "五一勞動節",
  "腊八": "臘八",
  "龙抬头": "龍抬頭",
  "儿童节": "兒童節",
  "教师节": "教師節",
  "建军节": "建軍節",
  "女神节": "女神節",
  "妇女节": "婦女節",
  "回鹋节": "回鶓節",
  "晓八节": "曉八節",
  "元宵节": "元宵節",
  "端午节": "端午節",
  "中秋节": "中秋節",
  "重阳节": "重陽節",
  "清明节": "清明節",
  "节假日": "節假日",
  "周末": "週末",
  "调休": "調休",
  "春节": "春節",
  "秋报": "秋報",
  "重阳": "重陽",
  "爱琳节": "愛琳節",
  "惜光节": "惜光節",
  "环境日": "環境日"
};

// 节假日名只在显示时翻译，缓存沿用简体中文原值。
function translateHolidayName(name) {
  if (typeof name !== "string" || !name) return name;
  if (I18N_LANG === "zh-CN") return name;
  const table = I18N_LANG === "en" ? HOLIDAY_NAME_EN : HOLIDAY_NAME_TW;
  const direct = table[name];
  if (direct) return direct;
  const parts = name.split(/[/／,，、]/);
  if (parts.length < 2) return name;
  const out = [];
  for (const part of parts) {
    const key = part.trim();
    if (!key) return name;
    const hit = table[key];
    if (!hit) return name;
    out.push(hit);
  }
  return out.join("/");
}

function getTraditionalHoliday(lunarDate) {
  if (lunarDate.isLeap) return void 0;
  if (lunarDate.month === 12) {
    const daysInMonth = getLunarMonthDays(lunarDate.year, 12);
    if (lunarDate.day === daysInMonth) {
      return "除夕";
    }
  }
  const key = `${lunarDate.month}-${lunarDate.day}`;
  return TRADITIONAL_HOLIDAYS[key];
}
function getLunarInfo(date) {
  try {
    const lunarDate = solarToLunar(date);
    const holiday = getTraditionalHoliday(lunarDate);
    if (holiday) {
      return {
        text: translateHolidayName(holiday),
        isFestival: true,
        festivalName: holiday
      };
    }
    return {
      text: getLunarDayText(lunarDate),
      isFestival: false
    };
  } catch {
    return {
      text: "",
      isFestival: false
    };
  }
}
function isSpecialLunarDay(date) {
  try {
    const lunarDate = solarToLunar(date);
    return lunarDate.day === 1 || lunarDate.day === 15;
  } catch {
    return false;
  }
}

/* === BUILTIN_HOLIDAYS:BEGIN === */
/* 由 scripts/sync-holidays.mjs 从 holidays.json 生成，请勿手改本块。
   改数据请改 holidays.json 再跑同步脚本；CI 会拦住两者漂移。 */
var BUILTIN_HOLIDAYS = {
  "2022": [
    { "date": "2022-01-01", "name": "元旦", "type": "legal", "isOff": true },
    { "date": "2022-01-02", "name": "元旦", "type": "legal", "isOff": true },
    { "date": "2022-01-03", "name": "元旦", "type": "legal", "isOff": true },
    { "date": "2022-01-31", "name": "除夕", "type": "legal", "isOff": true },
    { "date": "2022-02-01", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2022-02-02", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2022-02-03", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2022-02-04", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2022-02-05", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2022-02-06", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2022-01-29", "name": "班", "type": "workday", "isOff": false },
    { "date": "2022-01-30", "name": "班", "type": "workday", "isOff": false },
    { "date": "2022-04-03", "name": "清明节", "type": "legal", "isOff": true },
    { "date": "2022-04-04", "name": "清明节", "type": "legal", "isOff": true },
    { "date": "2022-04-05", "name": "清明节", "type": "legal", "isOff": true },
    { "date": "2022-04-02", "name": "班", "type": "workday", "isOff": false },
    { "date": "2022-04-30", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2022-05-01", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2022-05-02", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2022-05-03", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2022-05-04", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2022-04-24", "name": "班", "type": "workday", "isOff": false },
    { "date": "2022-05-07", "name": "班", "type": "workday", "isOff": false },
    { "date": "2022-06-03", "name": "端午节", "type": "legal", "isOff": true },
    { "date": "2022-06-04", "name": "端午节", "type": "legal", "isOff": true },
    { "date": "2022-06-05", "name": "端午节", "type": "legal", "isOff": true },
    { "date": "2022-09-10", "name": "中秋节", "type": "legal", "isOff": true },
    { "date": "2022-09-11", "name": "中秋节", "type": "legal", "isOff": true },
    { "date": "2022-09-12", "name": "中秋节", "type": "legal", "isOff": true },
    { "date": "2022-10-01", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2022-10-02", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2022-10-03", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2022-10-04", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2022-10-05", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2022-10-06", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2022-10-07", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2022-10-08", "name": "班", "type": "workday", "isOff": false },
    { "date": "2022-10-09", "name": "班", "type": "workday", "isOff": false }
  ],
  "2023": [
    { "date": "2023-01-01", "name": "元旦", "type": "legal", "isOff": true },
    { "date": "2023-01-02", "name": "元旦", "type": "legal", "isOff": true },
    { "date": "2023-01-21", "name": "除夕", "type": "legal", "isOff": true },
    { "date": "2023-01-22", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2023-01-23", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2023-01-24", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2023-01-25", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2023-01-26", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2023-01-27", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2023-01-28", "name": "班", "type": "workday", "isOff": false },
    { "date": "2023-01-29", "name": "班", "type": "workday", "isOff": false },
    { "date": "2023-04-05", "name": "清明节", "type": "legal", "isOff": true },
    { "date": "2023-04-29", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2023-04-30", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2023-05-01", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2023-05-02", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2023-05-03", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2023-04-23", "name": "班", "type": "workday", "isOff": false },
    { "date": "2023-05-06", "name": "班", "type": "workday", "isOff": false },
    { "date": "2023-06-22", "name": "端午节", "type": "legal", "isOff": true },
    { "date": "2023-06-23", "name": "端午节", "type": "legal", "isOff": true },
    { "date": "2023-06-24", "name": "端午节", "type": "legal", "isOff": true },
    { "date": "2023-06-25", "name": "班", "type": "workday", "isOff": false },
    { "date": "2023-09-29", "name": "中秋节", "type": "legal", "isOff": true },
    { "date": "2023-09-30", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2023-10-01", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2023-10-02", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2023-10-03", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2023-10-04", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2023-10-05", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2023-10-06", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2023-10-07", "name": "班", "type": "workday", "isOff": false },
    { "date": "2023-10-08", "name": "班", "type": "workday", "isOff": false }
  ],
  "2024": [
    { "date": "2024-01-01", "name": "元旦", "type": "legal", "isOff": true },
    { "date": "2024-02-09", "name": "除夕", "type": "legal", "isOff": true },
    { "date": "2024-02-10", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2024-02-11", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2024-02-12", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2024-02-13", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2024-02-14", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2024-02-15", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2024-02-16", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2024-02-17", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2024-02-04", "name": "班", "type": "workday", "isOff": false },
    { "date": "2024-02-18", "name": "班", "type": "workday", "isOff": false },
    { "date": "2024-04-04", "name": "清明节", "type": "legal", "isOff": true },
    { "date": "2024-04-05", "name": "清明节", "type": "legal", "isOff": true },
    { "date": "2024-04-06", "name": "清明节", "type": "legal", "isOff": true },
    { "date": "2024-05-01", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2024-05-02", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2024-05-03", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2024-05-04", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2024-05-05", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2024-04-28", "name": "班", "type": "workday", "isOff": false },
    { "date": "2024-05-11", "name": "班", "type": "workday", "isOff": false },
    { "date": "2024-06-10", "name": "端午节", "type": "legal", "isOff": true },
    { "date": "2024-09-15", "name": "中秋节", "type": "legal", "isOff": true },
    { "date": "2024-09-16", "name": "中秋节", "type": "legal", "isOff": true },
    { "date": "2024-09-17", "name": "中秋节", "type": "legal", "isOff": true },
    { "date": "2024-09-14", "name": "班", "type": "workday", "isOff": false },
    { "date": "2024-10-01", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2024-10-02", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2024-10-03", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2024-10-04", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2024-10-05", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2024-10-06", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2024-10-07", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2024-09-29", "name": "班", "type": "workday", "isOff": false },
    { "date": "2024-10-12", "name": "班", "type": "workday", "isOff": false }
  ],
  "2025": [
    { "date": "2025-01-01", "name": "元旦", "type": "legal", "isOff": true },
    { "date": "2025-01-28", "name": "除夕", "type": "legal", "isOff": true },
    { "date": "2025-01-29", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2025-01-30", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2025-01-31", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2025-02-01", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2025-02-02", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2025-02-03", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2025-02-04", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2025-01-26", "name": "班", "type": "workday", "isOff": false },
    { "date": "2025-02-08", "name": "班", "type": "workday", "isOff": false },
    { "date": "2025-04-04", "name": "清明节", "type": "legal", "isOff": true },
    { "date": "2025-04-05", "name": "清明节", "type": "legal", "isOff": true },
    { "date": "2025-04-06", "name": "清明节", "type": "legal", "isOff": true },
    { "date": "2025-05-01", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2025-05-02", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2025-05-03", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2025-05-04", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2025-05-05", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2025-04-27", "name": "班", "type": "workday", "isOff": false },
    { "date": "2025-05-31", "name": "端午节", "type": "legal", "isOff": true },
    { "date": "2025-06-01", "name": "端午节", "type": "legal", "isOff": true },
    { "date": "2025-06-02", "name": "端午节", "type": "legal", "isOff": true },
    { "date": "2025-10-01", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2025-10-02", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2025-10-03", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2025-10-04", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2025-10-05", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2025-10-06", "name": "国庆节/中秋节", "type": "legal", "isOff": true },
    { "date": "2025-10-07", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2025-10-08", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2025-09-28", "name": "班", "type": "workday", "isOff": false },
    { "date": "2025-10-11", "name": "班", "type": "workday", "isOff": false }
  ],
  "2026": [
    { "date": "2026-01-01", "name": "元旦", "type": "legal", "isOff": true },
    { "date": "2026-01-02", "name": "元旦", "type": "legal", "isOff": true },
    { "date": "2026-01-03", "name": "元旦", "type": "legal", "isOff": true },
    { "date": "2026-01-04", "name": "班", "type": "workday", "isOff": false },
    { "date": "2026-02-15", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2026-02-16", "name": "除夕", "type": "legal", "isOff": true },
    { "date": "2026-02-17", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2026-02-18", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2026-02-19", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2026-02-20", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2026-02-21", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2026-02-22", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2026-02-23", "name": "春节", "type": "legal", "isOff": true },
    { "date": "2026-02-14", "name": "班", "type": "workday", "isOff": false },
    { "date": "2026-02-28", "name": "班", "type": "workday", "isOff": false },
    { "date": "2026-04-04", "name": "清明节", "type": "legal", "isOff": true },
    { "date": "2026-04-05", "name": "清明节", "type": "legal", "isOff": true },
    { "date": "2026-04-06", "name": "清明节", "type": "legal", "isOff": true },
    { "date": "2026-05-01", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2026-05-02", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2026-05-03", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2026-05-04", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2026-05-05", "name": "劳动节", "type": "legal", "isOff": true },
    { "date": "2026-05-09", "name": "班", "type": "workday", "isOff": false },
    { "date": "2026-06-19", "name": "端午节", "type": "legal", "isOff": true },
    { "date": "2026-06-20", "name": "端午节", "type": "legal", "isOff": true },
    { "date": "2026-06-21", "name": "端午节", "type": "legal", "isOff": true },
    { "date": "2026-09-25", "name": "中秋节", "type": "legal", "isOff": true },
    { "date": "2026-09-26", "name": "中秋节", "type": "legal", "isOff": true },
    { "date": "2026-09-27", "name": "中秋节", "type": "legal", "isOff": true },
    { "date": "2026-10-01", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2026-10-02", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2026-10-03", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2026-10-04", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2026-10-05", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2026-10-06", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2026-10-07", "name": "国庆节", "type": "legal", "isOff": true },
    { "date": "2026-09-20", "name": "班", "type": "workday", "isOff": false },
    { "date": "2026-10-10", "name": "班", "type": "workday", "isOff": false }
  ]
};
/* === BUILTIN_HOLIDAYS:END === */

function isUsableHolidayData(holidays, year) {
  if (!Array.isArray(holidays) || holidays.length === 0) return false;
  const valid = holidays.every((h) => h && typeof h.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(h.date) && isValidDateStr(h.date) && typeof h.name === "string" && h.name.trim().length > 0 && typeof h.isOff === "boolean" && (h.type === "legal" || h.type === "workday"));
  return valid && holidays.some((h) => h.date.startsWith(`${year}-`));
}

var HolidayManager = class {
  constructor() {
    this.cache = /* @__PURE__ */ new Map();
    this.failureCache = /* @__PURE__ */ new Map();
    this.FAILURE_TTL = 5 * 60 * 1e3;
    this.fetchingYears = /* @__PURE__ */ new Map();
    this.emptyYears = /* @__PURE__ */ new Set();
    this.cnHost = null;
  }
  async ensureYearData(year) {
    if (this.cache.has(year)) return false;
    const failedAt = this.failureCache.get(year);
    if (failedAt && Date.now() - failedAt < this.FAILURE_TTL) return false;
    return this._requestYear(year);
  }
  _requestYear(year) {
    const existing = this.fetchingYears.get(year);
    if (existing) return existing;
    const p = (async () => {
      try {
        const apiData = await this.fetchYearFromSources(year);
        if (isUsableHolidayData(apiData, year)) {
          this.cache.set(year, apiData);
          this.failureCache.delete(year);
          return true;
        } else {
          this.failureCache.set(year, Date.now());
        }
      } catch (e) {
        console.warn(tr("error.holidayApi", { year: year }), e);
        this.failureCache.set(year, Date.now());
      } finally {
        this.fetchingYears.delete(year);
      }
      return false;
    })();
    this.fetchingYears.set(year, p);
    return p;
  }
  async fetchFromAPI(year) {
    try {
      return await this._doFetchOnce(year);
    } catch {
      await new Promise((r) => window.setTimeout(r, 500));
      return this._doFetchOnce(year);
    }
  }
  async _fetchJson(url, timeoutMs, timeoutLabel) {
    let timeoutId;
    try {
      const res = await Promise.race([
        import_obsidian.requestUrl({ url }),
        new Promise((_, reject) => {
          timeoutId = window.setTimeout(() => reject(new Error(timeoutLabel)), timeoutMs);
        })
      ]);
      if (res.status < 200 || res.status >= 300) throw new Error(`HTTP ${res.status}`);
      return res.json;
    } finally {
      window.clearTimeout(timeoutId);
    }
  }
  async _doFetchOnce(year) {
    const url = `https://timor.tech/api/holiday/year/${year}`;
    const json = await this._fetchJson(url, 8e3, tr("error.holidayTimeout1", { year: year }));
    if (json.code !== 0 || !json.holiday) throw new Error(tr("error.holidayApiFormat"));
    const holidays = [];
    for (const [key, info] of Object.entries(json.holiday)) {
      if (info && /^\d{4}-\d{2}-\d{2}$/.test(info.date)) {
        if (info.holiday === true) {
          let name = info.name || key;
          if (/^初(?:[一二三四五六七八九]|十)$/.test(name)) {
            name = "春节";
          }
          holidays.push({ date: info.date, name, type: "legal" , isOff: true });
        } else if (info.holiday === false) {
          holidays.push({ date: info.date, name: "班", type: "workday" , isOff: false });
        }
      }
    }
    if (holidays.length === 0) {
      console.warn(tr("error.holidayApiEmpty", { year: year }), json);
    } else if (!isUsableHolidayData(holidays, year)) {
      throw new Error(tr("error.holidayApiFormat"));
    }
    return holidays.sort((a, b) => a.date.localeCompare(b.date));
  }
  async fetchYearFromSources(year) {
    let responded = false;
    try {
      const cn = await this._fetchHolidayCN(year);
      responded = true;
      if (cn && cn.length > 0) {
        this.emptyYears.delete(year);
        return cn;
      }
    } catch (e) {
      console.warn(tr("error.holidayCN", { year: year }), e);
    }
    try {
      const timor = await this.fetchFromAPI(year);
      responded = true;
      if (timor && timor.length > 0) {
        this.emptyYears.delete(year);
        return timor;
      }
    } catch (e) {
      console.warn(tr("error.holidayApi", { year: year }), e);
    }
    if (responded) this.emptyYears.add(year);
    else this.emptyYears.delete(year);
    return null;
  }
  async _fetchHolidayCN(year) {
    const hosts = [
      "https://cdn.jsdelivr.net/gh/NateScarlet/holiday-cn@master/",
      "https://fastly.jsdelivr.net/gh/NateScarlet/holiday-cn@master/",
      "https://gcore.jsdelivr.net/gh/NateScarlet/holiday-cn@master/",
      "https://raw.githubusercontent.com/NateScarlet/holiday-cn/master/",
    ];
    const TIMEOUT = 5e3;
    const label = () => tr("error.holidayTimeout2", { year: year });
    let json = null;
    if (this.cnHost) {
      try {
        json = await this._fetchJson(this.cnHost + year + ".json", TIMEOUT, label());
      } catch {
        this.cnHost = null;
      }
    }
    if (json === null) {
      json = await new Promise((resolve, reject) => {
        const list = hosts.filter((h) => h !== this.cnHost);
        let pending = list.length;
        let settled = false;
        let lastErr = null;
        list.forEach((host) => {
          this._fetchJson(host + year + ".json", TIMEOUT, label()).then((r) => {
            if (settled) return;
            settled = true;
            this.cnHost = host;
            resolve(r);
          }).catch((e) => {
            lastErr = e;
            if (--pending === 0 && !settled) {
              settled = true;
              reject(lastErr || new Error(tr("error.holidayCN", { year: year })));
            }
          });
        });
      });
    }
    if (!json || !Array.isArray(json.days)) throw new Error(tr("error.holidayCNFormat"));
    const holidays = [];
    for (const d of json.days) {
      if (!d || !/^\d{4}-\d{2}-\d{2}$/.test(d.date)) continue;
      if (d.isOffDay === true) {
        holidays.push({ date: d.date, name: d.name || "假日", type: "legal" , isOff: true });
      } else if (d.isOffDay === false) {
        holidays.push({ date: d.date, name: "班", type: "workday" , isOff: false });
      }
    }
    if (holidays.length > 0 && !isUsableHolidayData(holidays, year)) {
      throw new Error(tr("error.holidayCNFormat"));
    }
    return holidays.sort((a, b) => a.date.localeCompare(b.date));
  }
  getHolidayInfo(date) {
    const dateStr = this.formatDate(date);
    const year = date.getFullYear();
    const holidays = [
      ...(this.cache.get(year - 1) || []),
      ...(this.cache.get(year) || []),
      ...(this.cache.get(year + 1) || [])
    ];
    return holidays.find((h) => h.date === dateStr);
  }
  formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  async updateFromNetwork(year) {
    return this._requestYear(year);
  }
};

var VIEW_TYPE_MONTHLY = "monthly-tasks-view";

var VIEW_MODES = ["list", "agenda", "bigWeek", "week", "timeGrid"];
var SVG_NS = "http://www.w3.org/2000/svg";
var WEEK_TOGGLE_ICON = {
  size: 18,
  stroke: 2,
  paths: [
    ["rect", { x: "3", y: "4", width: "18", height: "18", rx: "2", ry: "2" }],
    ["line", { x1: "16", y1: "2", x2: "16", y2: "6" }],
    ["line", { x1: "8", y1: "2", x2: "8", y2: "6" }],
    ["line", { x1: "3", y1: "10", x2: "21", y2: "10" }],
    ["line", { x1: "8", y1: "15", x2: "8", y2: "15.01" }],
    ["line", { x1: "12", y1: "15", x2: "12", y2: "15.01" }],
    ["line", { x1: "16", y1: "15", x2: "16", y2: "15.01" }]
  ]
};
var AGENDA_TOGGLE_ICONS = {
  agenda: {
    size: 18,
    stroke: 2,
    paths: [
      ["rect", { x: "3", y: "4", width: "18", height: "18", rx: "2", ry: "2" }],
      ["line", { x1: "16", y1: "2", x2: "16", y2: "6" }],
      ["line", { x1: "8", y1: "2", x2: "8", y2: "6" }],
      ["line", { x1: "3", y1: "10", x2: "21", y2: "10" }]
    ]
  },
  list: {
    size: 18,
    stroke: 2,
    paths: [
      ["line", { x1: "8", y1: "6", x2: "21", y2: "6" }],
      ["line", { x1: "8", y1: "12", x2: "21", y2: "12" }],
      ["line", { x1: "8", y1: "18", x2: "21", y2: "18" }],
      ["line", { x1: "3", y1: "6", x2: "3.01", y2: "6" }],
      ["line", { x1: "3", y1: "12", x2: "3.01", y2: "12" }],
      ["line", { x1: "3", y1: "18", x2: "3.01", y2: "18" }]
    ]
  },
  week: WEEK_TOGGLE_ICON,
  bigWeek: {
    size: 18,
    stroke: 2,
    paths: [
      ["rect", { x: "3", y: "4", width: "18", height: "18", rx: "2", ry: "2" }],
      ["line", { x1: "16", y1: "2", x2: "16", y2: "6" }],
      ["line", { x1: "8", y1: "2", x2: "8", y2: "6" }],
      ["line", { x1: "3", y1: "10", x2: "21", y2: "10" }],
      ["line", { x1: "12", y1: "10", x2: "12", y2: "22" }],
      ["line", { x1: "7", y1: "15", x2: "7", y2: "15.01" }],
      ["line", { x1: "17", y1: "15", x2: "17", y2: "15.01" }]
    ]
  },
  timeGrid: {
    size: 18,
    stroke: 2,
    paths: [
      ["circle", { cx: "12", cy: "12", r: "9" }],
      ["polyline", { points: "12 7 12 12 15.5 14" }]
    ]
  }
};
function setSvgIcon(el, spec) {
  const doc = el.ownerDocument;
  const svg = doc.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", String(spec.size));
  svg.setAttribute("height", String(spec.size));
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", String(spec.stroke));
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  for (const [tag, attrs] of spec.paths) {
    const child = doc.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) child.setAttribute(k, v);
    svg.appendChild(child);
  }
  el.empty();
  el.appendChild(svg);
}

function weekdayFullNames() {
  return [
    tr("modal.create.weekday.sun"),
    tr("modal.create.weekday.mon"),
    tr("modal.create.weekday.tue"),
    tr("modal.create.weekday.wed"),
    tr("modal.create.weekday.thu"),
    tr("modal.create.weekday.fri"),
    tr("modal.create.weekday.sat")
  ];
}
// 含元旦的一周为该年第 1 周。按设置的周起始日切分，全年可有 53 周。
function weekNumberOfYear(startKey, firstDayOfWeek) {
  const anchor = dateFromStr(startKey);
  const jan1WeekStart = (y) => weekStartFrom(new Date(y, 0, 1), firstDayOfWeek);
  let year = anchor.getFullYear();
  if (dateFromStr(jan1WeekStart(year + 1)).getTime() <= anchor.getTime()) year += 1;
  const yearStart = dateFromStr(jan1WeekStart(year));
  return Math.floor(Math.round((anchor.getTime() - yearStart.getTime()) / 864e5) / 7) + 1;
}
function weekSummaryTitles(startKey, firstDayOfWeek) {
  const num = tr("view.week.number", { n: weekNumberOfYear(startKey, firstDayOfWeek) });
  const todayStart = weekStartFrom(new Date(), firstDayOfWeek);
  const diffWeeks = Math.round((dateFromStr(startKey).getTime() - dateFromStr(todayStart).getTime()) / (7 * 864e5));
  const rel = diffWeeks === 0 ? tr("view.week.relative.this") : diffWeeks === -1 ? tr("view.week.relative.prev") : diffWeeks === 1 ? tr("view.week.relative.next") : null;
  if (rel) return { title: rel, num };
  return { title: num, num: "" };
}
function viewModeLabel(mode) {
  return tr("view.mode." + mode);
}

var AGENDA_ADD_ICON = {
  size: 14,
  stroke: 2.4,
  paths: [
    ["line", { x1: "12", y1: "5", x2: "12", y2: "19" }],
    ["line", { x1: "5", y1: "12", x2: "19", y2: "12" }]
  ]
};
var AGENDA_MANAGE_ICON = {
  size: 14,
  stroke: 2.2,
  paths: [
    ["line", { x1: "8", y1: "6", x2: "21", y2: "6" }],
    ["line", { x1: "8", y1: "12", x2: "21", y2: "12" }],
    ["line", { x1: "8", y1: "18", x2: "21", y2: "18" }],
    ["line", { x1: "3", y1: "6", x2: "3.01", y2: "6" }],
    ["line", { x1: "3", y1: "12", x2: "3.01", y2: "12" }],
    ["line", { x1: "3", y1: "18", x2: "3.01", y2: "18" }]
  ]
};
var ICON_CHEVRON_LEFT = { size: 20, stroke: 2, paths: [["polyline", { points: "15 18 9 12 15 6" }]] };
var ICON_CHEVRON_RIGHT = { size: 20, stroke: 2, paths: [["polyline", { points: "9 18 15 12 9 6" }]] };
var ICON_FUNNEL = { size: 20, stroke: 2, paths: [["polygon", { points: "22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" }]] };
var ICON_EDIT = { size: 13, stroke: 2, paths: [["path", { d: "M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" }]] };
var ICON_GOTO = {
  size: 13,
  stroke: 2,
  paths: [
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }],
    ["polyline", { points: "15 3 21 3 21 9" }],
    ["line", { x1: "10", y1: "14", x2: "21", y2: "3" }]
  ]
};
var ICON_DELETE = {
  size: 13,
  stroke: 2,
  paths: [
    ["polyline", { points: "3 6 5 6 21 6" }],
    ["path", { d: "M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" }],
    ["path", { d: "M10 11v6" }],
    ["path", { d: "M14 11v6" }],
    ["path", { d: "M9 6V4h6v2" }]
  ]
};

function enableTaskKeys(el, label) {
  el.setAttribute("tabindex", "0");
  el.setAttribute("role", "button");
  if (label) el.setAttribute("aria-label", label);
  el.addEventListener("keydown", event => {
    if (event.target !== el || event.repeat || event.isComposing || !["Enter", " "].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    el.click();
  });
}
function visibleTasks(tasks, settings, categories) {
  return tasks.filter(t => (settings.showCompletedTasks || !t.completed) && (!categories?.size || categories.has(t.category)));
}

var MonthlyView = class extends import_obsidian.ItemView {
  constructor(leaf, taskParser, plugin) {
    super(leaf);
    this.taskParser = taskParser;
    this.plugin = plugin;
    const { year, month } = getCurrentYearMonth();
    this.currentYear = year;
    this.currentMonth = month;
  }
  getViewType() {
    return VIEW_TYPE_MONTHLY;
  }
  getDisplayText() {
    return tr("view.header.title");
  }
  getIcon() {
    return "calendar";
  }
  async onOpen() {
    this.activeCategories = /* @__PURE__ */ new Set();
    this.rootEl = this.contentEl.createDiv("monthly-tasks-container mt-scope");
    const doc = this.rootEl.ownerDocument;
    const probe = doc.createElement("span");
    probe.className = "day-number mt-measure-probe";
    doc.body.appendChild(probe);
    probe.textContent = "0";
    measureBadge(probe, this.rootEl);
    probe.remove();
    this.viewClosed = false;
    const win = this.rootEl.ownerDocument.defaultView || window;
    if (win.ResizeObserver) {
      this._mtTrimObserver = new win.ResizeObserver(() => this._mtMeasureMobileCells("obs"));
      this._mtTrimObserver.observe(this.rootEl);
    }
    this.applyViewModeClass();
    this.convergeSelectedDate();
    this.ensurePeriodAnchor();
    await this.render();
    this._todayStamp = new Date().toDateString();
    this.registerInterval(window.setInterval(() => {
      const stamp = new Date().toDateString();
      if (stamp !== this._todayStamp) {
        this._todayStamp = stamp;
        this.renderCalendarGridSafe("midnight-rollover");
      }
    }, 60 * 1000));
  }
  async onClose() {
    this.viewClosed = true;
    this._tgCancelPointer?.();
    this._tgClearDraft();
    this.renderRequestId = (this.renderRequestId || 0) + 1;
    if (this.pendingTimers && this.pendingTimers.size > 0) {
      for (const t of this.pendingTimers) window.clearTimeout(t);
      this.pendingTimers.clear();
    }
    if (this._mtTrimObserver) {
      this._mtTrimObserver.disconnect();
      this._mtTrimObserver = null;
      this._mtObservedGrid = null;
    }
    this._mtCancelRetrim();
    if (this._mtPanStop) {
      this._mtPanStop();
      this._mtPanStop = null;
    }
    this.closeActivePopup();
    this._tgClearLifted();
    this.rootEl.empty();
  }
  closeActivePopup() {
    for (const cls of [DatePickerModal, CategoryFilterModal, ViewMenuModal, CreateTaskModal]) {
      if (cls.activeInstances) {
        for (const inst of Array.from(cls.activeInstances)) {
          const owner = inst.view || inst.ownerView;
          if (owner && owner !== this) continue;
          try { inst.close(); } catch { }
        }
      }
    }
  }
  scanCategories() {
    const cache = this.taskParser.cache;
    const found = [];
    if (cache && cache.tasks) {
      for (const t of cache.tasks) {
        if (t.category && !found.includes(t.category)) {
          found.push(t.category);
        }
      }
    }
    const known = (this.plugin.settings.categories || []).map((c) => c.name).filter((n) => found.includes(n));
    return known.concat(found.filter((n) => !known.includes(n)));
  }
  renderViewMenuPopup(anchorEl) {
    if (ViewMenuModal.activeInstances && ViewMenuModal.activeInstances.size > 0) {
      for (const inst of Array.from(ViewMenuModal.activeInstances)) {
        try { inst.close(); } catch { }
      }
      return;
    }
    for (const cls of [CategoryFilterModal, DatePickerModal]) {
      if (cls.activeInstances) {
        for (const inst of Array.from(cls.activeInstances)) {
          try { inst.close(); } catch { }
        }
      }
    }
    new ViewMenuModal(this.app, this, anchorEl).open();
  }
  renderCategoryPopup(anchorEl) {
    if (CategoryFilterModal.activeInstances && CategoryFilterModal.activeInstances.size > 0) {
      for (const inst of Array.from(CategoryFilterModal.activeInstances)) {
        try { inst.close(); } catch { }
      }
      return;
    }
    if (DatePickerModal.activeInstances) {
      for (const inst of Array.from(DatePickerModal.activeInstances)) {
        try { inst.close(); } catch { }
      }
    }
    new CategoryFilterModal(this.app, this, anchorEl).open();
  }
  setCategoryFilter(set) {
    this.activeCategories = set;
    if (this.filterBtnEl)
      this.applyFilterButtonState(this.filterBtnEl);
  }
  applyFilterButtonState(funnelBtn) {
    if (this.activeCategories && this.activeCategories.size > 0)
      funnelBtn.addClass("filter-active");
    else
      funnelBtn.removeClass("filter-active");
  }
  updateFilterButton() {
    const should = this.scanCategories().length > 0;
    const hasBtn = !!this.filterBtnEl;
    if (should === hasBtn) {
      if (this.filterBtnEl)
        this.applyFilterButtonState(this.filterBtnEl);
      return;
    }
    this.closeActivePopup();
    this.rebuildHeader();
    this.applyViewModeClass();
    this.renderCalendarGridSafe("updateFilterButton");
  }
  async render() {
    if (!this.rootEl || this.viewClosed) return;
    const langChanged = this.lastLang !== I18N_LANG;
    this.rootEl.style.setProperty("--mt-badge-work", JSON.stringify(tr("holiday.workday")));
    const firstDayChanged = this.lastFirstDayOfWeek !== this.plugin.settings.firstDayOfWeek;
    this.applyViewModeClass();
    this.applyViewToggleIcon();
    if (this.rootEl.childElementCount === 0) {
      this.renderHeader();
      this.renderWeekdayHeader();
      this.gridEl = this.rootEl.createDiv("calendar-grid");
      this.applyViewModeClass();
      this.lastFirstDayOfWeek = this.plugin.settings.firstDayOfWeek;
      this.lastLang = I18N_LANG;
    } else if (langChanged) {
      this.closeActivePopup();
      this.rootEl.empty();
      this.gridEl = null;
      this.detailEl = null;
      this.renderHeader();
      this.renderWeekdayHeader();
      this.gridEl = this.rootEl.createDiv("calendar-grid");
      this.applyViewModeClass();
      this.lastFirstDayOfWeek = this.plugin.settings.firstDayOfWeek;
      this.lastLang = I18N_LANG;
    } else if (firstDayChanged) {
      const oldHeader = this.rootEl.querySelector(".weekday-header");
      if (oldHeader) oldHeader.remove();
      this.renderWeekdayHeader();
      if (this.isWeekFamily()) {
        this.ensureWeekAnchor();
        const t2 = this.headerEl.querySelector(".month-title");
        if (t2) t2.textContent = this.headerTitleText();
      }
      this.lastFirstDayOfWeek = this.plugin.settings.firstDayOfWeek;
    }
    return this.renderCalendarGridSafe("render");
  }
  renderHeader() {
    this.headerEl = this.rootEl.createDiv("monthly-header");
    const leftGroup = this.headerEl.createDiv("header-btn-group");
    const prevBtn = leftGroup.createDiv("nav-btn prev-btn");
    setSvgIcon(prevBtn, ICON_CHEVRON_LEFT);
    prevBtn.setAttribute("aria-label", this.isWeekFamily()
      ? tr("view.header.prevWeek")
      : this.isTimeGrid() ? tr("view.header.prevThreeDay") : tr("view.header.prevMonth"));
    prevBtn.addEventListener("click", () => this.navigatePeriod(-1));
    makeKeyboardButton(prevBtn);
    const titleEl = this.headerEl.createDiv("month-title");
    titleEl.textContent = this.headerTitleText();
    titleEl.addClass("clickable");
    titleEl.setAttribute("title", tr("view.header.titleTip"));
    titleEl.addEventListener("click", () => this.openDatePicker());
    makeKeyboardButton(titleEl);
    const rightGroup = this.headerEl.createDiv("header-btn-group");
    const nextBtn = rightGroup.createDiv("nav-btn next-btn");
    setSvgIcon(nextBtn, ICON_CHEVRON_RIGHT);
    nextBtn.setAttribute("aria-label", this.isWeekFamily()
      ? tr("view.header.nextWeek")
      : this.isTimeGrid() ? tr("view.header.nextThreeDay") : tr("view.header.nextMonth"));
    nextBtn.addEventListener("click", () => this.navigatePeriod(1));
    makeKeyboardButton(nextBtn);
    const todayBtn = rightGroup.createDiv("today-btn");
    const todayLabel = this.isWeekFamily()
      ? tr("view.header.thisWeek")
      : this.isTimeGrid() ? tr("view.timegrid.today") : tr("view.header.today");
    todayBtn.textContent = todayLabel;
    todayBtn.setAttribute("title", todayLabel);
    todayBtn.addEventListener("click", () => this.goToToday());
    makeKeyboardButton(todayBtn);
    this.filterBtnEl = null;
    if (this.scanCategories().length > 0) {
      const funnelBtn = rightGroup.createDiv("nav-btn filter-btn");
      setSvgIcon(funnelBtn, ICON_FUNNEL);
      funnelBtn.setAttribute("aria-label", tr("modal.filter.title"));
      funnelBtn.setAttribute("title", tr("modal.filter.title"));
      funnelBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.renderCategoryPopup(funnelBtn);
      });
      makeKeyboardButton(funnelBtn);
      this.filterBtnEl = funnelBtn;
      this.applyFilterButtonState(funnelBtn);
    }
    const viewBtn = rightGroup.createDiv("nav-btn view-toggle-btn");
    this.viewToggleBtnEl = viewBtn;
    this.applyViewToggleIcon(viewBtn);
    viewBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.renderViewMenuPopup(viewBtn);
    });
    makeKeyboardButton(viewBtn);
  }
  headerTitleText() {
    if (this.isWeekFamily()) return getWeekTitle(this.weekAnchor());
    if (this.isTimeGrid()) return getDayRangeTitle(this.threeDayAnchor(), 3);
    return getMonthTitle(this.currentYear, this.currentMonth);
  }
  async navigatePeriod(direction) {
    if (this.isWeekFamily()) {
      await this.navigateWeek(direction);
    } else if (this.isTimeGrid()) {
      await this.navigateThreeDay(direction);
    } else {
      await this.navigateMonth(direction);
    }
  }
  openDatePicker() {
    if (CategoryFilterModal.activeInstances) {
      for (const inst of Array.from(CategoryFilterModal.activeInstances)) {
        try { inst.close(); } catch { }
      }
    }
    const modal = new DatePickerModal(this.app, this.currentYear, this.currentMonth, async (year, month) => {
      this.currentYear = year;
      this.currentMonth = month;
      this.convergeSelectedDate();
      this.ensurePeriodAnchor();
      const rendered = await this.renderCalendarGridSafe("openDatePicker");
      if (!rendered) throw new Error("calendar render failed");
    });
    modal.ownerView = this;
    modal.open();
  }
  async refresh(force = false) {
    if (force) await this.taskParser.parseAllTasks(true);
    const rendered = force ? await this.render() : await this.renderCalendarGridSafe("refresh");
    if (!rendered) throw new Error("calendar refresh failed");
  }
  renderWeekdayHeader() {
    if (!this.rootEl || this.viewClosed) return;
    if (this.isBigWeek() || this.isTimeGrid()) return;
    const weekdayEl = this.rootEl.ownerDocument.createElement("div");
    weekdayEl.className = "weekday-header";
    const firstDayOfWeek = this.plugin.settings.firstDayOfWeek;
    for (let i = 0; i < 7; i++) {
      const dayEl = weekdayEl.createDiv("weekday-cell");
      const dayIndex = (firstDayOfWeek + i) % 7;
      dayEl.textContent = weekdayNames()[dayIndex];
      if (dayIndex === 0 || dayIndex === 6) {
        dayEl.addClass("weekend");
      }
    }
    if (this.gridEl) {
      this.rootEl.insertBefore(weekdayEl, this.gridEl);
    } else {
      this.rootEl.appendChild(weekdayEl);
    }
  }
  _applyStrikeClasses(opts) {
    const strike = this.plugin.settings.showCompletedStrike;
    const apply = (els) => {
      for (const el of els) {
        if (strike) el.removeClass("completed-strike");
        else el.addClass("completed-strike");
      }
    };
    const wantView = !opts || opts.view !== false;
    const wantModal = !opts || opts.modal !== false;
    if (wantView && this.rootEl) {
      apply(this.rootEl.querySelectorAll(".day-cell .task-item.completed, .agenda-item.completed, .tg-block.completed, .tg-allday-item.completed"));
    }
    if (wantModal) {
      for (const modal of CreateTaskModal.activeInstances || []) {
        apply(modal.modalEl.querySelectorAll(".existing-task-item.completed"));
      }
    }
  }

  visibleDays(calendar) {
    if (this.isTimeGrid()) return this._synthDays(this.threeDayAnchor(), 3);
    if (!this.isWeekFamily()) return calendar.days;
    const start = this.weekAnchor();
    const at = calendar.days.findIndex((d) => formatDate(d.date) === start);
    if (at < 0) return this._synthDays(start, 7);
    return calendar.days.slice(at, at + 7);
  }
  _synthDays(startKey, count) {
    const base = dateFromStr(startKey);
    const days = [];
    for (let i = 0; i < count; i++) {
      const date = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
      days.push({
        date,
        day: date.getDate(),
        month: date.getMonth(),
        year: date.getFullYear(),
        isCurrentMonth: date.getMonth() === this.currentMonth,
        isToday: isToday(date),
        isWeekend: isWeekend(date),
        dayOfWeek: date.getDay()
      });
    }
    return days;
  }
  rebuildHeader() {
    if (!this.rootEl || this.viewClosed) return;
    this._tgClearDraft();
    this._tgClearLifted();
    this.rootEl.empty();
    this.gridEl = null;
    this.detailEl = null;
    this.renderHeader();
    this.renderWeekdayHeader();
    this.gridEl = this.rootEl.createDiv("calendar-grid");
    this.applyViewModeClass();
    this.lastFirstDayOfWeek = this.plugin.settings.firstDayOfWeek;
    this.lastLang = I18N_LANG;
  }
  async renderCalendarGrid(incremental = false) {
    const rendered = await this._renderCalendarGridCore(incremental);
    if (rendered) this._applyStrikeClasses({ modal: false });
    if (rendered) {
      this._mtMeasureMobileCells("render");
      this._mtScheduleRetrim();
      this._calibrateSelectedBadge();
      this._watchBadgeFonts();
    }
    return rendered;
  }
  _calibrateSelectedBadge() {
    const el = this.rootEl && this.rootEl.querySelector(".day-cell.sel .day-number");
    if (el && el.isConnected) measureBadge(el, el);
  }
  _watchBadgeFonts() {
    if (this._badgeFontsHooked || !this.rootEl) return;
    const doc = this.rootEl.ownerDocument;
    if (!doc.fonts || !doc.fonts.ready) return;
    this._badgeFontsHooked = true;
    doc.fonts.ready.then(() => {
      if (this.viewClosed) return;
      this._calibrateSelectedBadge();
    }).catch(() => {});
  }
  renderCalendarGridSafe(reason) {
    return this.renderCalendarGrid(reason === "tasks").catch((err) => {
      console.error(tr("error.renderGrid"), reason || "", err);
      return false;
    });
  }
  async _renderCalendarGridCore(incremental = false) {
    this.renderRequestId = (this.renderRequestId || 0) + 1;
    const myRequestId = this.renderRequestId;
    if (this.viewClosed || !this.rootEl) return false;
    const titleEl = this.headerEl.querySelector(".month-title");
    if (titleEl) {
      titleEl.textContent = this.headerTitleText();
    }
    const calendar = generateMonthCalendar(this.currentYear, this.currentMonth, this.plugin.settings.firstDayOfWeek);
    const yearsToEnsure = /* @__PURE__ */ new Set([this.currentYear]);
    for (const day of this.visibleDays(calendar)) {
      yearsToEnsure.add(day.date.getFullYear());
    }
    const ensured = Promise.all((this.plugin.settings.showHoliday ? Array.from(yearsToEnsure) : []).map((y) => this.plugin.holidayManager.ensureYearData(y)));
    ensured.then((fetched) => {
      if (fetched.some(Boolean) && myRequestId === this.renderRequestId && this.rootEl && this.rootEl.isConnected) {
        this.renderCalendarGridSafe("holiday-year-ensured");
      }
    }).catch(() => {
    });
    let taskMap;
    try {
      const parsed = await this.taskParser.parseAllTasks(false);
      if (myRequestId !== this.renderRequestId) return false;
      const days = this.visibleDays(calendar);
      taskMap = groupTasksByDate(parsed.tasks, formatDate(days[0].date), formatDate(days[days.length - 1].date));
    } catch (e) {
      console.error(tr("error.loadTasks"), e);
      if (myRequestId !== this.renderRequestId) return false;
      this.updateFilterButton();
      if (myRequestId !== this.renderRequestId) return false;
      if (!this.gridEl || !this.gridEl.isConnected) return false;
      this.gridEl.empty();
      const errEl = this.gridEl.createDiv("error-hint");
      errEl.textContent = tr("view.cell.loadError");
      if (this.isCompactCell())
        this.renderAgendaError();
      else
        this.removeAgendaDetail();
      return false;
    }
    if (myRequestId !== this.renderRequestId) return false;
    if (!this.gridEl) return false;
    const days = this.visibleDays(calendar);
    const cells = Array.from(this.gridEl.querySelectorAll(".day-cell[data-date]"));
    const patch = incremental && !this.isTimeGrid() && cells.length === days.length &&
      days.every((day, i) => cells[i].dataset.date === formatDate(day.date) && cells[i].dataset.mode === this.plugin.settings.viewMode);
    const active = this.gridEl.ownerDocument.activeElement;
    const oldScroll = new Map(cells.map(c => [c.dataset.date, c.querySelector(".day-tasks")?.scrollTop || 0]));
    if (this.isTimeGrid()) {
      const scroll = this.gridEl.querySelector(".tg-scroll");
      if (scroll && this._tgLastAnchor === this.threeDayAnchor()) this._tgLastScrollTop = scroll.scrollTop;
      const focusKey = this.gridEl.contains(active) && active?.dataset?.taskId;
      this._tgCancelPointer?.();
      this.gridEl.empty();
      this.renderTimeGrid(calendar, taskMap);
      if (focusKey) Array.from(this.gridEl.querySelectorAll("[data-task-id]"))
        .find(el => el.dataset.taskId === focusKey)?.focus({ preventScroll: true });
      this.removeAgendaDetail();
      this.updateFilterButton();
      return true;
    }
    if (!patch) this.gridEl.empty();
    let selectedChanged = !patch;
    const weekTaskSet = this.isBigWeek() ? new Set() : null;
    for (const [index, day] of days.entries()) {
      const key = formatDate(day.date);
      const all = taskMap.get(key) || [];
      const tasks = visibleTasks(all, this.plugin.settings, this.activeCategories);
      if (weekTaskSet) for (const t of all) {
        if (!this.activeCategories?.size || this.activeCategories.has(t.category)) weekTaskSet.add(t);
      }
      const old = patch && cells[index];
      const count = this.plugin.settings.showCompletedTasks ? all.length : all.filter(t => !t.completed).length;
      // 同文件中行号变化时必须更新事件处理器，不能只对比标题。
      const signature = JSON.stringify([count, this.selectedDate === key, tasks.map(t =>
        [t.filePath, t.lineNumber, t.rawLine, t.noteRaw, t.childRaw, t.twins, t.neighbors])]);
      if (old && old._mtSignature === signature) continue;
      if (this.selectedDate === key) selectedChanged = true;
      const focused = old && old.contains(active);
      this.renderDayCell(day, tasks, count);
      const cell = this.gridEl.lastElementChild;
      cell._mtSignature = signature;
      if (old) old.replaceWith(cell);
      const scroller = cell.querySelector(".day-tasks");
      if (scroller && oldScroll.get(key)) scroller.scrollTop = oldScroll.get(key);
      if (focused) {
        const next = Array.from(cell.querySelectorAll(".task-item")).find(el => el.dataset.taskId === active.dataset.taskId);
        (next || cell).focus({ preventScroll: true });
      }
    }

    if (weekTaskSet) {
      this.gridEl.querySelector(".week-summary")?.remove();
      this.gridEl.insertBefore(this.renderWeekSummaryCell(weekTaskSet), this.gridEl.firstChild);
    }

    if (!this.isCompactCell()) {
      this.removeAgendaDetail();
    } else if (selectedChanged || !this.detailEl?.isConnected) {
      const dayTasks = visibleTasks(taskMap.get(this.selectedDate) || [], this.plugin.settings, this.activeCategories);
      const top = patch && this.detailEl?.querySelector(".agenda-list")?.scrollTop;
      const focusedRow = patch && this.detailEl?.contains(active) && active.closest(".agenda-item");
      this.renderAgendaDetail(dayTasks);
      const list = this.detailEl?.querySelector(".agenda-list");
      if (list && top) list.scrollTop = top;
      if (focusedRow && list) {
        const row = Array.from(list.querySelectorAll(".agenda-item")).find(el => el.dataset.taskId === focusedRow.dataset.taskId);
        row?.querySelector(active.matches("input") ? ".agenda-check" : ".agenda-text")?.focus({ preventScroll: true });
      }
    }

    this.updateFilterButton();
    return true;
  }
  renderDayCell(day, tasks, hadBeforeFilter) {
    const cellEl = this.gridEl.createDiv("day-cell");
    const agenda = this.isCompactCell();
    const dateKey = formatDate(day.date);
    cellEl.dataset.date = dateKey;
    cellEl.dataset.mode = this.plugin.settings.viewMode;
    enableTaskKeys(cellEl, dateKey);
    if (!day.isCurrentMonth) {
      cellEl.addClass("other-month");
    }
    if (day.isToday) {
      cellEl.addClass("today");
    }
    const holidayInfo = this.plugin.settings.showHoliday ? this.plugin.holidayManager.getHolidayInfo(day.date) : null;
    if (holidayInfo) {
      if (holidayInfo.type === "legal" ) {
        cellEl.addClass("holiday");
      } else if (holidayInfo.type === "workday" ) {
        cellEl.addClass("workday");
      }
    } else if (day.isWeekend) {
      cellEl.addClass("weekend");
    } else {
      cellEl.addClass("weekday");
    }
    const headerEl = cellEl.createDiv("day-header");
    const headerRow = headerEl.createDiv("day-header-row");
    if (this.isBigWeek()) {
      const wdEl = headerRow.createDiv("bigweek-weekday");
      wdEl.textContent = weekdayFullNames()[day.date.getDay()];
    }
    const dayNumEl = headerRow.createDiv("day-number");
    dayNumEl.textContent = String(day.day);
    if (this.plugin.settings.showLunar) {
      const lunarInfo = getLunarInfo(day.date);
      const lunarEl = headerRow.createDiv("lunar-info");
      lunarEl.textContent = lunarInfo.text;
      if (isSpecialLunarDay(day.date) && !lunarInfo.isFestival) {
        lunarEl.addClass("special-lunar");
      }
    }
    if (this.plugin.settings.showHoliday && holidayInfo && holidayInfo.type === "legal" ) {
      const holidayNameEl = headerEl.createDiv("holiday-name");
      holidayNameEl.textContent = translateHolidayName(holidayInfo.name);
    }
    if (agenda) {
      const filtering = this.activeCategories && this.activeCategories.size > 0;
      if (tasks.length > 0) {
        const markEl = cellEl.createDiv("day-mark");
        markEl.setAttribute("role", "img");
        const overdueHere = tasks.some((t) => !t.completed && t.dueDate && t.dueDate === dateKey && isOverdue(t.dueDate));
        if (overdueHere) {
          markEl.addClass("overdue-mark");
          markEl.setAttribute("aria-label", tr("view.agenda.overdueDot"));
        } else {
          markEl.setAttribute("aria-label", tr("view.agenda.hasTaskDot"));
        }
      }
      if (filtering && tasks.length === 0 && hadBeforeFilter > 0) {
        cellEl.addClass("filter-miss");
      }
      if (dateKey === this.selectedDate) {
        cellEl.addClass("sel");
      }
      cellEl.addEventListener("click", () => {
        if (this.selectDay(dateKey)) {
          this.renderCalendarGridSafe("agenda-select-day");
        }
      });
      return;
    }
    const tasksEl = cellEl.createDiv("day-tasks");
    const tasksInner = tasksEl.createDiv("day-tasks-inner");
    const displayTasksList = tasks;

    tasksEl.dataset.mtTotal = String(displayTasksList.length);
    tasksEl.mtDayDate = day.date;
    tasksEl.mtTaskList = displayTasksList;
    this._mtEnableMobilePan(tasksEl);
    const limit = this.plugin.settings.tasksPerDayLimit;
    let shownCount = 0;
    let remainingCount = 0;
    for (const task of displayTasksList) {
      if (shownCount < limit) {
        this.renderTaskItem(tasksInner, task, day.date);
        shownCount++;
      } else {
        remainingCount++;
      }
    }
    if (remainingCount > 0) {
      const moreEl = tasksInner.createDiv("more-tasks");
      moreEl.textContent = `+${remainingCount}`;
      enableTaskKeys(moreEl, `${dateKey} +${remainingCount}`);
      moreEl.addEventListener("click", (e) => {
        e.stopPropagation();
        this.openCreateTaskModal(day.date, displayTasksList);
      });
    }
    // 口径与弹窗下滑关闭保持一致：一律按 Platform.isMobile 判定「移动端」。
    // 不用 "ontouchstart" in window —— 触屏笔记本/二合一也有触摸能力，
    // 那样会让桌面端单击空白处不再新建任务，与设置文案「桌面端不受影响」矛盾。
    const touchAdd = this.plugin.settings.longPressToAdd && import_obsidian.Platform.isMobile;
    if (touchAdd) {
      this._mtEnableLongPressAdd(cellEl, day.date, displayTasksList);
      cellEl.addEventListener("click", (e) => {
        if (e.detail === 0 && e.target === cellEl) { this.openCreateTaskModal(day.date, displayTasksList); return; }
        if (e.target.closest(".task-item") || e.target.closest(".more-tasks")) {
          return;
        }
        if (!this.plugin.settings.longPressHintShown) {
          this.plugin.settings.longPressHintShown = true;
          this.plugin.saveSettings();
          new import_obsidian.Notice(tr("view.cell.longPressHint"), 3500);
        }
      });
    } else {
      cellEl.addEventListener("click", (e) => {
        if (e.target.closest(".task-item") || e.target.closest(".more-tasks")) {
          return;
        }
        this.openCreateTaskModal(day.date, displayTasksList);
      });
    }
  }
  // 长按格子约半秒弹出添加窗口；移动超过阈值、多指、抬手或格内滑动均取消，触发后拦截随后的 click 防误勾选。
  // 不加任何按住高亮：短按不该看到边框闪一下，是否触发由震动与弹窗本身反馈。
  _mtEnableLongPressAdd(cellEl, dayDate, tasks) {
    if (cellEl._mtLongPress) return;
    cellEl._mtLongPress = true;
    const win = cellEl.ownerDocument.defaultView || window;
    const DELAY = 450;
    const MOVE_TOL = 10;
    let timer = null;
    let resetTimer = null;
    let sx = 0;
    let sy = 0;
    let fired = false;
    const clear = () => {
      if (timer != null) { win.clearTimeout(timer); timer = null; }
    };
    cellEl.addEventListener("touchstart", (e) => {
      clear();
      fired = false;
      if (e.touches.length !== 1) return;
      // 起手点在任务项或「+N」上：交给它们自己的 click（勾选 / 展开），
      // 不进入长按。否则长按已有任务会误开「新建」窗口，并吞掉随后的 click。
      const tgt = e.target;
      if (tgt && typeof tgt.closest === "function" && tgt.closest(".task-item, .more-tasks")) return;
      const t = e.touches[0];
      sx = t.clientX;
      sy = t.clientY;
      timer = win.setTimeout(() => {
        timer = null;
        fired = true;
        if (resetTimer != null) win.clearTimeout(resetTimer);
        resetTimer = win.setTimeout(() => { fired = false; resetTimer = null; }, 700);
        if (win.navigator && win.navigator.vibrate) {
          try { win.navigator.vibrate(10); } catch (err) {}
        }
        this.openCreateTaskModal(dayDate, tasks);
      }, DELAY);
    }, { passive: true });
    cellEl.addEventListener("touchmove", (e) => {
      if (timer == null) return;
      if (e.defaultPrevented) { clear(); return; }
      const t = e.touches[0];
      if (Math.abs(t.clientX - sx) > MOVE_TOL || Math.abs(t.clientY - sy) > MOVE_TOL) clear();
    }, { passive: true });
    cellEl.addEventListener("touchend", clear, { passive: true });
    cellEl.addEventListener("touchcancel", clear, { passive: true });
    cellEl.addEventListener("click", (e) => {
      if (!fired) return;
      fired = false;
      e.stopPropagation();
      e.preventDefault();
    }, true);
  }
  renderTimeGrid(calendar, taskMap) {
    const gridEl = this.gridEl;
    if (!gridEl) return;
    this._tgClearDraft();
    this._tgLiftedEl = null;
    gridEl.addClass("time-grid");
    const days = this.visibleDays(calendar);
    const anchorKey = this.threeDayAnchor();
    const restoreScroll = this._tgLastAnchor === anchorKey ? this._tgLastScrollTop : null;
    this._tgLastAnchor = anchorKey;
    const catFilter = this.activeCategories;
    const dayTasks = days.map((day) => {
      const key = formatDate(day.date);
      const tasks = visibleTasks(taskMap.get(key) || [], this.plugin.settings, catFilter);
      return { day, key, tasks };
    });
    this._tgDayTasks = dayTasks;

    const scrollEl = gridEl.createDiv("tg-scroll");
    const headEl = scrollEl.createDiv("tg-head");
    const headRow = headEl.createDiv("tg-head-row");
    headRow.createDiv("tg-gutter-head");
    const headCols = headRow.createDiv("tg-head-cols");
    for (const { day, tasks } of dayTasks) {
      const head = headCols.createDiv("tg-day-head");
      enableTaskKeys(head, formatDate(day.date));
      if (day.isToday) head.addClass("is-today");
      if (day.isWeekend) head.addClass("is-weekend");
      head.createDiv("tg-head-weekday").textContent = weekdayFullNames()[day.date.getDay()];
      head.createDiv("tg-head-date").textContent = `${day.date.getMonth() + 1}/${day.date.getDate()}`;
      head.addEventListener("click", (e) => {
        e.stopPropagation();
        this.openCreateTaskModal(day.date, tasks, null);
      });
    }
    const allDayCols = dayTasks.map(({ day, tasks }) => ({
      day,
      tasks,
      items: tasks.filter((t) => this._tgIsAllDayTask(t))
    }));
    if (allDayCols.some((d) => d.items.length > 0)) {
      const band = headEl.createDiv("tg-allday-band");
      const toggle = band.createEl("button", { cls: "tg-allday-gutter tg-allday-toggle" });
      toggle.setAttribute("type", "button");
      toggle.createSpan({ cls: "tg-allday-toggle-label", text: tr("view.timegrid.alldayLabel") });
      toggle.createSpan({ cls: "tg-allday-chevron" });
      const applyAllDayExpanded = (expanded) => {
        this._tgAllDayExpanded = expanded;
        band.toggleClass("is-collapsed", !expanded);
        toggle.setAttribute("aria-expanded", expanded ? "true" : "false");
        const tip = tr(expanded ? "view.timegrid.alldayCollapse" : "view.timegrid.alldayExpand");
        toggle.setAttribute("aria-label", tip);
        toggle.setAttribute("title", tip);
      };
      applyAllDayExpanded(this._tgAllDayExpanded === true);
      toggle.addEventListener("click", (e) => {
        e.stopPropagation();
        applyAllDayExpanded(!this._tgAllDayExpanded);
      });
      band.addEventListener("click", (e) => {
        if (this._tgAllDayExpanded) return;
        if (e.target.closest(".tg-allday-toggle")) return;
        applyAllDayExpanded(true);
      });
      const bandCols = band.createDiv("tg-allday-cols");
      for (const { day, tasks, items } of allDayCols) {
        const cell = bandCols.createDiv("tg-allday-cell");
        const counts = cell.createDiv("tg-allday-counts");
        if (items.length > 0) {
          const pill = counts.createDiv("tg-allday-count");
          pill.textContent = tr("view.timegrid.alldayCount", { n: items.length });
        }
        for (const task of items) {
          const row = cell.createDiv("tg-allday-item");
          row.dataset.taskId = task.id;
          enableTaskKeys(row, task.content);
          this._tgPaintTaskColor(row, task);
          if (task.completed) {
            row.addClass("completed");
            row.toggleClass("completed-strike", !this.plugin.settings.showCompletedStrike);
          }
          row.createSpan({ cls: "tg-allday-title", text: task.content });
          row.setAttribute("title", task.category ? `${task.content} · #${task.category}` : task.content);
          row.addEventListener("click", (e) => {
            e.stopPropagation();
            this.openCreateTaskModal(this._tgTaskAnchor(task, day.date), tasks, task);
          });
        }
        cell.addEventListener("click", (e) => {
          if (e.target.closest(".tg-allday-item")) return;
          if (!this._tgAllDayExpanded) return;
          this.openCreateTaskModal(day.date, tasks, null);
        });
      }
    }

    const canvasEl = scrollEl.createDiv("tg-canvas");
    const gutter = canvasEl.createDiv("tg-gutter");
    for (let h = 0; h < 24; h++) {
      const label = gutter.createDiv("tg-hour-label");
      label.style.top = `${(h / 24) * 100}%`;
      label.textContent = `${String(h).padStart(2, "0")}:00`;
    }
    const daysEl = canvasEl.createDiv("tg-days");
    // 分栏按可见高度计算，避免相邻的短任务或临近午夜的任务互相遮挡。
    const minMinutes = 20 * 1440 / (canvasEl.getBoundingClientRect().height || 52 * 24);
    dayTasks.forEach(({ day, key, tasks }) => {
      const col = daysEl.createDiv("tg-day-col");
      col.dataset.date = key;
      if (day.isToday) col.addClass("is-today");
      if (day.isWeekend) col.addClass("is-weekend");
      if (day.isToday) {
        const now = new Date();
        const nowEl = col.createDiv("tg-now");
        nowEl.style.top = `${((now.getHours() * 60 + now.getMinutes()) / 1440) * 100}%`;
      }
      const timed = [];
      for (const task of tasks) {
        if (!task.time || this._tgIsMultiDayTask(task)) continue;
        const range = this._tgParseRange(task.time);
        if (range) timed.push({ task, ...range });
      }
      this._tgLayoutOverlaps(timed, minMinutes);
      for (const item of timed) this._tgRenderBlock(col, item, day, tasks);
      col.addEventListener("click", (e) => {
        if (e.target.closest(".tg-block")) return;
        const rect = col.getBoundingClientRect();
        if (rect.height <= 0) return;
        const minutes = Math.max(0, Math.min(1439, ((e.clientY - rect.top) / rect.height) * 1440));
        let start = Math.min(23 * 60 + 30, Math.floor(minutes / 30) * 30);
        const end = Math.min(start + 60, 23 * 60 + 59);
        this._tgCreateDraft(col, day, tasks, start, end);
      });
    });

    if (this._tgLiftedKey && !this._tgLiftedEl) this._tgClearLifted();

    (scrollEl.ownerDocument.defaultView || window).requestAnimationFrame(() => {
      if (!scrollEl.isConnected) return;
      const hourPx = canvasEl.getBoundingClientRect().height / 24;
      if (restoreScroll != null) {
        scrollEl.scrollTop = restoreScroll;
      } else if (dayTasks.some(({ day }) => day.isToday)) {
        const now = new Date();
        const nowPx = ((now.getHours() * 60 + now.getMinutes()) / 1440) * hourPx * 24;
        const viewH = Math.max(0, scrollEl.clientHeight - headEl.offsetHeight);
        scrollEl.scrollTop = Math.max(0, nowPx - viewH * 0.35);
      } else {
        scrollEl.scrollTop = Math.max(0, 8 * hourPx - 8);
      }
      this._tgLastScrollTop = scrollEl.scrollTop;
    });
    scrollEl.addEventListener("scroll", () => {
      this._tgLastScrollTop = scrollEl.scrollTop;
    });
  }
  _tgLiftKey(task) {
    return task ? `${task.filePath}:${task.lineNumber}` : "";
  }
  _tgSetLifted(el, task) {
    if (this._tgLiftedEl && this._tgLiftedEl !== el) this._tgLiftedEl.removeClass("is-lifted");
    this._tgLiftedEl = el;
    this._tgLiftedKey = this._tgLiftKey(task);
    el.addClass("is-lifted");
    if (this._tgLiftDismiss) return;
    const doc = el.ownerDocument;
    this._tgLiftDismiss = (e) => {
      const t = e.target;
      if (t && t.closest && t.closest(".tg-block.is-lifted")) return;
      const inGrid = !!(t && t.closest && this.rootEl && this.rootEl.contains(t) && t.closest(".tg-scroll"));
      this._tgClearLifted();
      if (inGrid) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    this._tgLiftDismissDoc = doc;
    doc.addEventListener("click", this._tgLiftDismiss, true);
  }
  _tgClearLifted() {
    if (this._tgLiftDismiss) {
      (this._tgLiftDismissDoc || activeDocument).removeEventListener("click", this._tgLiftDismiss, true);
      this._tgLiftDismiss = null;
      this._tgLiftDismissDoc = null;
    }
    if (this._tgLiftedEl) this._tgLiftedEl.removeClass("is-lifted");
    this._tgLiftedEl = null;
    this._tgLiftedKey = "";
  }
  _tgDragFx(el) {
    let scroller = null;
    let canvas = null;
    let head = null;
    let nodes = null;
    let startScroll = 0;
    let raf = 0;
    let lastY = null;
    let onScroll = null;
    let touch = false;
    let lastKey = "";
    const win = () => el.ownerDocument.defaultView || window;
    const buzz = (ms) => {
      if (!touch) return;
      try {
        if (navigator.vibrate) navigator.vibrate(ms);
      } catch { }
    };
    const step = () => {
      raf = 0;
      if (!scroller || lastY == null) return;
      const r = scroller.getBoundingClientRect();
      const top = r.top + (head ? head.offsetHeight : 0);
      const ZONE = 48;
      let v = 0;
      if (lastY < top + ZONE) v = -Math.min(1, (top + ZONE - lastY) / ZONE);
      else if (lastY > r.bottom - ZONE) v = Math.min(1, (lastY - (r.bottom - ZONE)) / ZONE);
      if (!v) return;
      const before = scroller.scrollTop;
      scroller.scrollTop = before + (Math.round(v * 16) || Math.sign(v));
      if (scroller.scrollTop === before) return;
      if (onScroll) onScroll();
      raf = win().requestAnimationFrame(step);
    };
    const place = (label, line, minutes, visible) => {
      label.toggleClass("is-hidden", !visible);
      line.toggleClass("is-hidden", !visible);
      if (!visible) return;
      const top = `${(minutes / 1440) * 100}%`;
      label.style.top = top;
      line.style.top = top;
      label.textContent = this._tgFmtMinutes(minutes);
    };
    return {
      begin: (isTouch) => {
        touch = !!isTouch;
        lastKey = "";
        scroller = el.closest(".tg-scroll");
        canvas = el.closest(".tg-canvas");
        head = scroller ? scroller.querySelector(".tg-head") : null;
        startScroll = scroller ? scroller.scrollTop : 0;
        const gutter = canvas ? canvas.querySelector(".tg-gutter") : null;
        if (!gutter || nodes) return;
        nodes = {
          a: gutter.createDiv("tg-drag-time"),
          b: gutter.createDiv("tg-drag-time"),
          la: canvas.createDiv("tg-drag-line"),
          lb: canvas.createDiv("tg-drag-line")
        };
        canvas.addClass("is-drag-active");
      },
      buzz,
      scrollDy: () => (scroller ? scroller.scrollTop - startScroll : 0),
      show: (start, end, mode, single) => {
        if (!nodes || !canvas) return;
        const gapPx = ((end - start) / 1440) * canvas.getBoundingClientRect().height;
        const tight = gapPx < 16;
        const showA = !(tight && mode === "resizeEnd");
        const showB = !single && !(tight && mode !== "resizeEnd");
        place(nodes.a, nodes.la, start, showA);
        place(nodes.b, nodes.lb, end, showB);
        const key = `${start}-${end}`;
        if (lastKey && key !== lastKey) buzz(5);
        lastKey = key;
      },
      pointer: (clientY, cb) => {
        lastY = clientY;
        onScroll = cb;
        if (!raf && scroller) raf = win().requestAnimationFrame(step);
      },
      end: () => {
        if (raf) {
          win().cancelAnimationFrame(raf);
          raf = 0;
        }
        lastY = null;
        onScroll = null;
        if (nodes) {
          for (const n of Object.values(nodes)) n.remove();
          nodes = null;
        }
        if (canvas) canvas.removeClass("is-drag-active");
        scroller = null;
        canvas = null;
        head = null;
      }
    };
  }
  _tgClearDraft() {
    this._tgStopDraftDrag?.();
    if (this._tgDraftDismiss) {
      const doc = (this._tgDraftEl && this._tgDraftEl.ownerDocument) || activeDocument;
      doc.removeEventListener("click", this._tgDraftDismiss, true);
      this._tgDraftDismiss = null;
    }
    if (this._tgDraftEl) {
      this._tgDraftEl.remove();
      this._tgDraftEl = null;
    }
  }
  _tgCreateDraft(col, day, tasks, start, end) {
    const win = col.ownerDocument.defaultView || window;
    this._tgClearDraft();
    const el = col.createDiv("tg-block tg-draft is-lifted");
    this._tgDraftEl = el;
    const fx = this._tgDragFx(el);
    let curStart = start;
    let curEnd = end;
    let curDay = day;
    let curTasks = tasks;
    el.createDiv("tg-block-time tg-draft-time");
    const add = el.createEl("button", {
      cls: "tg-draft-add",
      attr: { type: "button", "aria-label": tr("view.timegrid.addTask"), title: tr("view.timegrid.addTask") }
    });
    setSvgIcon(add, AGENDA_ADD_ICON);
    el.createDiv("tg-resize tg-resize-top").setAttribute("aria-hidden", "true");
    el.createDiv("tg-resize tg-resize-bottom").setAttribute("aria-hidden", "true");
    const paint = () => {
      el.style.top = `min(${(curStart / 1440) * 100}%, calc(100% - 20px))`;
      el.style.height = `${((curEnd - curStart) / 1440) * 100}%`;
      el.toggleClass("is-short", curEnd - curStart < 45);
      el.querySelector(".tg-draft-time").textContent =
        `${this._tgFmtMinutes(curStart)}–${this._tgFmtMinutes(curEnd)}`;
    };
    const snap = (m) => Math.round(m / 15) * 15;
    const hourPx = () => {
      const canvas = el.closest(".tg-canvas");
      const h = canvas ? canvas.getBoundingClientRect().height : 0;
      return h > 0 ? h / 24 : 52;
    };
    let mode = "move";
    let pointerId = null;
    let startX = 0;
    let startY = 0;
    let baseStart = curStart;
    let baseEnd = curEnd;
    let active = false;
    let lastX = 0;
    let lastY = 0;
    const fxMode = () => (mode === "start" ? "resizeStart" : mode === "end" ? "resizeEnd" : "move");
    let colSpans = [];
    const pickCol = (x) => {
      for (const s of colSpans) if (x >= s.left && x < s.right) return s;
      return null;
    };
    const cleanup = () => {
      el.removeEventListener("pointermove", onMove);
      win.removeEventListener("pointerup", onUp);
      win.removeEventListener("pointercancel", onUp);
      win.removeEventListener("blur", onUp);
      if (this._tgStopDraftDrag === cleanup) this._tgStopDraftDrag = null;
      fx.end();
      el.removeClass("is-dragging");
      if (pointerId != null) {
        try { el.releasePointerCapture(pointerId); } catch { }
        pointerId = null;
      }
      active = false;
    };
    const apply = () => {
      const delta = snap(((lastY - startY + fx.scrollDy()) / hourPx()) * 60);
      [curStart, curEnd] = this._tgAdjustRange(baseStart, baseEnd, delta, mode);
      if (mode === "move") {
        const hit = pickCol(lastX);
        if (hit && hit.col !== el.parentElement) {
          hit.col.appendChild(el);
          try { el.setPointerCapture(pointerId); } catch { }
          const target = (this._tgDayTasks || []).find((d) => d.key === hit.col.dataset.date);
          if (target) {
            curDay = target.day;
            curTasks = target.tasks;
          }
        }
      }
      paint();
      fx.show(curStart, curEnd, fxMode(), false);
    };
    const onMove = (ev) => {
      if (pointerId != null && ev.pointerId != null && ev.pointerId !== pointerId) return;
      if (!active) {
        if (Math.hypot(ev.clientX - startX, ev.clientY - startY) <= 2) return;
        active = true;
        el.addClass("is-dragging");
        fx.begin(ev.pointerType === "touch");
      }
      lastX = ev.clientX;
      lastY = ev.clientY;
      apply();
      fx.pointer(ev.clientY, apply);
      ev.preventDefault();
      ev.stopPropagation();
    };
    const onUp = (ev) => {
      if (pointerId != null && ev && ev.pointerId != null && ev.pointerId !== pointerId) return;
      cleanup();
    };
    el.addEventListener("pointerdown", (ev) => {
      if (ev.button != null && ev.button !== 0) return;
      if (ev.target.closest(".tg-draft-add") || ev.isPrimary === false || pointerId != null) return;
      this._tgStopDraftDrag = cleanup;
      win.addEventListener("blur", onUp);
      mode = ev.target.closest(".tg-resize-top") ? "start"
        : ev.target.closest(".tg-resize-bottom") ? "end" : "move";
      pointerId = ev.pointerId;
      startX = lastX = ev.clientX;
      startY = lastY = ev.clientY;
      baseStart = curStart;
      baseEnd = curEnd;
      active = false;
      const wrap = el.parentElement && el.parentElement.parentElement;
      colSpans = wrap ? Array.from(wrap.children).map((c) => {
        const r = c.getBoundingClientRect();
        return { col: c, left: r.left, right: r.right };
      }) : [];
      try { el.setPointerCapture(pointerId); } catch { }
      el.addEventListener("pointermove", onMove);
      win.addEventListener("pointerup", onUp);
      win.addEventListener("pointercancel", onUp);
      ev.preventDefault();
    });
    add.addEventListener("click", (e) => {
      e.stopPropagation();
      const time = `${this._tgFmtMinutes(curStart)}~${this._tgFmtMinutes(curEnd)}`;
      this._tgClearDraft();
      this.openCreateTaskModal(curDay.date, curTasks, null, { time });
    });
    paint();
    win.requestAnimationFrame(() => {
      if (this._tgDraftEl !== el) return;
      this._tgDraftDismiss = (e) => {
        if (!this._tgDraftEl) return;
        if (e.target && e.target.closest && e.target.closest(".tg-draft")) return;
        this._tgClearDraft();
      };
      el.ownerDocument.addEventListener("click", this._tgDraftDismiss, true);
    });
  }
  _tgTaskAnchor(task, fallbackDate) {
    const s = task.startDate || task.dueDate;
    return s ? dateFromStr(s) : fallbackDate;
  }
  _tgIsMultiDayTask(task) {
    return !!(task.startDate && task.dueDate && task.startDate !== task.dueDate);
  }
  _tgIsAllDayTask(task) {
    return !task.time || !this._tgParseRange(task.time) || this._tgIsMultiDayTask(task);
  }
  // 单点任务的显示长度不是实际持续时间。水平拖动不能把 23:59 改成 23:45。
  _tgAdjustRange(start, end, delta, mode, single = false) {
    if (mode === "move" && single) {
      const next = Math.max(0, Math.min(1439, start + delta));
      return [next, Math.min(1440, next + 60)];
    }
    const last = Math.min(1439, end);
    const minimum = Math.min(15, Math.max(1, last - start));
    if (mode === "start") return [Math.max(0, Math.min(last - minimum, start + delta)), last];
    if (mode === "end") return [start, Math.min(1439, Math.max(start + minimum, last + delta))];
    const span = last - start;
    const next = Math.max(0, Math.min(1439 - span, start + delta));
    return [next, next + span];
  }
  _tgParseRange(time) {
    const parts = String(time || "").split(/[~～]/);
    const toMin = (s) => {
      const m = /^(\d{1,2}):(\d{1,2})$/.exec(String(s).trim());
      if (!m) return null;
      const h = Number(m[1]);
      const min = Number(m[2]);
      return h >= 0 && h <= 23 && min >= 0 && min <= 59 ? h * 60 + min : null;
    };
    const start = toMin(parts[0]);
    if (start == null) return null;
    let end = parts[1] ? toMin(parts[1]) : null;
    const single = end == null;
    if (single) end = Math.min(start + 60, 1440);
    const invalid = end <= start;
    if (invalid) end = Math.min(start + 15, 1440);
    return { start, end, single, invalid };
  }
  _tgLayoutOverlaps(items, minMinutes = 0) {
    const sorted = items.map(task => {
      const start = Math.min(task.start, 1440 - minMinutes);
      return { task, start, end: start + Math.max(minMinutes, task.end - task.start) };
    }).sort((a, b) => a.start - b.start || b.end - a.end);
    const clusters = [];
    let cur = null;
    for (const item of sorted) {
      if (!cur || item.start >= cur.end) {
        cur = { items: [], end: item.end };
        clusters.push(cur);
      }
      cur.items.push(item);
      if (item.end > cur.end) cur.end = item.end;
    }
    for (const cluster of clusters) {
      const laneEnds = [];
      for (const item of cluster.items) {
        let lane = 0;
        while (lane < laneEnds.length && laneEnds[lane] > item.start) lane++;
        if (lane === laneEnds.length) laneEnds.push(item.end);
        else laneEnds[lane] = item.end;
        item.task.lane = lane;
      }
      for (const item of cluster.items) item.task.lanes = laneEnds.length;
    }
  }
  _tgFmtMinutes(m) {
    const mm = Math.max(0, Math.min(1439, Math.round(m)));
    return `${String(Math.floor(mm / 60)).padStart(2, "0")}:${String(mm % 60).padStart(2, "0")}`;
  }
  _tgPaintTaskColor(el, task) {
    if (!task.category) {
      el.addClass("is-uncategorized");
      return;
    }
    const color = resolveCategoryColor(task.category, this.plugin.settings.categories);
    el.style.setProperty("--tg-color", color);
    el.style.setProperty("--tg-tint", hexToRgba(color, 0.14));
    el.style.setProperty("--tg-tint-dark", hexToRgba(color, 0.26));
  }
  _tgRenderBlock(col, item, day, dayTasks) {
    const task = item.task;
    const el = col.createDiv("tg-block");
    el.dataset.taskId = task.id;
    enableTaskKeys(el, task.content);
    this._tgPaintTaskColor(el, task);
    if (task.completed) {
      el.addClass("completed");
      el.toggleClass("completed-strike", !this.plugin.settings.showCompletedStrike);
    }
    if (item.end - item.start < 45) el.addClass("is-short");
    el.style.top = `min(${(item.start / 1440) * 100}%, calc(100% - 20px))`;
    el.style.height = `${((item.end - item.start) / 1440) * 100}%`;
    const lanes = item.lanes || 1;
    el.style.left = `calc(${(item.lane / lanes) * 100}% + 2px)`;
    el.style.width = `calc(${100 / lanes}% - 4px)`;
    el.createDiv("tg-block-time").textContent = item.single
      ? this._tgFmtMinutes(item.start)
      : `${this._tgFmtMinutes(item.start)}–${this._tgFmtMinutes(item.end)}`;
    el.createDiv("tg-block-title").textContent = task.content;
    el.setAttribute("title", task.category ? `${task.content} · #${task.category}` : task.content);
    if (item.invalid) {
      el.addClass("is-badtime");
      el.setAttribute("title", `${el.getAttribute("title")} — ${tr("view.timegrid.badTime")}`);
    }
    el.createDiv("tg-resize tg-resize-top").setAttribute("aria-hidden", "true");
    el.createDiv("tg-resize tg-resize-bottom").setAttribute("aria-hidden", "true");
    if (this._tgLiftedKey && this._tgLiftedKey === this._tgLiftKey(task)) {
      this._tgLiftedEl = el;
      el.addClass("is-lifted");
    }
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      if (el._tgSuppressClick) {
        el._tgSuppressClick = false;
        return;
      }
      this.openCreateTaskModal(this._tgTaskAnchor(task, day.date), dayTasks, task);
    });
    this._tgAttachBlockDrag(el, item, task);
  }
  _tgAttachBlockDrag(el, item, task) {
    const win = el.ownerDocument.defaultView || window;
    let mode = null;
    let active = false;
    let pointerId = null;
    let startX = 0;
    let startY = 0;
    const baseStart = item.start;
    const baseEnd = item.end;
    let previewStart = baseStart;
    let previewEnd = baseEnd;
    let longPress = null;
    let isTouch = false;
    let liftedAtDown = false;
    let liftedByPress = false;
    let lastX = 0;
    let lastY = 0;
    const fx = this._tgDragFx(el);
    let originCol = null;
    let colSpans = [];
    const pickCol = (x) => {
      for (const s of colSpans) if (x >= s.left && x < s.right) return s;
      return null;
    };
    const snap = (m) => Math.round(m / 15) * 15;
    const hourPx = () => {
      const canvas = el.closest(".tg-canvas");
      const h = canvas ? canvas.getBoundingClientRect().height : 0;
      return h > 0 ? h / 24 : 52;
    };
    const paint = () => {
      el.style.top = `min(${(previewStart / 1440) * 100}%, calc(100% - 20px))`;
      el.style.height = `${((previewEnd - previewStart) / 1440) * 100}%`;
      el.toggleClass("is-short", previewEnd - previewStart < 45);
      const t = el.querySelector(".tg-block-time");
      if (t) {
        t.textContent = item.single && mode === "move"
          ? this._tgFmtMinutes(previewStart)
          : `${this._tgFmtMinutes(previewStart)}–${this._tgFmtMinutes(previewEnd)}`;
      }
    };
    const cancelLongPress = () => {
      if (longPress != null) {
        win.clearTimeout(longPress);
        longPress = null;
      }
    };
    const onTouchMove = (ev) => {
      if (active) ev.preventDefault();
    };
    const activate = () => {
      if (active) return;
      active = true;
      el.addClass("is-dragging");
      if (isTouch) this._tgSetLifted(el, task);
      else el.addClass("is-lifted");
      fx.begin(isTouch);
      fx.show(previewStart, previewEnd, mode, item.single && mode === "move");
      el.ownerDocument.addEventListener("touchmove", onTouchMove, { passive: false });
    };
    const cleanup = () => {
      cancelLongPress();
      if (this._tgCancelPointer === onCancel) this._tgCancelPointer = null;
      win.removeEventListener("blur", onCancel);
      el.removeEventListener("pointermove", onMove);
      win.removeEventListener("pointerup", onUp);
      win.removeEventListener("pointercancel", onCancel);
      el.ownerDocument.removeEventListener("touchmove", onTouchMove);
      fx.end();
      el.removeClass("is-dragging");
      if (this._tgLiftedEl !== el) el.removeClass("is-lifted");
      el.style.touchAction = "";
      if (pointerId != null) {
        try { el.releasePointerCapture(pointerId); } catch { }
        pointerId = null;
      }
      active = false;
    };
    const apply = () => {
      const delta = snap(((lastY - startY + fx.scrollDy()) / hourPx()) * 60);
      if (mode === "move") {
        const hit = pickCol(lastX);
        if (hit && hit.col !== el.parentElement) {
          hit.col.appendChild(el);
          try { el.setPointerCapture(pointerId); } catch { }
        }
      }
      const action = mode === "resizeStart" ? "start" : mode === "resizeEnd" ? "end" : "move";
      [previewStart, previewEnd] = this._tgAdjustRange(baseStart, baseEnd, delta, action, item.single);
      paint();
      fx.show(previewStart, previewEnd, mode, item.single && mode === "move");
    };
    const onMove = (ev) => {
      if (pointerId != null && ev.pointerId != null && ev.pointerId !== pointerId) return;
      if (!active) {
        const dist = Math.hypot(ev.clientX - startX, ev.clientY - startY);
        if (isTouch && !liftedAtDown) {
          if (dist > 8) cancelLongPress();
          return;
        }
        if (dist <= (isTouch ? 2 : 3)) return;
        activate();
      }
      lastX = ev.clientX;
      lastY = ev.clientY;
      apply();
      fx.pointer(ev.clientY, apply);
      ev.preventDefault();
      ev.stopPropagation();
    };
    const onCancel = (ev) => {
      if (pointerId != null && ev && ev.pointerId != null && ev.pointerId !== pointerId) return;
      cleanup();
      if (originCol && el.parentElement !== originCol) originCol.appendChild(el);
      previewStart = baseStart;
      previewEnd = baseEnd;
      paint();
    };
    const onUp = async (ev) => {
      if (pointerId != null && ev && ev.pointerId != null && ev.pointerId !== pointerId) return;
      const wasActive = active;
      cleanup();
      if (!wasActive) return;
      const targetCol = el.parentElement;
      const newDateKey = targetCol && targetCol.dataset ? targetCol.dataset.date : "";
      const dayChanged = !!newDateKey && !!originCol
        && originCol.dataset && newDateKey !== originCol.dataset.date;
      if (!dayChanged && previewStart === baseStart && previewEnd === baseEnd) {
        if (liftedByPress) {
          el._tgSuppressClick = true;
          win.setTimeout(() => { el._tgSuppressClick = false; }, 350);
        }
        return;
      }
      el._tgSuppressClick = true;
      win.setTimeout(() => { el._tgSuppressClick = false; }, 350);
      const newTime = mode === "move" && item.single
        ? this._tgFmtMinutes(previewStart)
        : `${this._tgFmtMinutes(previewStart)}~${this._tgFmtMinutes(previewEnd)}`;
      try {
        const ok = dayChanged
          ? await this.taskParser.updateTaskSchedule(task, newDateKey, newTime)
          : await this.taskParser.updateTaskTime(task, newTime);
        if (!ok) throw new Error("Time grid write rejected");
      } catch (err) {
        console.error(err);
        if (originCol && el.parentElement !== originCol) originCol.appendChild(el);
        previewStart = baseStart;
        previewEnd = baseEnd;
        paint();
        new import_obsidian.Notice(tr("view.timegrid.updateFail"), 4e3);
      }
    };
    el.addEventListener("pointerdown", (ev) => {
      if (ev.button != null && ev.button !== 0) return;
      if (ev.isPrimary === false || pointerId != null) return;
      this._tgCancelPointer?.();
      this._tgCancelPointer = onCancel;
      win.addEventListener("blur", onCancel);
      isTouch = ev.pointerType === "touch";
      liftedAtDown = el.hasClass("is-lifted");
      liftedByPress = false;
      const handles = !isTouch || liftedAtDown;
      mode = handles && ev.target.closest(".tg-resize-top") ? "resizeStart"
        : handles && ev.target.closest(".tg-resize-bottom") ? "resizeEnd" : "move";
      if (mode === "resizeEnd" && baseStart === 1439) mode = "move";
      pointerId = ev.pointerId;
      startX = lastX = ev.clientX;
      startY = lastY = ev.clientY;
      previewStart = baseStart;
      previewEnd = baseEnd;
      originCol = el.parentElement;
      const wrap = originCol && originCol.parentElement;
      colSpans = wrap ? Array.from(wrap.children).map((c) => {
        const r = c.getBoundingClientRect();
        return { col: c, left: r.left, right: r.right };
      }) : [];
      try { el.setPointerCapture(pointerId); } catch { }
      el.addEventListener("pointermove", onMove);
      win.addEventListener("pointerup", onUp);
      win.addEventListener("pointercancel", onCancel);
      if (isTouch && !liftedAtDown) {
        longPress = win.setTimeout(() => {
          longPress = null;
          liftedByPress = true;
          activate();
          fx.buzz(12);
        }, 250);
      }
    });
    el.addEventListener("dblclick", (e) => e.stopPropagation());
  }
  _mtWatchGridSize() {
    try {
      if (this.viewClosed || !this._mtTrimObserver || !this.gridEl) return;
      if (this._mtObservedGrid && this._mtObservedGrid !== this.gridEl) {
        this._mtTrimObserver.unobserve(this._mtObservedGrid);
      }
      this._mtTrimObserver.observe(this.gridEl);
      this._mtObservedGrid = this.gridEl;
    } catch (err) {
      console.error("[monthly-tasks] grid observer failed:", err);
    }
  }
  _mtScrollbarTakesWidth() {
    let width = 0;
    try {
      const doc = (this.rootEl && this.rootEl.ownerDocument) || document;
      const probe = doc.createElement("div");
      probe.style.cssText = "position:absolute;top:-9999px;left:-9999px;width:100px;height:100px;overflow:scroll;visibility:hidden;pointer-events:none;";
      doc.body.appendChild(probe);
      width = probe.offsetWidth - probe.clientWidth;
      probe.remove();
    } catch (err) {
      width = 0;
    }
    return width > 1;
  }
  _mtUseJsPan() {
    if (this._mtJsPan === void 0) {
      this._mtJsPan = this._mtScrollbarTakesWidth();
      if (this.rootEl) this.rootEl.classList.toggle("mt-js-pan", this._mtJsPan);
    }
    return this._mtJsPan;
  }
  _mtEnsureMoreChip(tasksEl) {
    const inner = tasksEl.querySelector(".day-tasks-inner") || tasksEl;
    const chip = inner.createDiv("more-tasks");
    chip.addEventListener("click", (e) => {
      e.stopPropagation();
      this.openCreateTaskModal(tasksEl.mtDayDate, tasksEl.mtTaskList || []);
    });
    return chip;
  }
  _mtMeasureMobileCells(pass) {
    try {
      if (this.viewClosed || !this.gridEl || !this.gridEl.isConnected) return;
      const win = this.gridEl.ownerDocument.defaultView || window;
      const width = this.rootEl.clientWidth;
      const narrow = width > 0 && width <= 480;
      this.rootEl.classList.toggle("mt-narrow", narrow);
      if (!narrow) {
        for (const c of Array.from(this.gridEl.querySelectorAll(".mt-pan-hint"))) {
          c.classList.remove("mt-pan-hint");
          c.classList.remove("mt-pan-scrolled");
        }
        if (this._mtPanStop) {
          this._mtPanStop();
          this._mtPanStop = null;
        }
        return;
      }
      this._mtWatchGridSize();
      this._mtUseJsPan();
      const reads = [];
      for (const tasksEl of Array.from(this.gridEl.querySelectorAll(".day-tasks"))) {
        const inner = tasksEl.querySelector(".day-tasks-inner") || tasksEl;
        const items = [];
        let chip = null;
        for (const child of Array.from(inner.children)) {
          if (child.classList.contains("task-item")) {
            if (child.style.display === "none") child.style.display = "";
            items.push(child);
          } else if (child.classList.contains("more-tasks")) {
            chip = child;
          }
        }
        if (items.length === 0) continue;
        const box = tasksEl.getBoundingClientRect();
        if (box.height <= 0) continue;
        const total = parseInt(tasksEl.dataset.mtTotal || "", 10) || items.length;
        const viewH = tasksEl.clientHeight;
        const contentH = inner.scrollHeight;
        const clipped = contentH - viewH > 1;
        tasksEl._mtPanMax = Math.max(0, contentH - viewH);
        reads.push({ tasksEl, chip, remainingByLimit: total - items.length, clipped });
      }
      const pannable = "ontouchstart" in win;
      for (const r of reads) {
        r.tasksEl.classList.toggle("mt-pan-hint", r.clipped && pannable);
        if (r.remainingByLimit > 0) {
          const chip = r.chip || this._mtEnsureMoreChip(r.tasksEl);
          if (chip.hasClass("is-hidden")) chip.removeClass("is-hidden");
          chip.textContent = `+${r.remainingByLimit}`;
        } else if (r.chip) {
          r.chip.addClass("is-hidden");
        }
      }
    } catch (err) {
      console.error("[monthly-tasks] mobile cell measure failed:", pass, err);
    }
  }
  // 原生滚动优先；仅当滚动条会占布局宽（旧 WebView）时回退到 JS 拖动。
  _mtEnableMobilePan(el) {
    const win = el.ownerDocument.defaultView || window;
    if (!("ontouchstart" in win) || !win.matchMedia) return;
    if (el._mtPan) return;
    el._mtPan = true;
    const inner = el.querySelector(".day-tasks-inner");
    if (!inner) return;
    if (!this._mtUseJsPan()) {
      // 原生滚动分支：触摸交给浏览器，这里只在滚动时同步底部渐隐提示状态。
      el.addEventListener("scroll", () => {
        const scrolled = el.scrollTop > 0.5;
        if (scrolled !== el._mtPanScrolled) {
          el._mtPanScrolled = scrolled;
          el.classList.toggle("mt-pan-scrolled", scrolled);
        }
      }, { passive: true });
      return;
    }
    const m = { sy: 0, sx: 0, top0: 0, max: 0, want: 0, top: 0, armed: false, panning: false, scrolled: false };
    let raf = null;
    let momentum = null;
    let expireTimer = null;
    let lastY = 0;
    let lastT = 0;
    let v = 0;
    // 用内层 translate3d 走合成层，不写 scrollTop、不读回布局；提示类名只在状态变化时切换。
    const paint = (y) => {
      const t = Math.max(0, Math.min(m.max, y));
      if (t !== m.top) {
        m.top = t;
        inner.style.transform = t > 0 ? `translate3d(0, ${-t}px, 0)` : "";
      }
      const scrolled = t > 0.5;
      if (scrolled !== m.scrolled) {
        m.scrolled = scrolled;
        el.classList.toggle("mt-pan-scrolled", scrolled);
      }
      return t;
    };
    const stopAll = () => {
      if (raf != null) { win.cancelAnimationFrame(raf); raf = null; }
      if (momentum != null) { win.cancelAnimationFrame(momentum); momentum = null; }
      if (expireTimer != null) { win.clearTimeout(expireTimer); expireTimer = null; }
      inner.style.willChange = "";
      m.armed = false;
      m.panning = false;
    };
    const commit = () => {
      raf = null;
      if (!m.armed) return;
      paint(m.want);
    };
    el.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1) { stopAll(); return; }
      if (!this.rootEl.classList.contains("mt-narrow")) return;
      stopAll();
      if (this._mtPanStop && this._mtPanStop !== stopAll) this._mtPanStop();
      this._mtPanStop = stopAll;
      m.max = typeof el._mtPanMax === "number" ? el._mtPanMax : inner.scrollHeight - el.clientHeight;
      if (m.max <= 1) return;
      const t = e.touches[0];
      m.armed = true;
      m.sy = t.clientY;
      m.sx = t.clientX;
      m.top0 = paint(m.top);
      m.want = m.top0;
      v = 0;
      lastY = t.clientY;
      lastT = e.timeStamp || Date.now();
      el._mtPanMoved = false;
      inner.style.willChange = "transform";
    }, { passive: true });
    el.addEventListener("touchmove", (e) => {
      if (!m.armed) return;
      const t = e.touches[0];
      const dy = m.sy - t.clientY;
      const dx = m.sx - t.clientX;
      if (!m.panning) {
        if (Math.abs(dy) < 4) return;
        if (Math.abs(dx) > Math.abs(dy)) { m.armed = false; return; }
      }
      const nextWant = m.top0 + dy;
      if (nextWant < 0 || nextWant > m.max) {
        if (m.panning) {
          if (raf != null) { win.cancelAnimationFrame(raf); raf = null; }
          paint(nextWant);
        }
        stopAll();
        if (this._mtPanStop === stopAll) this._mtPanStop = null;
        return;
      }
      m.panning = true;
      const now = e.timeStamp || Date.now();
      const dt = now - lastT;
      if (dt > 0) v = (lastY - t.clientY) / dt;
      lastY = t.clientY;
      lastT = now;
      m.want = nextWant;
      if (Math.abs(dy) > 6) el._mtPanMoved = true;
      if (raf == null) raf = win.requestAnimationFrame(commit);
      e.preventDefault();
    }, { passive: false });
    const end = () => {
      if (!m.armed) return;
      if (raf != null) { win.cancelAnimationFrame(raf); raf = null; }
      paint(m.want);
      if (m.panning && Math.abs(v) > 0.05) {
        let prev = 0;
        const step = (now) => {
          if (!prev) prev = now;
          const dt = Math.min(48, now - prev) || 16;
          prev = now;
          v *= Math.pow(0.94, dt / 16);
          const next = m.top + v * dt;
          if (next <= 0 || next >= m.max || Math.abs(v) < 0.02) {
            paint(next);
            momentum = null;
            inner.style.willChange = "";
            return;
          }
          paint(next);
          momentum = win.requestAnimationFrame(step);
        };
        momentum = win.requestAnimationFrame(step);
      }
      m.panning = false;
      m.armed = false;
      if (momentum == null) inner.style.willChange = "";
      if (this._mtPanStop === stopAll) this._mtPanStop = null;
      if (el._mtPanMoved) {
        if (expireTimer != null) win.clearTimeout(expireTimer);
        expireTimer = win.setTimeout(() => { el._mtPanMoved = false; expireTimer = null; }, 300);
      }
    };
    el.addEventListener("touchend", end, { passive: true });
    el.addEventListener("touchcancel", end, { passive: true });
    el.addEventListener("click", (e) => {
      if (!el._mtPanMoved) return;
      el._mtPanMoved = false;
      e.stopPropagation();
      e.preventDefault();
    }, true);
  }
  _mtCancelRetrim() {
    const win = this._mtRetrimWindow;
    if (this._mtRetrimRaf != null) win.cancelAnimationFrame(this._mtRetrimRaf);
    if (this._mtRetrimTimer != null) win.clearTimeout(this._mtRetrimTimer);
    this._mtRetrimRaf = null;
    this._mtRetrimTimer = null;
    this._mtRetrimWindow = null;
  }
  _mtScheduleRetrim() {
    try {
      if (this.viewClosed) return;
      this._mtCancelRetrim();
      const win = this.rootEl.ownerDocument.defaultView || window;
      this._mtRetrimWindow = win;
      if (win.requestAnimationFrame) {
        this._mtRetrimRaf = win.requestAnimationFrame(() => {
          this._mtRetrimRaf = win.requestAnimationFrame(() => {
            this._mtRetrimRaf = null;
            if (!this.viewClosed) this._mtMeasureMobileCells("raf");
          });
        });
      }
      this._mtRetrimTimer = win.setTimeout(() => {
        this._mtRetrimTimer = null;
        if (!this.viewClosed) this._mtMeasureMobileCells("timer");
      }, 1200);
    } catch (err) {
      console.error("[monthly-tasks] retrim schedule failed:", err);
    }
  }
  renderWeekSummaryCell(taskSet) {
    const start = this.weekAnchor();
    const el = this.gridEl.createDiv("day-cell week-summary");
    const total = taskSet.size;
    let done = 0;
    for (const t of taskSet) if (t.completed) done++;
    const titles = weekSummaryTitles(start, this.plugin.settings.firstDayOfWeek);
    const titleRow = el.createDiv("day-header-row");
    titleRow.createDiv("week-summary-title").textContent = titles.title;
    if (titles.num) titleRow.createDiv("week-summary-num").textContent = titles.num;
    el.createDiv("week-summary-range").textContent = getWeekTitle(start);
    const loadEl = el.createDiv("week-summary-load");
    loadEl.textContent = tr("view.week.load", { n: total, m: done });
    if (!this.plugin.settings.showCompletedTasks && done > 0) {
      loadEl.setAttribute("title", tr("view.week.loadHiddenHint", { m: done }));
    }
    const bar = el.createDiv("week-summary-bar");
    if (total > 0) {
      bar.createDiv("week-summary-bar-fill").style.width = Math.round(done / total * 100) + "%";
    } else {
      bar.addClass("is-empty");
    }
    return el;
  }
  renderTaskItem(container, task, dayDate) {
    const taskEl = container.createDiv("task-item");
    taskEl.dataset.taskId = task.id;
    enableTaskKeys(taskEl, task.content);
    taskEl.setAttribute("aria-pressed", String(task.completed));
    if (task.completed) {
      taskEl.addClass("completed");
      if (!this.plugin.settings.showCompletedStrike) taskEl.addClass("completed-strike");
    }
    if (!this.plugin.settings.showCompletedStrike && task.dueDate && isOverdue(task.dueDate) && !task.completed) {
      taskEl.addClass("overdue");
    }
    taskEl.addClass(`priority-bg-${task.priority}`);
    const multiDay = isMultiDayTask(task);
    const duration = multiDay ? getMultiDayDuration(task) : 1;
    if (multiDay) {
      taskEl.addClass("multi-day-task");
      if (dayDate && formatDate(dayDate) === task.dueDate) {
        taskEl.addClass("multi-day-end");
      }
    }
    const contentEl = taskEl.createDiv("task-content");
    contentEl.textContent = task.content;
    const timeHead = task.time ? task.time.split("~")[0] : "";
    if (task.time || multiDay) {
      const timeEl = taskEl.createDiv("task-time");
      timeEl.textContent = multiDay ? (timeHead ? tr("view.cell.timeDuration", { time: timeHead, days: duration }) : tr("view.cell.duration", { days: duration })) : timeHead;
    }
    contentEl.setAttribute("title", task.content);
    if (task.category) {
      const catColor = resolveCategoryColor(task.category, this.plugin.settings.categories);
      taskEl.style.setProperty("--mt-cat-color", catColor);
      taskEl.addClass("has-category");
    }
    taskEl.addEventListener("click", (e) => {
      e.stopPropagation();
      this.toggleTask(task);
    });
  }
  async toggleTask(task) {
    const taskKey = `${task.filePath}:${task.lineNumber}`;
    if (this.togglingTasks && this.togglingTasks.has(taskKey)) return true;
    if (!this.togglingTasks) this.togglingTasks = /* @__PURE__ */ new Set();
    this.togglingTasks.add(taskKey);
    try {
      const success = await this.taskParser.toggleTask(task);
      if (!success) new import_obsidian.Notice(tr("notice.opFail"));
      return success;
    } finally {
      this.togglingTasks.delete(taskKey);
    }
  }
  openCreateTaskModal(date, existingTasks = [], editTask = null, prefill = null) {
    const modal = new CreateTaskModal(this.app, date, async (content, isAllDay, time, priority, endDate, category, editOld, noteText) => {
      await this.taskParser.writeQueue.catch(() => {});
      const customFolderPath = this.plugin.settings.customTaskFolder || void 0;
      if (editOld) {
        const nextNote = noteTextToLines(noteText).join("\n");
        const oldNote = noteTextToLines(editOld.note).join("\n");
        const fmtD = (s) => s ? formatDate(dateFromStr(String(s))) : "";
        const newStart = formatDate(modal.date);
        const newDue = endDate ? formatDate(endDate) : newStart;
        const rowSame = content === editOld.content
          && (category || "") === (editOld.category || "")
          && priority === editOld.priority
          && (isAllDay ? "" : time || "") === (editOld.time || "")
          && fmtD(editOld.startDate || editOld.dueDate) === newStart
          && fmtD(editOld.dueDate) === newDue;
        if (rowSame && nextNote === oldNote) return;
        const fields = { content, isAllDay, time, priority, startDate: newStart, dueDate: newDue, category, note: nextNote };
        const sameDate = fmtD(editOld.startDate || editOld.dueDate) === newStart && fmtD(editOld.dueDate) === newDue;
        const ok = rowSame ? await this.taskParser.updateTaskNote(editOld, nextNote)
          : sameDate || !isTaskListPath(editOld.filePath) ? await this.taskParser.rewriteTask(editOld, fields)
          : await this.taskParser.moveTask(editOld, fields, customFolderPath);
        if (!ok) throw new Error(tr("task.conflict"));
      } else if (!await this.taskParser.createTaskForDate(modal.date, content, isAllDay, time, priority, endDate, customFolderPath, category, false, noteText)) {
        throw new Error("createTaskForDate returned false");
      }

    }, this.plugin, existingTasks, editTask, prefill);
    modal.ownerView = this;
    modal.open();
  }
  async navigateMonth(direction) {
    if (direction < 0) {
      const prev = getPrevMonth(this.currentYear, this.currentMonth);
      this.currentYear = prev.year;
      this.currentMonth = prev.month;
    } else {
      const next = getNextMonth(this.currentYear, this.currentMonth);
      this.currentYear = next.year;
      this.currentMonth = next.month;
    }
    if (this.currentYear < 1900) {
      this.currentYear = 1900;
      this.currentMonth = 0;
    } else if (this.currentYear > 2100) {
      this.currentYear = 2100;
      this.currentMonth = 11;
    }
    this.convergeSelectedDate();
    this.ensurePeriodAnchor();
    await this.renderCalendarGridSafe("navigateMonth");
  }
  async goToToday() {
    const { year, month } = getCurrentYearMonth();
    this.currentYear = year;
    this.currentMonth = month;
    this.convergeSelectedDate();
    if (this.isWeekFamily()) this.weekStart = weekStartFrom(new Date(), this.plugin.settings.firstDayOfWeek);
    else if (this.isTimeGrid()) this.threeDayStart = formatDate(new Date());
    await this.renderCalendarGridSafe("goToToday");
  }
  isAgenda() {
    return this.plugin.settings.viewMode === "agenda";
  }
  isWeek() {
    return this.plugin.settings.viewMode === "week";
  }
  isBigWeek() {
    return this.plugin.settings.viewMode === "bigWeek";
  }
  isTimeGrid() {
    return this.plugin.settings.viewMode === "timeGrid";
  }
  isWeekFamily() {
    const m = this.plugin.settings.viewMode;
    return m === "week" || m === "bigWeek";
  }
  isCompactCell() {
    const m = this.plugin.settings.viewMode;
    return m === "agenda" || m === "week";
  }
  applyViewToggleIcon(btn) {
    const el = btn || this.viewToggleBtnEl;
    if (!el) return;
    const mode = VIEW_MODES.includes(this.plugin.settings.viewMode) ? this.plugin.settings.viewMode : "list";
    setSvgIcon(el, AGENDA_TOGGLE_ICONS[mode] || AGENDA_TOGGLE_ICONS.list);
    const label = tr("view.header.pickView") + " · " + viewModeLabel(mode);
    el.setAttribute("aria-label", label);
    el.setAttribute("title", label);
    el.toggleClass("is-agenda", mode !== "list");
  }
  async toggleViewMode() {
    const cur = VIEW_MODES.includes(this.plugin.settings.viewMode) ? this.plugin.settings.viewMode : "list";
    const next = VIEW_MODES[(VIEW_MODES.indexOf(cur) + 1) % VIEW_MODES.length];
    await this.setViewMode(next);
  }
  async setViewMode(mode) {
    if (!VIEW_MODES.includes(mode)) mode = "list";
    if (this.appliedViewMode === mode && this.plugin.settings.viewMode === mode) return;
    this.plugin.settings.viewMode = mode;
    await this.plugin.saveSettings();
    if (this.isCompactCell() && !this.selectedDate) this.convergeSelectedDate();
    this.ensurePeriodAnchor();
    this.closeActivePopup();
    this.rebuildHeader();
    this.applyViewModeClass();
    this.applyViewToggleIcon();
    await this.renderCalendarGridSafe("setViewMode");
  }
  applyViewModeClass() {
    if (!this.rootEl) return;
    this.appliedViewMode = this.plugin.settings.viewMode;
    this.rootEl.toggleClass("view-agenda", this.isCompactCell());
    this.rootEl.toggleClass("view-week", this.isWeek());
    this.rootEl.toggleClass("view-bigweek", this.isBigWeek());
    this.rootEl.toggleClass("view-timegrid", this.isTimeGrid());
    if (this.gridEl) this.gridEl.toggleClass("time-grid", this.isTimeGrid());
  }
  weekAnchor() {
    return this.weekStart || this.convergeSelectedDateAndReturn();
  }
  convergeSelectedDateAndReturn() {
    const base = this.selectedDate ? dateFromStr(this.selectedDate) : new Date();
    this.weekStart = weekStartFrom(base, this.plugin.settings.firstDayOfWeek);
    return this.weekStart;
  }
  ensureWeekAnchor() {
    if (!this.selectedDate) this.convergeSelectedDate();
    this.weekStart = weekStartFrom(dateFromStr(this.selectedDate), this.plugin.settings.firstDayOfWeek);
  }
  threeDayAnchor() {
    return this.threeDayStart || this.selectedDate || formatDate(new Date());
  }
  ensureThreeDayAnchor() {
    if (!this.selectedDate) this.convergeSelectedDate();
    this.threeDayStart = this.selectedDate;
    const d = dateFromStr(this.threeDayStart);
    this.currentYear = d.getFullYear();
    this.currentMonth = d.getMonth();
  }
  ensurePeriodAnchor() {
    if (this.isWeekFamily()) this.ensureWeekAnchor();
    else if (this.isTimeGrid()) this.ensureThreeDayAnchor();
  }
  async navigateThreeDay(direction) {
    const cur = dateFromStr(this.threeDayAnchor());
    let next = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate() + direction * 3);
    const min = new Date(1900, 0, 1);
    const max = new Date(2100, 11, 31);
    if (next < min) next = min;
    else if (next > max) next = max;
    this.threeDayStart = formatDate(next);
    this.selectedDate = this.threeDayStart;
    this.currentYear = next.getFullYear();
    this.currentMonth = next.getMonth();
    await this.renderCalendarGridSafe("navigateThreeDay");
  }
  async navigateWeek(direction) {
    const cur = dateFromStr(this.weekAnchor());
    let next = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate() + direction * 7);
    const min = new Date(1900, 0, 1);
    const max = new Date(2100, 11, 31);
    if (next < min) next = min;
    else if (next > max) next = max;
    this.selectedDate = formatDate(next);
    this.weekStart = weekStartFrom(next, this.plugin.settings.firstDayOfWeek);
    this.currentYear = next.getFullYear();
    this.currentMonth = next.getMonth();
    await this.renderCalendarGridSafe("navigateWeek");
  }
  selectDay(key) {
    if (!key || this.selectedDate === key) return false;
    this.selectedDate = key;
    if (this.isWeekFamily()) {
      const anchor = this.weekAnchor();
      if (weekStartFrom(dateFromStr(key), this.plugin.settings.firstDayOfWeek) !== anchor) {
        this.weekStart = weekStartFrom(dateFromStr(key), this.plugin.settings.firstDayOfWeek);
      }
    }
    return true;
  }
  renderAgendaDetail(tasks) {
    if (!this.detailEl || !this.detailEl.isConnected) {
      this.detailEl = this.rootEl.createDiv("agenda-detail");
    }
    const detail = this.detailEl;
    detail.empty();
    const [y, m, d] = (this.selectedDate || "").split("-").map(Number);
    const dayDate = new Date(y, m - 1, d);
    const headEl = detail.createDiv("agenda-day-head");
    const titleRow = headEl.createDiv("agenda-day-title");
    const weekday = [
      tr("modal.create.weekday.sun"), tr("modal.create.weekday.mon"), tr("modal.create.weekday.tue"),
      tr("modal.create.weekday.wed"), tr("modal.create.weekday.thu"), tr("modal.create.weekday.fri"),
      tr("modal.create.weekday.sat")
    ][dayDate.getDay()];
    titleRow.textContent = tr("modal.create.dateLine", { m, day: d, weekday });
    const holidayInfo = this.plugin.settings.showHoliday ? this.plugin.holidayManager.getHolidayInfo(dayDate) : null;
    if (holidayInfo) {
      titleRow.createSpan({ text: ` · ${translateHolidayName(holidayInfo.name)}` });
    }
    if (this.activeCategories && this.activeCategories.size > 0) {
      const chips = headEl.createDiv("agenda-filter-chips");
      for (const name of Array.from(this.activeCategories)) {
        const label = name === "" ? tr("modal.filter.untagged") : "#" + name;
        const chip = chips.createSpan({ cls: "agenda-filter-chip", text: label });
        chip.setAttribute("role", "button");
        chip.setAttribute("tabindex", "0");
        chip.setAttribute("aria-label", tr("view.agenda.clearFilterAria"));
        chip.setAttribute("title", tr("view.agenda.clearFilterAria"));
        if (name !== "") {
          chip.style.setProperty("--mt-cat-color", resolveCategoryColor(name, this.plugin.settings.categories));
        } else {
          chip.addClass("agenda-filter-chip-none");
        }
        const clear = (e) => {
          e.stopPropagation();
          this.setCategoryFilter(new Set());
          this.renderCalendarGridSafe("agenda-clear-filter");
        };
        chip.addEventListener("click", clear);
        chip.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            clear(e);
          }
        });
      }
    }
    const hasTasks = !!(tasks && tasks.length > 0);
    const addBtnLabel = hasTasks ? tr("view.agenda.manageDay") : tr("view.agenda.addOne");
    const addBtn = headEl.createDiv("agenda-add-btn");
    addBtn.setAttribute("role", "button");
    addBtn.setAttribute("tabindex", "0");
    addBtn.setAttribute("aria-label", addBtnLabel);
    setSvgIcon(addBtn, hasTasks ? AGENDA_MANAGE_ICON : AGENDA_ADD_ICON);
    addBtn.createSpan({ text: addBtnLabel });
    const startCreate = () => this.openCreateTaskModal(dayDate, tasks);
    addBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      startCreate();
    });
    addBtn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        startCreate();
      }
    });
    if (!tasks || tasks.length === 0) {
      const emptyEl = detail.createDiv("agenda-empty");
      const filtering = this.activeCategories && this.activeCategories.size > 0;
      emptyEl.createDiv({
        cls: "agenda-empty-text",
        text: tr(filtering ? "view.agenda.emptyFiltered" : "view.agenda.emptyDay")
      });
      const emptyAdd = emptyEl.createDiv("agenda-add-btn");
      emptyAdd.setAttribute("role", "button");
      emptyAdd.setAttribute("tabindex", "0");
      setSvgIcon(emptyAdd, AGENDA_ADD_ICON);
      emptyAdd.createSpan({ text: tr("modal.create.add") });
      emptyAdd.addEventListener("click", startCreate);
      emptyAdd.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          startCreate();
        }
      });
      return;
    }
    const listEl = detail.createDiv("agenda-list");
    for (const task of tasks) {
      this.renderAgendaEntry(listEl, task, tasks, dayDate);
    }
  }
  renderAgendaEntry(container, task, allTasks, dayDate) {
    const entryEl = container.createDiv("agenda-entry");
    const itemEl = entryEl.createDiv("agenda-item");
    itemEl.dataset.taskId = task.id;
    if (task.completed) itemEl.addClass("completed");
    const checkEl = itemEl.createEl("input", {
      cls: "agenda-check",
      attr: { type: "checkbox", "aria-label": tr("modal.create.toggleComplete") }
    });
    checkEl.checked = task.completed;
    checkEl.addEventListener("change", async () => {
      if (checkEl.disabled) return;
      checkEl.disabled = true;
      try {
        const ok = await this.toggleTask(task);
        if (!ok && checkEl.isConnected) checkEl.checked = task.completed;
      } finally {
        if (checkEl.isConnected) checkEl.disabled = false;
      }
    });
    itemEl.addEventListener("click", (e) => {
      if (e.target === checkEl) return;
      const anchorStr = task.startDate || task.dueDate;
      this.openCreateTaskModal(anchorStr ? dateFromStr(String(anchorStr)) : dayDate, allTasks, task);
    });
    const textEl = itemEl.createEl("span", { cls: "agenda-text", text: task.content });
    textEl.setAttribute("title", task.content);
    enableTaskKeys(textEl, task.content);
    if (task.category) {
      const catEl = itemEl.createSpan({ cls: "agenda-cat", text: `#${task.category}` });
      catEl.setAttribute("title", tr("view.cell.category", { category: task.category }));
      catEl.style.setProperty("--mt-cat-color", resolveCategoryColor(task.category, this.plugin.settings.categories));
    }
    if (task.note) {
      const noteEl = entryEl.createDiv("agenda-note");
      noteEl.textContent = task.note;
      noteEl.setAttribute("title", task.note);
    }
  }
  renderAgendaError() {
    if (!this.detailEl || !this.detailEl.isConnected) {
      if (!this.rootEl || !this.rootEl.isConnected) return;
      this.detailEl = this.rootEl.createDiv("agenda-detail");
    }
    this.detailEl.empty();
    const errEl = this.detailEl.createDiv("error-hint");
    errEl.textContent = tr("view.cell.loadError");
  }
  removeAgendaDetail() {
    if (this.detailEl) {
      this.detailEl.remove();
      this.detailEl = null;
    }
  }
  convergeSelectedDate() {
    const today = new Date();
    if (today.getFullYear() === this.currentYear && today.getMonth() === this.currentMonth) {
      this.selectedDate = formatDate(today);
      return;
    }
    this.selectedDate = formatDate(new Date(this.currentYear, this.currentMonth, 1));
  }
};

var DatePickerModal = class extends import_obsidian.Modal {
  constructor(app, currentYear, currentMonth, onSubmit) {
    super(app);
    this.year = currentYear;
    this.month = currentMonth;
    this.onSubmit = onSubmit;
    const now = new Date();
    this.currentYear = now.getFullYear();
    this.currentMonth = now.getMonth();
  }

  onOpen() {
    if (!DatePickerModal.activeInstances) DatePickerModal.activeInstances = /* @__PURE__ */ new Set();
    DatePickerModal.activeInstances.add(this);
    const { contentEl, modalEl } = this;

    modalEl.addClass("date-picker-modal", "mt-scope");
    if (this.containerEl) this.containerEl.addClass("mt-modal-host");
    const sweepChrome = () => {
      if (!this.containerEl) return;
      this.containerEl.querySelectorAll(".modal-header-button, .modal-close-button").forEach((el) => el.remove());
      const header = this.modalEl.querySelector(":scope > .modal-header");
      if (header) header.remove();
    };
    sweepChrome();
    const win = modalEl.ownerDocument.defaultView || window;
    win.requestAnimationFrame(sweepChrome);
    win.setTimeout(sweepChrome, 100);
    contentEl.empty();

    const titleEl = contentEl.createDiv("modal-title");
    titleEl.textContent = tr("modal.date.title");

    const yearSection = contentEl.createDiv("picker-section");

    yearSection.createEl("div", { text: tr("modal.date.year"), cls: "dp-label" });

    const yearInputWrapper = yearSection.createDiv("year-input-wrapper");

    const yearDecBtn = yearInputWrapper.createEl("button", { text: "−", cls: "year-step-btn" });

    const yearInput = yearInputWrapper.createEl("input", {
      cls: "year-input",
      attr: {
        type: "number",
        value: String(this.year),
        min: "1900",
        max: "2100"
      }
    });

    const yearIncBtn = yearInputWrapper.createEl("button", { text: "+", cls: "year-step-btn" });

    yearSection.createEl("div", {
      text: tr("modal.date.currentYear", { year: this.currentYear }),
      cls: "dp-hint"
    });

    yearDecBtn.addEventListener("click", () => {
      this.year = Math.max(1900, this.year - 1);
      yearInput.value = String(this.year);
      refreshMonthStyles();
    });
    yearIncBtn.addEventListener("click", () => {
      this.year = Math.min(2100, this.year + 1);
      yearInput.value = String(this.year);
      refreshMonthStyles();
    });
    yearInput.addEventListener("change", () => {
      let val = parseInt(yearInput.value, 10);
      if (isNaN(val)) val = this.currentYear;
      val = Math.max(1900, Math.min(2100, val));
      this.year = val;
      yearInput.value = String(val);
      refreshMonthStyles();
    });

    const monthSection = contentEl.createDiv("picker-section");

    monthSection.createEl("div", { text: tr("modal.date.month"), cls: "dp-label" });

    const monthGrid = monthSection.createDiv("month-grid");

    const monthLabels = monthNames();

    const refreshMonthStyles = () => {
      monthGrid.querySelectorAll("button").forEach((btn, idx) => {
        btn.toggleClass("is-current", this.year === this.currentYear && idx === this.currentMonth);
        btn.toggleClass("is-selected", idx === this.month);
      });
    };

    for (let m = 0; m < 12; m++) {
      const monthBtn = monthGrid.createEl("button", { text: monthLabels[m], cls: "month-btn" });
      monthBtn.addEventListener("click", () => {
        this.month = m;
        refreshMonthStyles();
      });
    }
    refreshMonthStyles();

    const btnGroup = contentEl.createDiv("modal-buttons");

    const cancelBtn = btnGroup.createEl("button", { text: tr("modal.create.cancel"), cls: "btn-cancel" });

    cancelBtn.addEventListener("click", () => this.close());

    const confirmBtn = btnGroup.createEl("button", { text: tr("modal.date.confirm"), cls: "btn-confirm" });

    confirmBtn.addEventListener("click", async () => {
      if (confirmBtn.disabled) return;
      confirmBtn.disabled = true;
      try {
        await this.onSubmit(this.year, this.month);
      } catch (e) {
        console.error("[monthly-tasks] DatePickerModal onSubmit failed", e);
        new import_obsidian.Notice(tr("notice.opFail"), 3e3);
        confirmBtn.disabled = false;
        return;
      }
      this.close();
    });
  }
  onClose() {
    const { contentEl } = this;
    contentEl.empty();
    if (DatePickerModal.activeInstances && DatePickerModal.activeInstances.has(this)) {
      DatePickerModal.activeInstances.delete(this);
    }
  }
};

function CF_MOTION_OFF(modalEl) {
  try {
    const win = modalEl.ownerDocument.defaultView || window;
    return !!(win.matchMedia && win.matchMedia("(prefers-reduced-motion: reduce)").matches);
  } catch {
    return false;
  }
}

// 页面不可见时合成器可能暂停，不能只靠动画完成事件卸载弹窗。
function CF_KICK(anim) {
  try {
    if (anim && anim.startTime === null) {
      const target = anim.effect && anim.effect.target;
      const doc = (target && target.ownerDocument) || activeDocument;
      anim.startTime = doc.timeline.currentTime;
    }
  } catch { }
  return anim;
}

function makeKeyboardButton(el) {
  el.setAttribute("role", "button");
  el.setAttribute("tabindex", "0");
  el.addEventListener("keydown", (e) => {
    if (e.target !== el) return;
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    el.click();
  });
  return el;
}

function watchPopupPosition(owner, reposition) {
  unwatchPopupPosition(owner);
  const doc = owner.modalEl && owner.modalEl.ownerDocument;
  const win = (doc && doc.defaultView) || window;
  owner._popupRepositionHandler = reposition;
  owner._popupRepositionWin = win;
  win.addEventListener("resize", reposition);
  if (win.visualViewport) {
    win.visualViewport.addEventListener("resize", reposition);
    win.visualViewport.addEventListener("scroll", reposition);
  }
}

function unwatchPopupPosition(owner) {
  const reposition = owner._popupRepositionHandler;
  if (!reposition) return;
  const win = owner._popupRepositionWin || window;
  win.removeEventListener("resize", reposition);
  if (win.visualViewport) {
    win.visualViewport.removeEventListener("resize", reposition);
    win.visualViewport.removeEventListener("scroll", reposition);
  }
  owner._popupRepositionHandler = null;
  owner._popupRepositionWin = null;
}

function closeInlineDatePicker(owner) {
  unwatchPopupPosition(owner);
  const doc = (owner.modalEl && owner.modalEl.ownerDocument) || activeDocument;
  if (owner.datePickerCloseHandler) {
    doc.removeEventListener("click", owner.datePickerCloseHandler);
    owner.datePickerCloseHandler = null;
  }
  const popup = doc.body.querySelector(":scope > .date-picker-popup");
  if (popup) popup.remove();
  try {
    if (owner.modalEl) owner.modalEl.querySelectorAll('[inputmode="none"]').forEach((el) => {
      el.removeAttribute("inputmode");
      el.classList.remove("mt-no-focus-fx");
    });
  } catch { }
}

var CategoryFilterModal = class extends import_obsidian.Modal {
  constructor(app, view, anchorEl) {
    super(app);
    this.view = view;
    this.anchorEl = anchorEl;
    this.shouldAnimateOpen = false;
  }
  onOpen() {
    if (!CategoryFilterModal.activeInstances) CategoryFilterModal.activeInstances = /* @__PURE__ */ new Set();
    CategoryFilterModal.activeInstances.add(this);
    const { modalEl } = this;
    modalEl.addClass("category-filter-modal", "mt-scope");
    if (this.containerEl) this.containerEl.addClass("mt-modal-host");
    const sweepChrome = () => {
      if (!this.containerEl) return;
      this.containerEl.querySelectorAll(".modal-header-button, .modal-close-button").forEach((el) => el.remove());
      const header = this.modalEl.querySelector(":scope > .modal-header");
      if (header) header.remove();
    };
    sweepChrome();
    const win = modalEl.ownerDocument.defaultView || window;
    win.requestAnimationFrame(sweepChrome);
    win.setTimeout(sweepChrome, 100);
    this.renderRows();
    this.positionAt(modalEl, true);
    watchPopupPosition(this, () => this.positionAt(modalEl));

    this._enterAnim = this.playEnter(modalEl);
  }
  positionAt(modalEl, prefill = false) {
    const win = modalEl.ownerDocument.defaultView || window;
    if (prefill) {
      const rows = (this.view.scanCategories().length || 0) + 2;
      modalEl.style.minHeight = `${Math.min(8 + 30 + rows * 34, win.innerHeight - 16)}px`;
    }
    const rect = this.anchorEl && this.anchorEl.getBoundingClientRect();
    const render = () => {
      let flipped = false;
      if (!modalEl.isConnected || !rect)
        return;
      const w = modalEl.offsetWidth || 200;
      const h = modalEl.offsetHeight || 200;
      let left = rect.left + rect.width / 2 - w / 2;
      left = Math.max(8, Math.min(left, win.innerWidth - w - 8));
      let top = rect.bottom + 6;
      if (top + h > win.innerHeight - 8) {
        top = Math.max(8, rect.top - h - 6);
        flipped = true;
      }
      modalEl.style.left = `${left}px`;
      modalEl.style.top = `${top}px`;
      modalEl.style.setProperty("--vm-left", `${left}px`);
      modalEl.style.setProperty("--vm-top", `${top}px`);

      modalEl.classList.toggle("cf-flip-up", flipped);
      modalEl.style.minHeight = "";
    };
    render();
    win.requestAnimationFrame(render);
  }
  renderRows() {
    if (this.isClosed) return;
    const V = this.view;
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("category-filter-popup");

    const titleRow = contentEl.createDiv("category-filter-title");
    titleRow.createSpan({ text: tr("modal.filter.title") });
    const selN = (V.activeCategories ? V.activeCategories.size : 0);
    titleRow.createSpan({
      cls: "category-filter-count",
      text: selN > 0 ? tr("modal.filter.selected", { n: selN }) : (V.scanCategories().length > 0 ? tr("modal.filter.all") : ""),
    });
    contentEl.createDiv("category-filter-sep");
    const cats = V.scanCategories();
    const active = V.activeCategories;
    const c0 = V.taskParser.cache;
    const hasUntagged = !!(c0 && c0.tasks && c0.tasks.some((t) => !t.category));
    const mkRow = (label, checked, color, onPick, noneDot) => {
      const row = contentEl.createDiv("category-filter-item");
      if (checked)
        row.addClass("selected");
      const dot = row.createDiv("category-dot");
      if (color) {
        dot.style.setProperty("--mt-cat-color", color);
        row.style.setProperty("--mt-cat-color", color);
      }
      else if (noneDot)
        dot.addClass("category-dot-none");
      else
        dot.addClass("category-dot-all");
      row.createDiv("category-name").textContent = label;
      const checkEl = row.createDiv("category-check");
      if (checked)
        checkEl.textContent = "✓";
      row.addEventListener("click", (e) => {
        e.stopPropagation();
        onPick();
      });
    };
    mkRow(tr("modal.filter.all"), active.size === 0, null, () => {
      V.setCategoryFilter(/* @__PURE__ */ new Set());
      V.renderCalendarGridSafe("filter-modal-all");
      this.close();
    });
    if (hasUntagged) {
      mkRow(tr("modal.filter.untagged"), active.has(""), null, () => {
        const next = new Set(active);
        if (next.has("")) next.delete("");
        else next.add("");
        V.setCategoryFilter(next);
        V.renderCalendarGridSafe("filter-modal-untagged");
        this.renderRows();
      }, true);
    }
    for (const name of cats) {
      const color = resolveCategoryColor(name, V.plugin.settings.categories);
      mkRow(`#${name}`, active.has(name), color, () => {
        const next = new Set(active);
        if (next.has(name)) next.delete(name);
        else next.add(name);
        V.setCategoryFilter(next);
        V.renderCalendarGridSafe("filter-modal-category");
        this.renderRows();
      });
    }
  }
  playEnter(modalEl) {
    if (CF_MOTION_OFF(this.modalEl))
      return null;
    try {
      return CF_KICK(modalEl.animate([
        { opacity: 0, transform: "translateY(-6px) scale(0.96)" },
        { opacity: 1, transform: "none" },
      ], { duration: 160, easing: "cubic-bezier(0.2, 0.8, 0.3, 1)" }));
    } catch {
      return null;
    }
  }
  playLeave(modalEl, container) {
    const bg = container.querySelector(".modal-bg");
    try {
      const a1 = CF_KICK(modalEl.animate([
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "translateY(-5px) scale(0.97)" },
      ], { duration: 150, easing: "ease", fill: "forwards" }));
      if (bg)
        CF_KICK(bg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, easing: "ease", fill: "forwards" }));
      void a1;
    } catch { }
  }
  close() {
    if (this.closing)
      return;
    this.closing = true;
    this.isClosed = true;
    if (CategoryFilterModal.activeInstances)
      CategoryFilterModal.activeInstances.delete(this);
    const container = this.containerEl;
    try {
      if (container && container.isConnected && !CF_MOTION_OFF(this.modalEl)) {
        this.playLeave(this.modalEl, container);
        window.setTimeout(() => {
          try { super.close(); } catch { }
        }, 160);
        return;
      }
    } catch (e) {
      console.error("[monthly-tasks] CategoryFilterModal.close leave animation failed", e);
    }
    super.close();
  }
  onClose() {
    unwatchPopupPosition(this);
    this.contentEl.empty();
    if (CategoryFilterModal.activeInstances && CategoryFilterModal.activeInstances.has(this)) {
      CategoryFilterModal.activeInstances.delete(this);
    }
  }
};

var ViewMenuModal = class extends import_obsidian.Modal {
  constructor(app, view, anchorEl) {
    super(app);
    this.view = view;
    this.anchorEl = anchorEl;
    this.shouldAnimateOpen = false;
  }
  onOpen() {
    if (!ViewMenuModal.activeInstances) ViewMenuModal.activeInstances = /* @__PURE__ */ new Set();
    ViewMenuModal.activeInstances.add(this);
    const { modalEl } = this;
    modalEl.addClass("category-filter-modal", "mt-scope");
    if (this.containerEl) this.containerEl.addClass("mt-modal-host");
    modalEl.addClass("view-menu-modal");
    const sweepChrome = () => {
      if (!this.containerEl) return;
      this.containerEl.querySelectorAll(".modal-header-button, .modal-close-button").forEach((el) => el.remove());
      const header = this.modalEl.querySelector(":scope > .modal-header");
      if (header) header.remove();
    };
    sweepChrome();
    const win = modalEl.ownerDocument.defaultView || window;
    win.requestAnimationFrame(sweepChrome);
    win.setTimeout(sweepChrome, 100);
    this.renderRows();
    this.positionAt(modalEl, true);
    watchPopupPosition(this, () => this.positionAt(modalEl));
    this._enterAnim = this.playEnter(modalEl);
  }
  positionAt(modalEl, prefill = false) {
    const win = modalEl.ownerDocument.defaultView || window;
    if (prefill) {
      const rows = VIEW_MODES.length + 1;
      modalEl.style.minHeight = `${Math.min(8 + 30 + rows * 46, win.innerHeight - 16)}px`;
    }
    const rect = this.anchorEl && this.anchorEl.getBoundingClientRect();
    const render = () => {
      let flipped = false;
      if (!modalEl.isConnected || !rect)
        return;
      const w = modalEl.offsetWidth || 232;
      const h = modalEl.offsetHeight || 200;
      let left = rect.left + rect.width / 2 - w / 2;
      left = Math.max(8, Math.min(left, win.innerWidth - w - 8));
      let top = rect.bottom + 6;
      if (top + h > win.innerHeight - 8) {
        top = Math.max(8, rect.top - h - 6);
        flipped = true;
      }
      modalEl.style.left = `${left}px`;
      modalEl.style.top = `${top}px`;
      modalEl.style.setProperty("--vm-left", `${left}px`);
      modalEl.style.setProperty("--vm-top", `${top}px`);
      modalEl.classList.toggle("cf-flip-up", flipped);
      modalEl.style.minHeight = "";
    };
    render();
    win.requestAnimationFrame(render);
  }
  renderRows() {
    if (this.isClosed) return;
    const V = this.view;
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("category-filter-popup", "view-menu-popup");
    const titleRow = contentEl.createDiv("category-filter-title");
    titleRow.createSpan({ text: tr("view.menu.title") });
    contentEl.createDiv("category-filter-sep");
    const cur = V.plugin.settings.viewMode;
    for (const mode of VIEW_MODES) {
      const row = contentEl.createDiv("category-filter-item vm-row");
      const on = mode === cur;
      if (on)
        row.addClass("selected");
      row.style.setProperty("--mt-cat-color", "var(--primary-500)");
      const iconEl = row.createDiv("vm-icon");
      setSvgIcon(iconEl, AGENDA_TOGGLE_ICONS[mode] || AGENDA_TOGGLE_ICONS.list);
      const textBox = row.createDiv("vm-text");
      textBox.createDiv("vm-name").textContent = viewModeLabel(mode);
      textBox.createDiv("vm-desc").textContent = tr("view.mode.desc." + mode);
      const checkEl = row.createDiv("category-check");
      if (on)
        checkEl.textContent = "✓";
      row.setAttribute("role", "button");
      row.setAttribute("aria-pressed", on ? "true" : "false");
      row.addEventListener("click", (e) => {
        e.stopPropagation();
        this.close();
        V.setViewMode(mode);
      });
    }
  }
  playEnter(modalEl) {
    if (CF_MOTION_OFF(this.modalEl))
      return null;
    try {
      return CF_KICK(modalEl.animate([
        { opacity: 0, transform: "translateY(-6px) scale(0.96)" },
        { opacity: 1, transform: "none" },
      ], { duration: 160, easing: "cubic-bezier(0.2, 0.8, 0.3, 1)" }));
    } catch {
      return null;
    }
  }
  playLeave(modalEl, container) {
    const bg = container.querySelector(".modal-bg");
    try {
      const a1 = CF_KICK(modalEl.animate([
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "translateY(-5px) scale(0.97)" },
      ], { duration: 150, easing: "ease", fill: "forwards" }));
      if (bg)
        CF_KICK(bg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, easing: "ease", fill: "forwards" }));
      void a1;
    } catch { }
  }
  close() {
    if (this.closing)
      return;
    this.closing = true;
    this.isClosed = true;
    if (ViewMenuModal.activeInstances)
      ViewMenuModal.activeInstances.delete(this);
    const container = this.containerEl;
    if (container && container.isConnected && !CF_MOTION_OFF(this.modalEl)) {
      this.playLeave(this.modalEl, container);
      window.setTimeout(() => {
        try { super.close(); } catch { }
      }, 160);
    } else {
      super.close();
    }
  }
  onClose() {
    unwatchPopupPosition(this);
    this.contentEl.empty();
    if (ViewMenuModal.activeInstances && ViewMenuModal.activeInstances.has(this)) {
      ViewMenuModal.activeInstances.delete(this);
    }
  }
};

function watchEditorViewport(host, scroller) {
  const doc = scroller.ownerDocument;
  const win = doc.defaultView || window;
  const viewport = win.visualViewport;
  host.addClass("mt-editor-host");

  const revealField = () => {
    const field = doc.activeElement;
    if (!field || !scroller.contains(field) || !field.matches("input, textarea")) return;
    const area = scroller.getBoundingClientRect();
    const rect = field.getBoundingClientRect();
    if (rect.height > area.height || rect.top < area.top) scroller.scrollTop += rect.top - area.top - 4;
    else if (rect.bottom > area.bottom) scroller.scrollTop += rect.bottom - area.bottom + 4;
  };
  const resize = () => {
    const top = viewport ? viewport.offsetTop : 0;
    const bottom = viewport ? Math.max(0, win.innerHeight - viewport.height - top) : 0;
    host.style.setProperty("--mt-view-top", top + "px");
    host.style.setProperty("--mt-view-bottom", bottom + "px");
    revealField();
  };

  // 部分 WebView 仅更新宿主的 --keyboard-height，只有表单高度会变化。
  const observer = win.ResizeObserver && new win.ResizeObserver(revealField);
  if (observer) observer.observe(scroller);
  scroller.addEventListener("focusin", revealField);
  win.addEventListener("resize", resize);
  if (viewport) {
    viewport.addEventListener("resize", resize);
    viewport.addEventListener("scroll", resize);
  }
  resize();
  return () => {
    if (observer) observer.disconnect();
    scroller.removeEventListener("focusin", revealField);
    win.removeEventListener("resize", resize);
    if (viewport) {
      viewport.removeEventListener("resize", resize);
      viewport.removeEventListener("scroll", resize);
    }
    host.removeClass("mt-editor-host");
    host.style.removeProperty("--mt-view-top");
    host.style.removeProperty("--mt-view-bottom");
  };
}

var CreateTaskModal = class extends import_obsidian.Modal {
  constructor(app, date, onSubmit, plugin, existingTasks = [], editTask = null, prefill = null) {
    super(app);
    this.app = app;
    this.date = date;
    this.datePickerCloseHandler = null;
    this.onSubmit = onSubmit;
    this.plugin = plugin;
    this.existingTasks = existingTasks.map(t => ({ ...t }));
    this.prefillTime = prefill && typeof prefill.time === "string" ? prefill.time : "";
    this.editingTask = this.existingTasks[existingTasks.indexOf(editTask)] || editTask;
    this.deleteChain = Promise.resolve();
  }
  onOpen() {
    const doc = this.modalEl.ownerDocument;
    const win = doc.defaultView || window;
    if (!CreateTaskModal.activeInstances) CreateTaskModal.activeInstances = /* @__PURE__ */ new Set();
    CreateTaskModal.activeInstances.add(this);
    if (!this.previouslyFocused) {
      const ae = doc.activeElement;
      if (ae && ae !== doc.body) this.previouslyFocused = ae;
    }
    this.modalEl.addClass("create-task-modal", "mt-scope");
    if (this.containerEl) this.containerEl.addClass("mt-modal-host");
    if (this.titleEl && this.titleEl.parentElement) this.titleEl.remove();
    if (this.contentEl && this.contentEl.parentElement) this.contentEl.remove();
    const killCloseBtns = () => {
      if (!this.containerEl) return;
      this.containerEl.querySelectorAll(".modal-header-button, .modal-header, .modal-title, .modal-content, .modal-close-button").forEach((el) => el.remove());
    };
    killCloseBtns();
    win.requestAnimationFrame(killCloseBtns);
    win.setTimeout(killCloseBtns, 100);
    win.setTimeout(killCloseBtns, 500);
    let noteHasContent = !!(this.editingTask && this.editingTask.note);
    let noteOpen = noteHasContent;
    let noteText = null;
    let applyNoteOpen = null;
    if (import_obsidian.Platform.isMobile) {
      const grabber = this.modalEl.createDiv("mt-modal-grabber");
      grabber.setAttribute("aria-label", tr("modal.create.dragToClose"));
      grabber.setAttribute("title", tr("modal.create.dragToClose"));
    }
    const body = import_obsidian.Platform.isMobile ? this.modalEl.createDiv("mt-editor-body") : this.modalEl;
    const dateInfoEl = body.createDiv("modal-date-info");
    const weekday = [tr("modal.create.weekday.sun"), tr("modal.create.weekday.mon"), tr("modal.create.weekday.tue"), tr("modal.create.weekday.wed"), tr("modal.create.weekday.thu"), tr("modal.create.weekday.fri"), tr("modal.create.weekday.sat")][this.date.getDay()];
    const holidayInfo = this.plugin.settings.showHoliday && this.plugin.holidayManager.getHolidayInfo(this.date);
    const dateMainEl = dateInfoEl.createDiv("date-main");
    dateMainEl.textContent = tr("modal.create.dateLine", { m: this.date.getMonth() + 1, day: this.date.getDate(), weekday: weekday });
    if (holidayInfo) {
      dateMainEl.createSpan({ text: ` · ${translateHolidayName(holidayInfo.name)}` });
    }
    if (this.existingTasks.length > 0) {
      const existingTasksEl = body.createDiv("modal-existing-tasks");
      const titleRow = existingTasksEl.createDiv("existing-tasks-title-row");
      titleRow.createEl("div", { cls: "existing-tasks-title", text: tr("modal.create.existingCount", { n: this.existingTasks.length }) });
      titleRow.setAttribute("role", "button");
      titleRow.setAttribute("tabindex", "0");
      const toggleEl = titleRow.createSpan({ cls: "existing-tasks-toggle" });
      import_obsidian.setIcon(toggleEl, "chevron-down");
      const toggleTextEl = toggleEl.createSpan({ text: tr("modal.create.expand") });
      const listLimit = this.plugin.settings.tasksPerDayLimit;
      let listOpen = !!this.editingTask || this.existingTasks.length <= listLimit;
      const applyListOpen = () => {
        tasksListEl.style.display = listOpen ? "" : "none";
        toggleEl.toggleClass("is-open", listOpen);
        toggleTextEl.setText(listOpen ? tr("modal.create.collapse") : tr("modal.create.expand"));
        titleRow.setAttribute("aria-expanded", listOpen ? "true" : "false");
      };
      const toggleList = () => {
        listOpen = !listOpen;
        applyListOpen();
      };
      titleRow.addEventListener("click", toggleList);
      titleRow.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleList();
        }
      });
      const tasksListEl = existingTasksEl.createDiv("existing-tasks-list");
      const LIMIT = listLimit;
      let showAll = false;
      const renderTasks = () => {
        tasksListEl.empty();
        const toShow = showAll ? this.existingTasks : this.existingTasks.slice(0, LIMIT);
        toShow.forEach((task) => {
          const taskEl = tasksListEl.createDiv("existing-task-item");
          if (this.editingTask && task === this.editingTask) taskEl.addClass("editing");
          if (task.completed) {
            taskEl.addClass("completed");
            taskEl.toggleClass("completed-strike", !this.plugin.settings.showCompletedStrike);
          }
          if (task.priority > 0) taskEl.addClass(`priority-${task.priority}`);
          const checkboxEl = taskEl.createEl("input", { cls: "task-check-icon", attr: { type: "checkbox", "aria-label": tr("modal.create.toggleComplete") } });
          if (task.completed) checkboxEl.checked = true;
          checkboxEl.addEventListener("change", async () => {
            if (checkboxEl.disabled) return;
            checkboxEl.disabled = true;
            try {
              const ok = await this.plugin.taskParser.toggleTask(task);
              if (!ok) {
                checkboxEl.checked = task.completed;
                new import_obsidian.Notice(tr("modal.create.toggleFail"));
                win.setTimeout(() => renderTasks(), 200);
                return;
              }
              task.completed = !task.completed;
              if (task.rawLine) {
                task.rawLine = task.rawLine.replace(
                  /^(\s*[-*]\s*\[)[ xX](\])/i,
                  `$1${task.completed ? "x" : " "}$2`
                );
              }
              if (task.completed) {
                taskEl.addClass("completed");
                taskEl.toggleClass("completed-strike", !this.plugin.settings.showCompletedStrike);
              } else {
                taskEl.removeClass("completed");
                taskEl.removeClass("completed-strike");
              }
            } finally {
              checkboxEl.disabled = false;
            }
          });
          taskEl.createEl("span", { cls: "task-text", text: task.content });
          if (task.category) {
            const catEl = taskEl.createDiv("task-category");
            catEl.textContent = `#${task.category}`;
            catEl.setAttribute("title", tr("view.cell.category", { category: task.category }));
            const catColor = resolveCategoryColor(task.category, this.plugin.settings.categories);
            catEl.style.setProperty("--mt-cat-color", catColor);
            taskEl.style.setProperty("--mt-cat-color", catColor);
          }
          const actionsEl = taskEl.createDiv("task-item-actions");
          const editBtn = actionsEl.createEl("button", { cls: "task-action-btn task-edit-btn", attr: { title: tr("modal.create.edit"), "aria-label": tr("modal.create.edit") } });
          setSvgIcon(editBtn, ICON_EDIT);
          editBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const anchorStr = task.startDate || task.dueDate;
            if (!anchorStr) {
              new import_obsidian.Notice(tr("modal.create.noDateMark"), 3e3);
              return;
            }
            if (this.editingTask === task) {
              this.switchToTask(null, null);
              return;
            }
            this.switchToTask(task, anchorStr);
          });
          const gotoBtn = actionsEl.createEl("button", { cls: "task-action-btn task-goto-btn", attr: { title: tr("modal.create.goto") } });
          setSvgIcon(gotoBtn, ICON_GOTO);
          gotoBtn.addEventListener("click", async (e) => {
            e.stopPropagation();
            const file = this.app.vault.getAbstractFileByPath(task.filePath);
            if (file) {
              const leaf = this.app.workspace.getLeaf(false);
              await leaf.openFile(file);
              let tries = 10;
              const focusTimer = win.setInterval(() => {
                const view = leaf.view;
                if (view && view.editor && view.containerEl?.isConnected) {
                  win.clearInterval(focusTimer);
                  view.editor.setCursor({ line: task.lineNumber, ch: 0 });
                  view.editor.scrollIntoView({ from: { line: task.lineNumber, ch: 0 }, to: { line: task.lineNumber, ch: 0 } }, true);
                } else if (--tries <= 0) {
                  win.clearInterval(focusTimer);
                }
              }, 100);
            }
            this.close();
          });
          const deleteBtn = actionsEl.createEl("button", { cls: "task-action-btn task-delete-btn", attr: { title: tr("modal.create.delete") } });
          setSvgIcon(deleteBtn, ICON_DELETE);
          deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            if (deleteBtn.disabled) return;
            deleteBtn.disabled = true;
            this.deleteChain = this.deleteChain.then(async () => {
              const deletedLineNumber = task.lineNumber;
              const deletedFilePath = task.filePath;
              const snapshot = this.existingTasks.map(t => ({ ...t }));
              const res = await this.plugin.taskParser.deleteTask(task);
              if (res) {
                taskEl.addClass("task-deleting");
                await new Promise((r) => win.setTimeout(r, 200));
                const idx = this.existingTasks.indexOf(task);
                if (idx > -1) this.existingTasks.splice(idx, 1);
                if (Array.isArray(res.promoted)) {
                  for (const p of res.promoted) {
                    const before = String(p.before).replace(/\s+$/, "");
                    for (const t of this.existingTasks) {
                      if (t.filePath === deletedFilePath && t.lineNumber === p.index &&
                          t.rawLine && t.rawLine.replace(/\s+$/, "") === before) {
                        t.rawLine = p.after;
                      }
                    }
                  }
                }
                const delta = typeof res.delta === "number" ? res.delta : -1;
                if (delta !== 0) {
                  for (const t of this.existingTasks) {
                    if (t.filePath === deletedFilePath && t.lineNumber > deletedLineNumber) {
                      t.lineNumber += delta;
                    }
                  }
                }
                const titleEl2 = titleRow.querySelector(".existing-tasks-title");
                if (titleEl2) titleEl2.textContent = tr("modal.create.existingCount", { n: this.existingTasks.length });
                renderTasks();
                this.plugin.showDeleteUndo(res.undo, doc, () => {
                  if (!this.modalEl?.isConnected) return;
                  this.existingTasks = snapshot;
                  if (titleEl2) titleEl2.textContent = tr("modal.create.existingCount", { n: snapshot.length });
                  renderTasks();
                });
              } else {
                new import_obsidian.Notice(tr("modal.create.deleteFail"), 3e3);
                deleteBtn.disabled = false;
                if (this.modalEl && this.modalEl.isConnected) {
                  win.setTimeout(() => {
                    if (this.modalEl && this.modalEl.isConnected) renderTasks();
                  }, 200);
                }
              }
            }).catch((err) => {
              console.error(tr("error.deleteFail"), err);
              new import_obsidian.Notice(tr("modal.create.deleteFail"), 3e3);
              deleteBtn.disabled = false;
            });
          });
        });
        if (this.existingTasks.length > LIMIT) {
          const moreEl = tasksListEl.createDiv("existing-tasks-more");
          moreEl.setAttribute("aria-expanded", String(showAll));
          moreEl.textContent = showAll ? tr("modal.create.collapse") : tr("modal.create.viewAll", { n: this.existingTasks.length });
          moreEl.addEventListener("click", () => {
            showAll = !showAll;
            renderTasks();
          });
        }
      };
      applyListOpen();
      renderTasks();
    }

    const inputWrapper = body.createDiv("task-input-wrapper");
    const inputEl = inputWrapper.createEl("input", {
      cls: "task-input",
      attr: {
        type: "text",
        placeholder: tr("modal.create.placeholder")
      }
    });
    if (this.editingTask) {
      inputEl.value = this.editingTask.content;
    }
    const noteContainer = body.createDiv("modal-note-container");
    const noteLabelEl = noteContainer.createEl("span", { cls: "note-label", text: tr("modal.create.note") });
    const noteShowBtn = noteContainer.createEl("button", { cls: "note-show-btn", type: "button" });
    noteShowBtn.createSpan({ cls: "note-ghost-text", text: tr("modal.create.noteAdd") });
    noteText = noteContainer.createEl("textarea", {
      cls: "note-textarea",
      attr: { rows: "1", placeholder: tr("modal.create.notePlaceholder"), "aria-label": tr("modal.create.noteAria"), spellcheck: "false" }
    });
    noteText.value = noteHasContent ? this.editingTask.note : "";
    const autosizeNote = () => {
      noteText.style.height = "";
      noteText.style.height = Math.max(noteText.scrollHeight + 2, 36) + "px";
    };
    noteText.addEventListener("input", autosizeNote);
    applyNoteOpen = (focusNote) => {
      noteLabelEl.style.display = noteOpen ? "block" : "none";
      noteText.style.display = noteOpen ? "block" : "none";
      noteShowBtn.style.display = noteOpen ? "none" : "";
      if (noteOpen) {
        autosizeNote();
        if (focusNote) noteText.focus();
        noteText.setSelectionRange(noteText.value.length, noteText.value.length);
      }
    };
    noteShowBtn.addEventListener("click", () => {
      noteOpen = true;
      applyNoteOpen(true);
    });
    applyNoteOpen();
    let startTimeEl = null;
    let endTimeEl = null;
    let syncStartTime = null;
    let syncEndTime = null;
    const prefillTime = !this.editingTask && /^\d{1,2}:\d{2}(?:~\d{1,2}:\d{2})?$/.test(this.prefillTime || "")
      ? this.prefillTime.split("~").map((s) => {
          const [h, m] = s.split(":");
          return `${h.padStart(2, "0")}:${m.padStart(2, "0")}`;
        }).join("~")
      : "";
    const prefillParts = prefillTime ? prefillTime.split("~") : [];
    let isAllDay = this.editingTask ? !this.editingTask.time : (prefillTime ? false : this.plugin.settings.defaultAllDayTask);
    let allDayCheckbox = null;
    let setTimeOpen = null;
    // 默认全天时隐藏整个时间区以缩短手机弹窗，已有时间和三天视图的预填时间除外。
    const renderTimeSection = !!prefillTime || !this.plugin.settings.defaultAllDayTask || this.editingTask && this.editingTask.time;
    if (renderTimeSection) {
      const now = new Date();
      const defaultStartHour = Math.min(now.getMinutes() > 0 ? now.getHours() + 1 : now.getHours(), 23);
      const startPlus4 = defaultStartHour + 4;
      const defaultEndHour = startPlus4 > 23 ? 23 : startPlus4;
      const defaultEndMinute = startPlus4 > 23 ? 59 : 0;
      const defaultStartHourStr = String(defaultStartHour).padStart(2, "0");
      const defaultEndHourStr = String(defaultEndHour).padStart(2, "0");
      const defaultEndMinuteStr = String(defaultEndMinute).padStart(2, "0");
      const timeContainer = body.createDiv("modal-time-container");
      const timeLabelEl = timeContainer.createEl("span", { cls: "time-label", text: tr("modal.create.time") });
      const timeWrapper = timeContainer.createDiv("time-input-wrapper");
      const fmtTimeValue = (v) => {
        if (!v) return "--:--";
        const [h, m] = String(v).split(":");
        const t = new Date();
        t.setHours(Number(h) || 0, Number(m) || 0, 0, 0);
        return t.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      };
      const makeTimeField = (wrapper, initial) => {
        const field = wrapper.createDiv("time-field");
        const input = field.createEl("input", { type: "time", cls: "time-native-input" });
        input.value = initial;
        const valueEl = field.createSpan({ cls: "time-field-value" });
        field.createSpan({ cls: "time-field-chevron" });
        const sync = () => {
          valueEl.textContent = fmtTimeValue(input.value);
        };
        sync();
        input.addEventListener("input", sync);
        input.addEventListener("change", sync);
        return { input, sync };
      };
      const startField = makeTimeField(timeWrapper, prefillParts[0] || `${defaultStartHourStr}:00`);
      startTimeEl = startField.input;
      syncStartTime = startField.sync;
      timeWrapper.createEl("span", { cls: "time-separator", text: tr("modal.create.to") });
      const endField = makeTimeField(timeWrapper, prefillParts[1] || `${defaultEndHourStr}:${defaultEndMinuteStr}`);
      endTimeEl = endField.input;
      syncEndTime = endField.sync;
      const allDayToggle = timeContainer.createDiv("all-day-toggle");
      allDayCheckbox = allDayToggle.createEl("input", { attr: { type: "checkbox", "aria-label": tr("modal.create.allDay") } });
      allDayToggle.createEl("span", { text: tr("modal.create.allDay") });
      allDayToggle.addEventListener("click", (e) => {
        if (e.target === allDayCheckbox || allDayCheckbox.contains(e.target)) return;
        if (e.target.closest(".time-show-btn")) return;
        allDayCheckbox.checked = !allDayCheckbox.checked;
        allDayCheckbox.dispatchEvent(new win.Event("change", { bubbles: true }));
      });
      const showTimeBtn = allDayToggle.createEl("button", { cls: "time-show-btn", type: "button", text: tr("modal.create.setTime") });
      showTimeBtn.style.display = isAllDay ? "" : "none";
      setTimeOpen = () => {
        timeWrapper.style.display = isAllDay ? "none" : "flex";
        timeLabelEl.style.display = isAllDay ? "none" : "block";
        showTimeBtn.style.display = isAllDay ? "" : "none";
      };
      allDayCheckbox.checked = isAllDay;
      allDayCheckbox.addEventListener("change", (e) => {
        isAllDay = e.target.checked;
        startTimeEl.disabled = isAllDay;
        endTimeEl.disabled = isAllDay;
        setTimeOpen();
      });
      showTimeBtn.addEventListener("click", () => {
        allDayCheckbox.checked = false;
        isAllDay = false;
        startTimeEl.disabled = false;
        endTimeEl.disabled = false;
        setTimeOpen();
        startTimeEl.focus();
      });
      setTimeOpen();
    }
    this.timePrefillLost = "";
    if (this.editingTask && startTimeEl && endTimeEl) {
      const tp0 = this.editingTask.time ? String(this.editingTask.time).split("~") : [];
      startTimeEl.value = tp0[0] || startTimeEl.value;
      if (syncStartTime) syncStartTime();
      endTimeEl.value = tp0[1] || "";
      if (syncEndTime) syncEndTime();
      if (this.editingTask.time && !startTimeEl.value && !endTimeEl.value) {
        this.timePrefillLost = String(this.editingTask.time);
      }
      startTimeEl.disabled = isAllDay;
      endTimeEl.disabled = isAllDay;
      if (allDayCheckbox) { allDayCheckbox.checked = isAllDay; if (setTimeOpen) setTimeOpen(); }
    }
    const endDateContainer = body.createDiv("modal-end-date");
    const endDateWrapper = endDateContainer.createDiv("end-date-wrapper");
    let endDate = void 0;
    let isMultiDay = false;
    const multiDayToggle = endDateWrapper.createDiv("multi-day-toggle");
    const multiDayCheckbox = multiDayToggle.createEl("input", { attr: { type: "checkbox", "aria-label": tr("modal.create.multiDay") } });
    multiDayToggle.createEl("span", { text: tr("modal.create.multiDay") });
    multiDayToggle.addEventListener("click", (e) => {
      if (e.target === multiDayCheckbox || multiDayCheckbox.contains(e.target)) return;
      if (e.target.closest(".end-date-trigger")) return;
      multiDayCheckbox.checked = !multiDayCheckbox.checked;
      multiDayCheckbox.dispatchEvent(new win.Event("change", { bubbles: true }));
    });
    const endDateTrigger = endDateWrapper.createEl("div", {
      cls: "end-date-trigger is-disabled",
      text: tr("modal.create.endNeedToggle"),
      attr: { role: "button", "aria-disabled": "true", tabindex: "-1" }
    });
    let pickerYear = this.date.getFullYear();
    let pickerMonth = this.date.getMonth();
    const PICKER_MIN_YEAR = 1900;
    const PICKER_MAX_YEAR = 2100;
    const clampPicker = () => {
      if (pickerYear < PICKER_MIN_YEAR) { pickerYear = PICKER_MIN_YEAR; pickerMonth = 0; }
      else if (pickerYear > PICKER_MAX_YEAR) { pickerYear = PICKER_MAX_YEAR; pickerMonth = 11; }
    };
    clampPicker();
    const formatDisplayDate = (y, m, d) => {
      return tr("modal.create.displayDate", { y: y, m: m + 1, d: d });
    };
    let editRangeInverted = false;
    if (this.editingTask && this.editingTask.startDate && this.editingTask.dueDate) {
      const sDate = dateFromStr(String(this.editingTask.startDate));
      const dDate = dateFromStr(String(this.editingTask.dueDate));
      editRangeInverted = !isNaN(sDate.getTime()) && !isNaN(dDate.getTime()) && dDate < sDate;
    }
    if (editRangeInverted) {
      new import_obsidian.Notice(tr("modal.create.endBeforeStart"), 4e3);
    }
    if (!editRangeInverted && this.editingTask && this.editingTask.startDate && this.editingTask.dueDate && this.editingTask.startDate !== this.editingTask.dueDate) {
      isMultiDay = true;
      endDate = dateFromStr(this.editingTask.dueDate);
      multiDayCheckbox.checked = true;
      endDateTrigger.removeClass("is-disabled");
      endDateTrigger.removeAttribute("aria-disabled");
      endDateTrigger.setAttribute("tabindex", "0");
      const eArr = this.editingTask.dueDate.split("-").map(Number);
      endDateTrigger.textContent = formatDisplayDate(eArr[0], eArr[1] - 1, eArr[2]);
    }
    const updateGrid = (popup) => {
      const existingGrid = popup.querySelector(".date-picker-grid");
      if (existingGrid) existingGrid.remove();
      const grid = popup.createDiv("date-picker-grid");
      const fdow = this.plugin.settings.firstDayOfWeek || 0;
      const firstDay = (new Date(pickerYear, pickerMonth, 1).getDay() - fdow + 7) % 7;
      const daysInMonth = new Date(pickerYear, pickerMonth + 1, 0).getDate();
      const today = new Date();
      const todayStr = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
      for (let i = 0; i < firstDay; i++) grid.createDiv("picker-cell picker-empty");
      for (let d = 1; d <= daysInMonth; d++) {
        const cell = grid.createDiv("picker-cell");
        cell.textContent = String(d);
        const cellKey = `${pickerYear}-${pickerMonth}-${d}`;
        if (cellKey === todayStr) cell.addClass("picker-cell-today");
        cell.addEventListener("click", () => {
          const newEndDate = new Date(pickerYear, pickerMonth, d);
          if (newEndDate < new Date(this.date.getFullYear(), this.date.getMonth(), this.date.getDate())) {
            new import_obsidian.Notice(tr("modal.create.endBeforeStart"), 3e3);
            return;
          }
          endDate = newEndDate;
          endDateTrigger.textContent = formatDisplayDate(pickerYear, pickerMonth, d);
          closeInlineDatePicker(this);
        });
      }
    };
    const syncSelects = (popup) => {
      const yearSelect = popup.querySelector(".picker-select-year");
      const monthSelect = popup.querySelector(".picker-select-month");
      if (yearSelect) {
        const years = Array.from(yearSelect.options).map((o) => parseInt(o.value, 10));
        if (!years.includes(pickerYear)) {
          yearSelect.replaceChildren();
          for (let y = Math.max(PICKER_MIN_YEAR, pickerYear - 1); y <= Math.min(PICKER_MAX_YEAR, pickerYear + 1); y++) {
            const opt = endDateTrigger.ownerDocument.createElement("option");
            opt.value = String(y);
            opt.text = tr("modal.date.yearSuffix", { y: y });
            yearSelect.appendChild(opt);
          }
        }
        Array.from(yearSelect.options).forEach(o => { o.selected = o.value === String(pickerYear); });
      }
      if (monthSelect) {
        Array.from(monthSelect.options).forEach(o => { o.selected = o.value === String(pickerMonth); });
      }
    };
    const buildPopup = () => {
      const popup = doc.body.createDiv("date-picker-popup mt-scope");
      // 浮层打开时临时禁用输入法，避免焦点回到表单时重新弹出键盘。
      [inputEl, noteText].forEach((el) => { if (el) { el.setAttribute("inputmode", "none"); el.addClass("mt-no-focus-fx"); } });
      const reposition = () => {
        if (!popup.isConnected) return;
        const rect = endDateTrigger.getBoundingClientRect();
        const w = popup.offsetWidth || 320;
        const h = popup.offsetHeight || 340;
        let left = import_obsidian.Platform.isPhone
          ? Math.max(8, (win.innerWidth - w) / 2)
          : Math.min(Math.max(8, rect.left), Math.max(8, win.innerWidth - w - 8));
        let top = rect.bottom + 6;
        if (top + h > win.innerHeight - 8) {
          top = Math.max(8, rect.top - h - 6);
        }
        popup.style.left = `${left}px`;
        popup.style.top = `${top}px`;
      };
      reposition();
      watchPopupPosition(this, reposition);
      const killSoftKb = () => {
        try {
          const ae = doc.activeElement;
          if (ae && (ae.tagName === "INPUT" || ae.tagName === "TEXTAREA")) ae.blur();
        } catch { }
      };
      const navRow = popup.createDiv("date-picker-nav");
      const prevBtn = navRow.createEl("button", { cls: "picker-nav-btn", attr: {"aria-label":tr("view.header.prevMonth"),type:"button"} });
      setSvgIcon(prevBtn, ICON_CHEVRON_LEFT);
      const yearSelect = navRow.createEl("select", { cls: "picker-select picker-select-year" });
      const monthSelect = navRow.createEl("select", { cls: "picker-select picker-select-month" });
      const nextBtn = navRow.createEl("button", { cls: "picker-nav-btn", attr: {"aria-label":tr("view.header.nextMonth"),type:"button"} });
      setSvgIcon(nextBtn, ICON_CHEVRON_RIGHT);
      for (let y = Math.max(PICKER_MIN_YEAR, pickerYear - 1); y <= Math.min(PICKER_MAX_YEAR, pickerYear + 1); y++) {
        const opt = yearSelect.createEl("option", { value: String(y), text: tr("modal.date.yearSuffix", { y: y }) });
        if (y === pickerYear) opt.selected = true;
      }
      for (let m = 0; m < 12; m++) {
        const opt = monthSelect.createEl("option", { value: String(m), text: tr("modal.date.monthSuffix", { m: m + 1 }) });
        if (m === pickerMonth) opt.selected = true;
      }
      prevBtn.addEventListener("click", () => {
        pickerMonth--;
        if (pickerMonth < 0) { pickerMonth = 11; pickerYear--; }
        clampPicker();
        syncSelects(popup);
        updateGrid(popup);
        killSoftKb(); win.setTimeout(killSoftKb, 80);
      });
      nextBtn.addEventListener("click", () => {
        pickerMonth++;
        if (pickerMonth > 11) { pickerMonth = 0; pickerYear++; }
        clampPicker();
        syncSelects(popup);
        updateGrid(popup);
        killSoftKb(); win.setTimeout(killSoftKb, 80);
      });
      yearSelect.addEventListener("change", () => {
        pickerYear = parseInt(yearSelect.value, 10);
        clampPicker();
        syncSelects(popup);
        updateGrid(popup);
        killSoftKb(); win.setTimeout(killSoftKb, 80);
      });
      monthSelect.addEventListener("change", () => { pickerMonth = parseInt(monthSelect.value, 10); updateGrid(popup); killSoftKb(); win.setTimeout(killSoftKb, 80); });
      const weekRow = popup.createDiv("date-picker-week");
      const fdowHeader = this.plugin.settings.firstDayOfWeek || 0;
      const weekLabels = weekdayNames();
      weekLabels.slice(fdowHeader).concat(weekLabels.slice(0, fdowHeader)).forEach(d => {
        weekRow.createDiv("picker-week-day").textContent = d;
      });
      updateGrid(popup);
      reposition();
      const closeHandler = (e) => {
        if (!popup.contains(e.target) && !endDateTrigger.contains(e.target)) {
          closeInlineDatePicker(this);
        }
      };
      this.datePickerCloseHandler = closeHandler;
      win.setTimeout(() => {
        if (this.datePickerCloseHandler !== closeHandler) return;
        if (!popup.isConnected) return;
        popup.ownerDocument.addEventListener("click", closeHandler);
      }, 0);
      return popup;
    };
    const renderDatePicker = () => {
      const existing = endDateTrigger.ownerDocument.body.querySelector(":scope > .date-picker-popup");
      if (existing) {
        closeInlineDatePicker(this);
        return;
      }
      buildPopup();
    };
    endDateTrigger.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!isMultiDay) {
        multiDayToggle.addClass("hint-shake");
        win.setTimeout(() => multiDayToggle.removeClass("hint-shake"), 450);
        return;
      }
      renderDatePicker();
    });
    endDateTrigger.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " " && e.key !== "Spacebar") return;
      e.preventDefault();
      e.stopPropagation();
      endDateTrigger.click();
    });
    multiDayCheckbox.addEventListener("change", (e) => {
      isMultiDay = e.target.checked;
      endDateTrigger.toggleClass("is-disabled", !isMultiDay);
      if (isMultiDay) {
        endDateTrigger.removeAttribute("aria-disabled");
        endDateTrigger.setAttribute("tabindex", "0");
        if (!endDate) endDateTrigger.textContent = tr("modal.create.pleaseSelect");
      } else {
        endDateTrigger.setAttribute("aria-disabled", "true");
        endDateTrigger.setAttribute("tabindex", "-1");
        endDateTrigger.textContent = tr("modal.create.endNeedToggle");
      }
      if (!isMultiDay) {
        endDate = void 0;
        closeInlineDatePicker(this);
      }
    });
    const priorityContainer = body.createDiv("modal-priority");
    priorityContainer.createEl("span", { cls: "priority-label", text: tr("modal.create.priority") });
    const priorityGroup = priorityContainer.createDiv("priority-group");
    const priorities = [
      { value: 3, class: "priority-high", label: tr("modal.create.high") },
      { value: 2, class: "priority-medium", label: tr("modal.create.medium") },
      { value: 0, class: "priority-none", label: tr("modal.create.none") }
    ];
    const initialPriority = this.editingTask ? this.editingTask.priority : 0;
    let selectedPriority = initialPriority;
    const priorityWrappers = [];
    priorities.forEach((p, index) => {
      const wrapper = priorityGroup.createDiv("priority-btn-wrapper");
      if (p.value === initialPriority)
        wrapper.addClass("selected");
      const btn = wrapper.createEl("button", {
        cls: `priority-btn ${p.class} ${p.value === initialPriority ? "selected" : ""}`,
        attr: { "aria-label": p.label }
      });
      const label = wrapper.createDiv("priority-btn-text");
      label.textContent = p.label;
      priorityWrappers.push(wrapper);
      wrapper.addEventListener("click", () => {
        selectedPriority = p.value;
        priorityWrappers.forEach((w) => {
          w.removeClass("selected");
          w.querySelector(".priority-btn")?.removeClass("selected");
        });
        wrapper.addClass("selected");
        btn.addClass("selected");
      });
    });
    const categoryContainer = body.createDiv("modal-category");
    categoryContainer.createEl("span", { cls: "category-label", text: tr("modal.create.category") });
    const categoryGroup = categoryContainer.createDiv("category-group");
    let categoryNames = (this.plugin.settings.categories || []).map((c) => c.name);
    if (this.editingTask && this.editingTask.category && categoryNames.indexOf(this.editingTask.category) < 0) {
      categoryNames = categoryNames.concat([this.editingTask.category]);
    }
    const catOptions = [{ value: "", label: tr("modal.filter.untagged") }].concat(categoryNames.map((n) => ({ value: n, label: `#${n}` })));
    let remembered = this.editingTask ? this.editingTask.category || "" : this.plugin.lastCategory || "";
    if (!catOptions.some((o) => o.value === remembered))
      remembered = "";
    let selectedCategory = remembered;
    const categoryChips = [];
    catOptions.forEach((o) => {
      const chip = categoryGroup.createEl("button", { cls: "category-chip", text: o.label, attr: { type: "button", "aria-label": tr("modal.create.categoryAria", { label: o.label }) } });
      const chipDot = chip.createSpan({ cls: "category-chip-dot" });
      if (o.value) {
        chipDot.style.setProperty("--mt-cat-color", resolveCategoryColor(o.value, this.plugin.settings.categories));
      } else {
        chipDot.addClass("category-chip-dot-none");
      }
      if (o.value === selectedCategory)
        chip.addClass("selected");
      categoryChips.push(chip);
      chip.addEventListener("click", () => {
        selectedCategory = o.value;
        categoryChips.forEach((c) => c.removeClass("selected"));
        chip.addClass("selected");
      });
    });
    const foldCategoryGroup = () => {
      const chips = [...categoryGroup.querySelectorAll(".category-chip")];
      if (chips.length < 3) return;
      const rowOf = (el) => Math.round(el.offsetTop / Math.max(el.offsetHeight, 1));
      const rows = new Set(chips.map(rowOf));
      if (rows.size < 3) return;
      const firstRow = chips.filter((c) => rowOf(c) === rowOf(chips[0]));
      const selected = chips.find((c) => c.hasClass("selected"));
      const hidden = chips.filter((c) => firstRow.indexOf(c) < 0 && c !== selected);
      if (!hidden.length) return;
      const toggle = categoryGroup.createEl("button", {
        cls: "category-chip category-more-btn", type: "button",
        attr: { "aria-expanded": "false" }
      });
      let open = false;
      const apply = () => {
        hidden.forEach((c) => { c.style.display = open ? "" : "none"; });
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.textContent = open ? tr("modal.create.collapse") : tr("modal.create.catMore") + " " + hidden.length;
        toggle.toggleClass("is-open", open);
      };
      toggle.addEventListener("click", (e) => {
        e.stopPropagation();
        open = !open;
        apply();
      });
      apply();
    };
    win.requestAnimationFrame(foldCategoryGroup);
    const btnGroup = this.modalEl.createDiv("modal-buttons");
    const cancelBtn = btnGroup.createEl("button", {
      cls: "btn-cancel",
      text: tr("modal.create.cancel")
    });
    cancelBtn.addEventListener("click", () => this.close());
    const confirmBtn = btnGroup.createEl("button", {
      cls: "btn-confirm",
      text: this.editingTask ? tr("modal.create.save") : tr("modal.create.add")
    });
    const submitTask = () => {
      if (submitTask.submitted) return;
      // 提交与 cleanTaskContent 必须剥离相同的元数据字符，避免保存后读不出标题。
      const rawContent = inputEl.value.trim().replace(/[\r\n]+/g, " ").replace(/\s+/g, " ");
      const content = rawContent
        .replace(/[📅🛫⏰⏳🔴🟡🟢✅➕]\s*\d{4}-\d{1,2}-\d{1,2}(?:\s*~\s*\d{4}-\d{1,2}-\d{1,2})?/gu, "")
        .replace(/[📅🛫⏰⏳🔴🟡🟢✅➕]\s*\d{1,2}:\d{1,2}(?:\s*[~～]\s*\d{1,2}:\d{1,2})?/gu, "")
        .replace(/[📅🛫⏰⏳🔴🟡🟢✅➕]/gu, "")
        .replace(/\s+/g, " ")
        .trim();
      const noteOnly = !!this.editingTask && !content && noteText != null && noteText.value !== (this.editingTask.note || "");
      if (!content && !noteOnly) {
        new import_obsidian.Notice(tr("modal.create.empty"), 3e3);
        inputEl.focus();
        return;
      }
      if (content || noteOnly) {
        let time = void 0;
        if (!isAllDay && startTimeEl && endTimeEl) {
          const s = startTimeEl.value;
          const e = endTimeEl.value;
          if (s && e && e <= s) {
            new import_obsidian.Notice(tr("modal.create.endBeforeStartTime"), 3e3);
            return;
          }
          const origTimeStr = this.editingTask && this.editingTask.time ? String(this.editingTask.time) : "";
          const origSinglePoint = /^\d{1,2}:\d{1,2}$/.test(origTimeStr);
          if ((s && !e) || (!s && e)) {
            if (s && !e && origSinglePoint) {
              time = s;
            } else {
              new import_obsidian.Notice(tr("modal.create.fillBoth"), 3e3);
              return;
            }
          } else if (s && e) {
            time = `${s}~${e}`;
          } else if (this.timePrefillLost) {
            time = this.timePrefillLost;
            new import_obsidian.Notice(tr("modal.create.timeInvalidKept", { time: this.timePrefillLost }), 6e3);
          }
        }
        submitTask.submitted = true;
        confirmBtn.disabled = true;
        this.plugin.lastCategory = selectedCategory;
        let submitPromise;
        try {
          submitPromise = Promise.resolve(this.onSubmit(noteOnly ? this.editingTask.content : content, isAllDay, time, selectedPriority, endDate, selectedCategory, this.editingTask, noteText ? noteText.value : ""));
        } catch (err) {
          console.error(tr("error.createFail"), err);
          new import_obsidian.Notice(tr("modal.create.fail"), 3e3);
          submitTask.submitted = false;
          confirmBtn.disabled = false;
          return;
        }
        submitPromise.then(() => {
          this.close();
        }).catch((err) => {
          console.error(tr("error.createFail"), err);
          new import_obsidian.Notice(this.editingTask ? tr("task.conflict") : tr("modal.create.fail"), 3e3);
          submitTask.submitted = false;
          confirmBtn.disabled = false;
        });
      }
    };
    if (import_obsidian.Platform.isMobile) {
      this.stopViewport = watchEditorViewport(this.containerEl, body);
      this._mtEnableSheetDrag(body);
    } else {
      win.setTimeout(() => { if (inputEl.isConnected && !this.modalEl.contains(doc.activeElement)) inputEl.focus(); }, 100);
    }
    confirmBtn.addEventListener("click", submitTask);
    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.isComposing && e.keyCode !== 229) {
        submitTask();
      }
    });
  }

  // 移动端下滑关闭：只从顶部把手或日期标题区起拖，跟手位移并淡化遮罩，超过阈值或快速轻扫松手即关闭，否则回弹；不与正文滚动冲突。
  _mtEnableSheetDrag(body) {
    const modalEl = this.modalEl;
    const win = modalEl.ownerDocument.defaultView || window;
    const handle = modalEl.querySelector(".mt-modal-grabber");
    const dateInfo = body.querySelector(".modal-date-info");
    const zones = [handle, dateInfo].filter(Boolean);
    if (!zones.length) return;
    modalEl.style.removeProperty("transform");
    modalEl.style.removeProperty("transition");
    modalEl.style.removeProperty("opacity");
    const bg = this.bgEl || (this.containerEl ? this.containerEl.querySelector(".modal-bg") : null);
    let sy = 0;
    let st = 0;
    let dy = 0;
    let dragging = false;
    let closing = false;
    const setY = (y, animate) => {
      modalEl.style.transition = animate ? "transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.22s ease-out" : "none";
      modalEl.style.transform = y ? `translateY(${y}px)` : "";
      if (bg) {
        bg.style.transition = animate ? "opacity 0.22s ease-out" : "none";
        bg.style.opacity = y ? String(Math.max(0.35, 1 - y / 400)) : "";
      }
    };
    const onStart = (e) => {
      if (closing || e.touches.length !== 1) return;
      dragging = true;
      dy = 0;
      sy = e.touches[0].clientY;
      st = e.timeStamp || Date.now();
      modalEl.style.transition = "none";
      if (bg) bg.style.transition = "none";
    };
    const onMove = (e) => {
      if (!dragging || closing) return;
      dy = Math.max(0, e.touches[0].clientY - sy);
      setY(dy, false);
      if (e.cancelable) e.preventDefault();
    };
    const springBack = () => {
      if (!dragging || closing) return;
      dragging = false;
      dy = 0;
      setY(0, true);
    };
    const onEnd = (e) => {
      if (!dragging || closing) return;
      dragging = false;
      const dt = Math.max(1, (e.timeStamp || Date.now()) - st);
      const v = dy / dt;
      const threshold = Math.min(160, modalEl.offsetHeight * 0.25);
      if (dy > threshold || (v > 0.5 && dy > 40)) {
        closing = true;
        setY((modalEl.offsetHeight || win.innerHeight) + 40, true);
        modalEl.style.opacity = "0";
        if (bg) bg.style.opacity = "0";
        win.setTimeout(() => this.close(), 200);
      } else {
        setY(0, true);
      }
      dy = 0;
    };
    for (const z of zones) {
      z.addEventListener("touchstart", onStart, { passive: true });
      z.addEventListener("touchmove", onMove, { passive: false });
      z.addEventListener("touchend", onEnd, { passive: true });
      z.addEventListener("touchcancel", springBack, { passive: true });
    }
  }
  switchToTask(task, anchorStr) {
    closeInlineDatePicker(this);
    if (this.stopViewport) this.stopViewport();
    this.editingTask = task;
    if (anchorStr) this.date = dateFromStr(anchorStr);
    this.modalEl.empty();
    this.onOpen();
  }

  onClose() {
    closeInlineDatePicker(this);
    if (this.stopViewport) this.stopViewport();
    this.stopViewport = null;
    if (CreateTaskModal.activeInstances && CreateTaskModal.activeInstances.has(this)) {
      CreateTaskModal.activeInstances.delete(this);
    }
    if (this.previouslyFocused && typeof this.previouslyFocused.focus === "function") {
      try {
        this.previouslyFocused.focus();
      } catch { }
    }
  }
};

var CATEGORY_PALETTE = [
  "#3b82f6",
  "#8b5cf6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#06b6d4",
  "#ec4899",
  "#64748b"
];
function resolveCategoryColor(name, categories) {
  for (const c of categories || []) {
    if (c && c.name === name)
      return c.color;
  }
  let h = 0;
  for (let i = 0; i < name.length; i++) {
    h = (h * 31 + name.charCodeAt(i)) >>> 0;
  }
  return CATEGORY_PALETTE[h % CATEGORY_PALETTE.length];
}
function hexToRgba(hex, alpha) {
  const raw = String(hex || "").replace("#", "");
  const full = raw.length === 3 ? raw.split("").map((c) => c + c).join("") : raw;
  if (!/^[0-9a-f]{6}$/i.test(full)) return `rgba(59, 130, 246, ${alpha})`;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
var DEFAULT_SETTINGS = {
  viewMode: "list",

  language: "auto",
  showCompletedTasks: true,
  showCompletedStrike: true,
  defaultAllDayTask: true,
  firstDayOfWeek: 0,
  showLunar: true,
  showHoliday: true,
  tasksPerDayLimit: 5,
  longPressToAdd: true,
  longPressHintShown: false,
  customTaskFolder: "",
  autoUpdateHolidays: false,
  holidaysData: {},
  taskFilePeriod: "year",
  taskSource: "files",
  categories: [
    { name: "生活", color: "#3b82f6" },
    { name: "学习", color: "#8b5cf6" }
  ]
};

var MonthlyTasksPlugin = class extends import_obsidian.Plugin {
  showDeleteUndo(token, doc, restoreList) {
    if (this.dismissUndo) this.dismissUndo();
    const toast = doc.body.createDiv({ cls: "mt-undo-toast" });
    const dismiss = () => {
      window.clearTimeout(timer);
      toast.remove();
      if (this.dismissUndo === dismiss) this.dismissUndo = null;
    };
    const timer = window.setTimeout(dismiss, 6000);
    this.dismissUndo = dismiss;
    toast.createSpan({ cls: "mt-undo-toast-text", text: tr("task.deletedToast") });
    const btn = toast.createEl("button", { cls: "mt-undo-toast-btn", attr: { type: "button" } });
    btn.textContent = tr("task.undo");
    btn.addEventListener("click", async () => {
      btn.disabled = true;
      const ok = await this.taskParser.undoDelete(token);
      if (ok) restoreList?.();

      dismiss();
      if (!ok) new import_obsidian.Notice(tr("task.undoFail"));
    });
  }

  async onload() {
    this.holidayManager = new HolidayManager();

    this.unloaded = false;
    await this.loadSettings();
    if (this.settings.autoUpdateHolidays && this.settings.showHoliday) {
      (async () => {
        const currentYear = new Date().getFullYear();
        const years = [currentYear - 1, currentYear, currentYear + 1];
        const results = await Promise.all(years.map((y) => this.holidayManager.updateFromNetwork(y)));
        if (this.unloaded) return;
        const anySuccess = results.some((r) => r === true);
        if (anySuccess) {
          const newHolidaysData = { ...this.settings.holidaysData };
          for (let i = 0; i < years.length; i++) {
            if (results[i] !== true) continue;
            const holidays = this.holidayManager.cache.get(years[i]);
            if (holidays) {
              newHolidaysData[years[i]] = holidays;
            }
          }
          this.settings.holidaysData = newHolidaysData;
          await this.saveSettings();
        } else {
          console.warn("monthly-tasks: holiday auto-refresh failed (silent by design)", years.join(","));
        }
      })();
    }
    this.lastCategory = "";
    this.taskParser = new TaskParser(this.app, this);
    this.registerView(
      VIEW_TYPE_MONTHLY,
      (leaf) => new MonthlyView(leaf, this.taskParser, this)
    );
    this.ribbonIconEl = this.addRibbonIcon("calendar", tr("view.header.title"), () => {
      this.activateView();
    });
    this.addCommand({
      id: "open-monthly-view",
      name: tr("cmd.open"),
      callback: () => this.activateView()
    });
    this.addCommand({
      id: "refresh-monthly-view",
      name: tr("cmd.refresh"),
      callback: () => this.refreshView(true)
    });
    this.addCommand({
      id: "toggle-agenda-view",
      name: tr("cmd.toggle"),
      callback: () => this.toggleViewModeFromCommand()
    });
    this.settingTab = new MonthlyTasksSettingTab(this.app, this);
    this.addSettingTab(this.settingTab);
    this.refreshTimer = null;
    this.recentWrites = new Map();
    const debouncedRefresh = () => this.scheduleTaskRefresh(250);
    const changed = file => this.onTaskFileChange(file);

    this.registerEvent(
      this.app.vault.on("modify", (file) => {
        if (file instanceof import_obsidian.TFile && file.extension === "md" && this.isPossibleTaskFile(file)) {
          changed(file);

        }
      })
    );
    this.registerEvent(
      this.app.vault.on("create", (file) => {
        if (file instanceof import_obsidian.TFile && file.extension === "md" && this.isPossibleTaskFile(file)) {
          changed(file);

        } else if (file instanceof import_obsidian.TFolder && this.settingTab) {
          this.settingTab.folderOptionsCache = null;
          this.settingTab.folderOptionsCacheTime = 0;
        }
      })
    );
    this.registerEvent(
      this.app.vault.on("delete", (file) => {
        this.taskParser.invalidateFile(file);
        debouncedRefresh();
      })
    );
    this.registerEvent(
      this.app.vault.on("rename", (file, oldPath) => {
        this.taskParser.invalidateFile(file);
        this.taskParser.invalidateFile({ path: oldPath });
        debouncedRefresh();
      })
    );
    this.registerEvent(
      this.app.metadataCache.on("changed", (file) => {
        if (!(file instanceof import_obsidian.TFile) || file.extension !== "md") return;
        if (this.isPossibleTaskFile(file)) {
          changed(file);

        }
      })
    );
  }
  onunload() {
    this.unloaded = true;
    this.dismissUndo?.();
    window.clearTimeout(this.echoTimer);
    this.recentWrites?.clear();
    if (this.refreshTimer) {
      window.clearTimeout(this.refreshTimer);
      this.refreshTimer = null;
    }
    if (CreateTaskModal.activeInstances && CreateTaskModal.activeInstances.size > 0) {
      const instances = Array.from(CreateTaskModal.activeInstances);
      CreateTaskModal.activeInstances.clear();
      for (const inst of instances) {
        try {
          inst.close();
        } catch { }
      }
    }
    if (CategoryFilterModal.activeInstances && CategoryFilterModal.activeInstances.size > 0) {
      const cfInstances = Array.from(CategoryFilterModal.activeInstances);
      CategoryFilterModal.activeInstances.clear();
      for (const inst of cfInstances) {
        try {
          inst.close();
        } catch { }
      }
    }
    if (DatePickerModal.activeInstances && DatePickerModal.activeInstances.size > 0) {
      const dpInstances = Array.from(DatePickerModal.activeInstances);
      DatePickerModal.activeInstances.clear();
      for (const inst of dpInstances) {
        try {
          inst.close();
        } catch { }
      }
    }
    if (ViewMenuModal.activeInstances && ViewMenuModal.activeInstances.size > 0) {
      const vmInstances = Array.from(ViewMenuModal.activeInstances);
      ViewMenuModal.activeInstances.clear();
      for (const inst of vmInstances) {
        try {
          inst.close();
        } catch { }
      }
    }
    if (this.dismissUndo) this.dismissUndo();
  }
  isPossibleTaskFile(file) {
    if (!file || file.extension !== "md") return false;
    if (this.settings && this.settings.taskSource === "vault") return true;
    return isTaskListFile(file);
  }
  async setLanguage(setting) {
    this.settings.language = setting;
    applyLanguage(setting);
    await this.saveSettings();
    if (this.ribbonIconEl) {
      this.ribbonIconEl.setAttr("title", tr("view.header.title"));
      this.ribbonIconEl.setAttr("aria-label", tr("view.header.title"));
    }
    if (typeof this.removeCommand === "function") {
      this.removeCommand("monthly-tasks:open-monthly-view");
      this.removeCommand("monthly-tasks:refresh-monthly-view");
      this.removeCommand("monthly-tasks:toggle-agenda-view");
    }
    this.addCommand({
      id: "open-monthly-view",
      name: tr("cmd.open"),
      callback: () => this.activateView()
    });
    this.addCommand({
      id: "refresh-monthly-view",
      name: tr("cmd.refresh"),
      callback: () => this.refreshView(true)
    });
    this.addCommand({
      id: "toggle-agenda-view",
      name: tr("cmd.toggle"),
      callback: () => this.toggleViewModeFromCommand()
    });
    this.refreshView();
    if (this.settingTab && this.settingTab.containerEl && this.settingTab.containerEl.childElementCount > 0) {
      if (typeof this.settingTab.update === "function") this.settingTab.update();
      else this.settingTab.display();
    }
  }
  async loadSettings() {
    let loadedData;
    try {
      loadedData = await this.loadData();
    } catch (e) {
      console.error(tr("error.settingsLoad"), e);
      new import_obsidian.Notice(tr("notice.settingsLoadFail"), 5e3);
      loadedData = {};
      this.settingsLoadFailed = true;
    }
    this.settings = Object.assign({}, DEFAULT_SETTINGS, loadedData);
    for (const key of ["showCompletedTasks", "showCompletedStrike", "defaultAllDayTask", "showLunar", "showHoliday", "autoUpdateHolidays", "longPressToAdd", "longPressHintShown"]) {
      if (typeof this.settings[key] !== "boolean") {
        this.settings[key] = DEFAULT_SETTINGS[key];
      }
    }
    this.settings.language = "auto";
    applyLanguage(this.settings.language);
    {
      const allowed = [3, 4, 5, 6, 7, 8, 9, 10, 15];
      const n = this.settings.tasksPerDayLimit;
      if (typeof n !== "number" || !Number.isInteger(n) || !allowed.includes(n)) {
        const d = DEFAULT_SETTINGS.tasksPerDayLimit;
        this.settings.tasksPerDayLimit = allowed.includes(d) ? d : 5;
      }
    }
    if (![0, 1, 6].includes(this.settings.firstDayOfWeek)) {
      this.settings.firstDayOfWeek = 0;
    }
    if (!VIEW_MODES.includes(this.settings.viewMode)) {
      this.settings.viewMode = DEFAULT_SETTINGS.viewMode;
    }
    if (this.settings.taskFilePeriod !== "month") {
      this.settings.taskFilePeriod = "year";
    }
    if (this.settingsLoadFailed || (loadedData && typeof loadedData === "object" && !("taskSource" in loadedData))) {
      this.settings.taskSource = "vault";
    }
    if (this.settings.taskSource !== "vault") {
      this.settings.taskSource = "files";
    }
    if (!Array.isArray(this.settings.categories)) {
      this.settings.categories = DEFAULT_SETTINGS.categories.map((c) => ({ name: c.name, color: c.color }));
    } else {
      const seenNames = /* @__PURE__ */ new Set();
      const validCats = [];
      for (const c of this.settings.categories) {
        if (!c || typeof c !== "object")
          continue;
        const name = typeof c.name === "string" ? c.name.trim() : "";
        if (!name || /\s/.test(name) || /^\d+$/.test(name) || name.includes("#") || seenNames.has(name))
          continue;
        seenNames.add(name);
        const color = CATEGORY_PALETTE.includes(c.color) ? c.color : CATEGORY_PALETTE[(seenNames.size - 1) % CATEGORY_PALETTE.length];
        validCats.push({ name, color });
      }
      this.settings.categories = validCats;
    }
    if (typeof this.settings.customTaskFolder !== "string") {
      this.settings.customTaskFolder = "";
    } else {
      const normalized = this.settings.customTaskFolder.trim().replace(/\/+$/, "");
      const hasDotSegment = normalized.split("/").some((seg) => seg.startsWith("."));
      this.settings.customTaskFolder = normalized && !normalized.includes("\\") && !normalized.startsWith("/") && !hasDotSegment ? normalized : "";
    }
    if (!this.settings.holidaysData || typeof this.settings.holidaysData !== "object" || Array.isArray(this.settings.holidaysData)) {
      this.settings.holidaysData = {};
    } else {
      for (const year of Object.keys(this.settings.holidaysData)) {
        if (!/^\d{4}$/.test(year)) {
          delete this.settings.holidaysData[year];
          console.warn(tr("error.holidaysDataKey", { year: year }));
          continue;
        }
        const holidays = this.settings.holidaysData[year];
        if (!Array.isArray(holidays) || !holidays.every((h) => h && typeof h.date === "string" && typeof h.name === "string" && typeof h.isOff === "boolean" && (h.type === "legal" || h.type === "workday"))) {
          delete this.settings.holidaysData[year];
          console.warn(tr("error.holidaysDataFormat", { year: year }));
        }
      }
    }
    if (this.settings.holidaysData) {
      for (const [year, holidays] of Object.entries(this.settings.holidaysData)) {
        if (!this.holidayManager.cache.has(parseInt(year, 10))) {
          this.holidayManager.cache.set(parseInt(year, 10), holidays);
        }
      }
    }
    await this.loadBuiltinHolidays();
  }
  async loadBuiltinHolidays() {
    let data = BUILTIN_HOLIDAYS;
    let raw = null;
    try {
      raw = await this.app.vault.adapter.read(`${this.manifest.dir}/holidays.json`);
    } catch {
    }
    if (raw !== null) {
      try {
        data = { ...BUILTIN_HOLIDAYS, ...JSON.parse(raw) };
      } catch (e) {
        console.warn(tr("error.builtinHoliday"), e);
      }
    }
    for (const [year, holidays] of Object.entries(data)) {
      const y = parseInt(year, 10);
      if (!Array.isArray(holidays) || !holidays.every((h) => h && typeof h.date === "string" && typeof h.name === "string" && typeof h.isOff === "boolean" && (h.type === "legal" || h.type === "workday"))) {
        console.warn(tr("error.holidaysJsonFormat", { year: year }));
        continue;
      }
      if (!this.holidayManager.cache.has(y)) {
        this.holidayManager.cache.set(y, holidays);
      }
    }
  }
  async saveSettings(storage) {
    this._saveChain = (this._saveChain || Promise.resolve()).then(() => this._saveSettingsNow(storage));
    return this._saveChain;
  }
  async _saveSettingsNow(storage) {
    try {
      if (this.settingsLoadFailed) {
        const preserved = await this._preserveUnreadableDataFile();
        if (!preserved) {
          new import_obsidian.Notice(tr("notice.settingsBackupFail"), 8e3);
          return;
        }
        this.settingsLoadFailed = false;
      }
      await this.saveData(storage ? {...this.settings, ...storage} : this.settings);
      if (storage) Object.assign(this.settings, storage);
      return true;
    } catch (e) {
      console.error(tr("error.settingsSave"), e);
      new import_obsidian.Notice(tr("notice.settingsSaveFail"), 5e3);
    }
  }
  async _preserveUnreadableDataFile() {
    const adapter = this.app.vault.adapter;
    const dir = this.manifest.dir || `${this.app.vault.configDir}/plugins/${this.manifest.id}`;
    const dataPath = `${dir}/data.json`;
    try {
      const raw = await adapter.read(dataPath);
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      await adapter.write(`${dir}/data.corrupt-${stamp}.json`, raw);
      new import_obsidian.Notice(tr("notice.settingsBackup"), 8e3);
      return true;
    } catch (e) {
      try {
        if (!(await adapter.exists(dataPath))) return true;
      } catch {
      }
      console.error(tr("error.settingsLoad"), e);
      return false;
    }
  }
  async activateView() {
    const { workspace } = this.app;
    const existingLeaf = workspace.getLeavesOfType(VIEW_TYPE_MONTHLY)[0];
    if (existingLeaf) {
      workspace.revealLeaf(existingLeaf);
      return;
    }
    let leaf = workspace.getRightLeaf(false);
    if (!leaf) {
      leaf = workspace.getLeaf(true);
    }
    if (leaf) {
      await leaf.setViewState({ type: VIEW_TYPE_MONTHLY });
      workspace.revealLeaf(leaf);
    } else {
      new import_obsidian.Notice(tr("notice.cantOpenView"), 3e3);
    }
  }
  _applyStrikeToViews() {
    const leaves = this.app.workspace.getLeavesOfType(VIEW_TYPE_MONTHLY);
    let modalDone = false;
    for (const leaf of leaves) {
      const view = leaf.view;
      if (view && typeof view._applyStrikeClasses === "function") {
        view._applyStrikeClasses({ modal: !modalDone });
        modalDone = true;
      }
    }
  }

  async toggleViewModeFromCommand() {
    let leaf = this.app.workspace.getLeavesOfType(VIEW_TYPE_MONTHLY)[0];
    if (!leaf) {
      await this.activateView();
      leaf = this.app.workspace.getLeavesOfType(VIEW_TYPE_MONTHLY)[0];
    }
    if (!leaf || !leaf.view || typeof leaf.view.toggleViewMode !== "function") return;
    this.app.workspace.setActiveLeaf(leaf, { focus: true });
    await leaf.view.toggleViewMode();
  }
  async onTaskFileChange(file) {
    if (this.unloaded) return;
    const path = file.path;
    const own = this.recentWrites.get(path);
    if (own && own.expires > Date.now()) {
      // 仅忽略与最近一次写入完全相同的回声。读取失败或记录过期时仍然刷新。
      let text;
      try { text = await this.app.vault.read(file); } catch { /* 下次解析重试 */ }
      if (this.unloaded) return;
      const latest = this.recentWrites.get(path);
      if (latest && (latest !== own || text === own.text)) return;
      this.recentWrites.delete(path);
    }
    this.taskParser.invalidateFile(file);
    this.scheduleTaskRefresh(250);
  }
  onTaskWrite(file, text) {
    if (this.unloaded) return;
    const path = file.path;
    this.recentWrites.set(path, { text, expires: Date.now() + 1800 });
    if (this.recentWrites.size > 12) this.recentWrites.delete(this.recentWrites.keys().next().value);
    window.clearTimeout(this.echoTimer);
    this.echoTimer = window.setTimeout(() => this.recentWrites.clear(), 2000);
    this.scheduleTaskRefresh(65);
  }
  scheduleTaskRefresh(delay) {
    if (this.unloaded) return;
    const due = Date.now() + delay;
    if (this.refreshTimer && this.refreshDue <= due) return;
    window.clearTimeout(this.refreshTimer);
    this.refreshDue = due;
    this.refreshTimer = window.setTimeout(() => {
      this.refreshTimer = null;
      if (this.unloaded) return;
      if (this.settingTab) this.settingTab.folderOptionsCache = null;
      this.taskParser.invalidateCache();
      void this.refreshView(false, true);
    }, delay);
  }
  async refreshView(rebuild = false, incremental = false) {
    const leaves = this.app.workspace.getLeavesOfType(VIEW_TYPE_MONTHLY);
    if (!incremental && !rebuild) this.taskParser.invalidateCache();
    if (rebuild) await this.taskParser.parseAllTasks(true);
    for (const leaf of leaves) {
      const view = leaf.view;
      if (view instanceof MonthlyView) {
        try {
          const ok = incremental ? await view.renderCalendarGridSafe("tasks") : await view.render();
          if (!ok && !view.viewClosed && !incremental) new import_obsidian.Notice(tr("view.cell.loadError"));
        } catch (e) {
          console.error(tr("error.refreshView"), e);
        }
      }
    }
  }
};

var MonthlyTasksSettingTab = class extends import_obsidian.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
    this.folderOptionsCache = null;
    this.folderOptionsCacheTime = 0;
    this.folderOptionsCacheTTL = 3e4;
  }
  // Share the row definitions with Obsidian versions before 1.13.
  display() {
    this.containerEl.empty();
    const render = (def) => {
      if (def.type === "group") {
        const heading = new import_obsidian.Setting(this.containerEl).setName(def.heading);
        if (typeof heading.setHeading === "function") heading.setHeading();
        def.items.forEach(render);
        return;
      }
      const row = new import_obsidian.Setting(this.containerEl).setName(def.name);
      if (def.desc) row.setDesc(def.desc);
      def.render(row);
    };
    this.getSettingDefinitions().forEach(render);
  }
  openDialog(title, build) {
    const modal = new (class extends import_obsidian.Modal {
      close() { if (!this.contentEl.inert) super.close(); }
      onClose() { this.contentEl.empty(); }
    })(this.app);
    modal.titleEl.setText(title);
    modal.contentEl.addClass("mt-config");
    modal.onOpen = () => build(modal.contentEl, () => {
      modal.contentEl.inert = false;
      modal.close();
    });
    modal.open();
  }
  getSettingDefinitions() {
    const plugin = this.plugin;
    const rows = [];
    rows.push({ name: tr("settings.view.name"), desc: tr("settings.view.desc"), render: row => {
        row.addDropdown((dropdown) => {
          for (const m of VIEW_MODES) {
            dropdown.addOption(m, viewModeLabel(m));
          }
          dropdown.setValue(this.plugin.settings.viewMode).onChange(async (value) => {
            const leaves = this.app.workspace.getLeavesOfType(VIEW_TYPE_MONTHLY);
            if (!leaves.length) {
              this.plugin.settings.viewMode = VIEW_MODES.includes(value) ? value : DEFAULT_SETTINGS.viewMode;
              await this.plugin.saveSettings();
              return;
            }
            for (const leaf of leaves) {
              if (leaf.view instanceof MonthlyView) {
                await leaf.view.setViewMode(value);
              }
            }
          });
        });
    }});
    rows.push({ name: tr("settings.showCompleted.name"), desc: tr("settings.showCompleted.desc"), render: row => {
        row.addToggle((toggle) => toggle.setValue(this.plugin.settings.showCompletedTasks).onChange(async (value) => {
          this.plugin.settings.showCompletedTasks = value;
          await this.plugin.saveSettings();
          this.plugin.refreshView();
        }));
    }});
    rows.push({ name: tr("settings.hideStrike.name"), desc: tr("settings.hideStrike.desc"), render: row => {
        row.addToggle((toggle) => toggle.setValue(this.plugin.settings.showCompletedStrike).onChange(async (value) => {
          this.plugin.settings.showCompletedStrike = value;
          await this.plugin.saveSettings();
          this.plugin._applyStrikeToViews();
          await this.plugin.refreshView();
        }));
    }});
    rows.push({ name: tr("settings.showLunar.name"), desc: tr("settings.showLunar.desc"), render: row => {
        row.addToggle((toggle) => toggle.setValue(this.plugin.settings.showLunar).onChange(async (value) => {
          this.plugin.settings.showLunar = value;
          await this.plugin.saveSettings();
          this.plugin.refreshView();
        }));
    }});
    rows.push({ name: tr("settings.showHoliday.name"), desc: tr("settings.showHoliday.desc"), render: row => {
        row.addToggle((toggle) => toggle.setValue(this.plugin.settings.showHoliday).onChange(async (value) => {
          this.plugin.settings.showHoliday = value;
          await this.plugin.saveSettings();
          this.plugin.refreshView();
        }));
    }});
    rows.push({ name: tr("settings.firstDow.name"), desc: tr("settings.firstDow.desc"), render: row => {
        row.addDropdown((dropdown) => dropdown.addOption("0", tr("modal.create.weekday.sun")).addOption("1", tr("modal.create.weekday.mon")).addOption("6", tr("modal.create.weekday.sat")).setValue(String(this.plugin.settings.firstDayOfWeek)).onChange(async (value) => {
          this.plugin.settings.firstDayOfWeek = parseInt(value, 10);
          await this.plugin.saveSettings();
          this.plugin.refreshView();
        }));
    }});
    rows.push({ name: tr("settings.tasksLimit.name"), desc: tr("settings.tasksLimit.desc"), render: row => {
        row.addDropdown((dropdown) => dropdown.addOption("3", "3").addOption("4", "4").addOption("5", "5").addOption("6", "6").addOption("7", "7").addOption("8", "8").addOption("9", "9").addOption("10", "10").addOption("15", "15").setValue(String(this.plugin.settings.tasksPerDayLimit)).onChange(async (value) => {
          this.plugin.settings.tasksPerDayLimit = parseInt(value, 10);
          await this.plugin.saveSettings();
          this.plugin.refreshView();
        }));
    }});
    rows.push({ name: tr("settings.longPressToAdd.name"), desc: tr("settings.longPressToAdd.desc"), render: row => {
        row.addToggle((toggle) => toggle.setValue(this.plugin.settings.longPressToAdd).onChange(async (value) => {
          this.plugin.settings.longPressToAdd = value;
          if (value) {
            this.plugin.settings.longPressHintShown = false;
          }
          await this.plugin.saveSettings();
          this.plugin.refreshView();
        }));
    }});
    rows.push({ name: tr("settings.defaultAllDay.name"), desc: tr("settings.defaultAllDay.desc"), render: row => {
        row.addToggle((toggle) => toggle.setValue(this.plugin.settings.defaultAllDayTask).onChange(async (value) => {
          this.plugin.settings.defaultAllDayTask = value;
          await this.plugin.saveSettings();
          this.plugin.refreshView();
        }));
    }});
    const holidays = [];
    holidays.push({ name: tr("settings.autoHoliday.name"), desc: tr("settings.autoHoliday.desc"), render: row => {
        row.addToggle((toggle) => toggle.setValue(this.plugin.settings.autoUpdateHolidays).onChange(async (value) => {
          this.plugin.settings.autoUpdateHolidays = value;
          await this.plugin.saveSettings();
        }));
    }});
    holidays.push({ name: tr("settings.refreshHoliday.name"), desc: tr("settings.refreshHoliday.desc"), render: row => {
        row.addButton((button) => {
          button.setButtonText(tr("settings.refreshBtn"));
          button.buttonEl.addEventListener("click", async () => {
            const currentYear = new Date().getFullYear();
            const years = [currentYear - 1, currentYear, currentYear + 1];
            button.setDisabled(true);
            button.setButtonText(tr("settings.loading"));
            try {
              const results = await Promise.all(years.map((y) => this.plugin.holidayManager.updateFromNetwork(y)));
              if (results.some((r) => r === true)) {
                const newHolidaysData = { ...this.plugin.settings.holidaysData };
                for (let i = 0; i < years.length; i++) {
                  if (results[i] !== true) continue;
                  const holidays = this.plugin.holidayManager.cache.get(years[i]);
                  if (holidays) {
                    newHolidaysData[years[i]] = holidays;
                  }
                }
                this.plugin.settings.holidaysData = newHolidaysData;
                await this.plugin.saveSettings();
                this.plugin.refreshView();
                const failedCount = results.filter((r) => r !== true).length;
                const hm = this.plugin.holidayManager;
                const noData = years.filter((y, i) => results[i] !== true && hm.emptyYears.has(y));
                const failed = years.filter((y, i) => results[i] !== true && !hm.emptyYears.has(y));
                if (failed.length === 0 && noData.length > 0) {
                  new import_obsidian.Notice(tr("notice.holidayNoData", { years: noData.join("、") }), 4e3);
                } else if (failedCount > 0) {
                  new import_obsidian.Notice(tr("notice.holidayPartial", { ok: results.length - failedCount, total: results.length }), 3e3);
                } else {
                  new import_obsidian.Notice(tr("notice.holidayRefreshed"), 3e3);
                }
              } else {
                const hm = this.plugin.holidayManager;
                const noData = years.filter((y) => hm.emptyYears.has(y));
                if (noData.length === years.length) {
                  new import_obsidian.Notice(tr("notice.holidayNoData", { years: noData.join("、") }), 4e3);
                } else {
                  new import_obsidian.Notice(tr("notice.holidayRefreshFail"), 5e3);
                }
              }
            } catch (e) {
              console.warn(tr("error.refreshHoliday"), e);
              new import_obsidian.Notice(tr("notice.holidayRefreshFail"), 5e3);
            } finally {
              button.setDisabled(false);
              button.setButtonText(tr("settings.refreshBtn"));
            }
          });
        });
    }});
    rows.push({type:"group", heading:tr("settings.section.holiday"), items:holidays});
    const data = [];
    data.push({name:tr("settings.section.category"), render: row => {
      row.addButton(btn => btn.setButtonText(tr("settings.manageNative")).onClick(() =>
        this.openDialog(tr("settings.section.category"), el => this.categories(el))));
    }});
    data.push({name:tr("settings.storageTitle"), render: row => {
      row.settingEl.addClass("mt-destination");
      const refresh = () => row.setDesc(this.destination());
      refresh();
      row.addButton(btn => btn.setButtonText(tr("settings.changeNative")).onClick(() => {
        this.openDialog(tr("settings.storageTitle"), (el,close) => this.storage(el,close,() => {
          close();
          refresh();
        }));
      }));
    }});
    rows.push({type:"group", heading:tr("settings.section.storage"), items:data});
    return rows;
  }
  destination() {
    const s = this.plugin.settings;
    const period = s.taskFilePeriod;
    const file = taskListFileName(getPeriodId(new Date(), period), period, I18N_LANG);
    return tr(s.taskSource === "vault" ? "settings.taskSource.vault" : "settings.taskSource.files") + " · " + (s.customTaskFolder || tr("settings.folder.default")) + "/" + file;
  }
  categories(catEl) {
    new import_obsidian.Setting(catEl).setName(tr("settings.catKnown.name")).setDesc(tr("settings.catKnown.desc"));
    const categoryListEl = catEl.createDiv("mt-category-list");
    const renderCategoryList = () => {
      categoryListEl.empty();
      const cats = this.plugin.settings.categories;
      if (cats.length === 0) {
        categoryListEl.createDiv("setting-item mt-category-empty").textContent = tr("settings.catEmpty");
      }
      cats.forEach((cat, index) => {
        const row = categoryListEl.createDiv("setting-item mt-category-row");
        const dot = row.createDiv("mt-category-dot");
        dot.style.setProperty("--mt-cat-color", cat.color);
        row.createDiv("mt-category-name").textContent = `#${cat.name}`;
        const colorSel = row.createEl("select", { cls: "dropdown mt-category-color", attr: { "aria-label": tr("settings.catColor", { name: cat.name }) } });
        const colorNames = tr("settings.catColorNames").split(",");
        CATEGORY_PALETTE.forEach((c, ci) => {
          const opt = colorSel.createEl("option", { value: c });
          opt.textContent = colorNames[ci] || String(ci + 1);
          if (c === cat.color)
            opt.selected = true;
        });
        colorSel.style.setProperty("--mt-cat-color", cat.color);
        colorSel.addEventListener("change", async () => {
          cat.color = colorSel.value;
          colorSel.style.setProperty("--mt-cat-color", cat.color);
          dot.style.setProperty("--mt-cat-color", cat.color);
          await this.plugin.saveSettings();
          this.plugin.refreshView();
        });
        const actions = row.createDiv("mt-category-actions");
        const upBtn = actions.createEl("button", { cls: "mt-category-btn", text: "↑", attr: { "aria-label": tr("settings.catUp", { name: cat.name }) } });
        upBtn.disabled = index === 0;
        upBtn.addEventListener("click", async () => {
          const arr = this.plugin.settings.categories;
          const tmp = arr[index - 1];
          arr[index - 1] = arr[index];
          arr[index] = tmp;
          await this.plugin.saveSettings();
          renderCategoryList();
        });
        const downBtn = actions.createEl("button", { cls: "mt-category-btn", text: "↓", attr: { "aria-label": tr("settings.catDown", { name: cat.name }) } });
        downBtn.disabled = index === cats.length - 1;
        downBtn.addEventListener("click", async () => {
          const arr = this.plugin.settings.categories;
          const tmp2 = arr[index + 1];
          arr[index + 1] = arr[index];
          arr[index] = tmp2;
          await this.plugin.saveSettings();
          renderCategoryList();
        });
        const delBtn = actions.createEl("button", { cls: "mt-category-btn mt-category-del", text: tr("settings.catDelete"), attr: { "aria-label": tr("settings.catDeleteAria", { name: cat.name }) } });
        delBtn.addEventListener("click", async () => {
          this.plugin.settings.categories.splice(index, 1);
          await this.plugin.saveSettings();
          this.plugin.refreshView();
          renderCategoryList();
        });
      });
      const addRow = categoryListEl.createDiv("setting-item mt-category-row mt-category-add");
      const nameInput = addRow.createEl("input", { cls: "mt-category-input", attr: { type: "text", placeholder: tr("settings.catPlaceholder") } });
      const addBtn = addRow.createEl("button", { cls: "mt-category-btn mt-category-addbtn", text: tr("settings.catAdd") });
      const doAdd = async () => {
        const raw = nameInput.value.trim();
        if (!raw || /\s/.test(raw) || /^\d+$/.test(raw) || raw.includes("#")) {
          new import_obsidian.Notice(tr("notice.catInvalid"), 4e3);
          return;
        }
        if (this.plugin.settings.categories.some((c) => c.name === raw)) {
          new import_obsidian.Notice(tr("notice.catExists", { name: raw }), 3e3);
          return;
        }
        const used = this.plugin.settings.categories.map((c) => c.color);
        const free = CATEGORY_PALETTE.find((c) => !used.includes(c));
        this.plugin.settings.categories.push({ name: raw, color: free || CATEGORY_PALETTE[this.plugin.settings.categories.length % CATEGORY_PALETTE.length] });
        await this.plugin.saveSettings();
        this.plugin.refreshView();
        renderCategoryList();
      };
      addBtn.addEventListener("click", doAdd);
      nameInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.isComposing && e.keyCode !== 229)
          doAdd();
      });
    };
    renderCategoryList();

  }
  storage(fold, close, done) {
    const taskEl = fold;
    this.folderOptionsCache = null;
    const {taskSource,taskFilePeriod,customTaskFolder} = this.plugin.settings;
    const draft = {taskSource,taskFilePeriod,customTaskFolder};
    const valid = dir => !dir || !!this.app.vault.getAbstractFileByPath(dir)?.children;
    const egNow = new Date();
    const egYear = taskListFileName(getPeriodId(egNow, "year"), "year", I18N_LANG);
    const egMonth = taskListFileName(getPeriodId(egNow, "month"), "month", I18N_LANG);
    new import_obsidian.Setting(taskEl).setName(tr("settings.taskSource.name")).setDesc(tr("settings.taskSource.desc")).addDropdown((dropdown) => dropdown.addOption("files", tr("settings.taskSource.files")).addOption("vault", tr("settings.taskSource.vault")).setValue(this.plugin.settings.taskSource).onChange(async (value) => {
      draft.taskSource = value; preview();
    }));
    new import_obsidian.Setting(taskEl).setName(tr("settings.section.archive")).setDesc(tr("settings.archive.desc")).addDropdown((dropdown) => dropdown.addOption("year", tr("settings.archive.year", { file: egYear })).addOption("month", tr("settings.archive.month", { file: egMonth })).setValue(this.plugin.settings.taskFilePeriod).onChange(async (value) => {
      draft.taskFilePeriod = value; preview();
    }));
    const folderOptions = this.getFolderOptions();
    new import_obsidian.Setting(taskEl).setName(tr("settings.section.folder")).setDesc(tr("settings.folder.desc")).addDropdown((dropdown) => {
      dropdown.addOption("", tr("settings.folder.default"));
      for (const [path, name] of Object.entries(folderOptions)) {
        dropdown.addOption(path, name);
      }
      const savedFolder = this.plugin.settings.customTaskFolder;
      if (savedFolder && !(savedFolder in folderOptions)) {
        dropdown.addOption(savedFolder, tr("settings.folder.dead", { folder: savedFolder }));
      }
      dropdown.setValue(savedFolder);
      dropdown.onChange(async (value) => {
        draft.customTaskFolder = value; preview();
      });
    });

    const describe = () => [tr(draft.taskSource === "vault" ? "settings.taskSource.vault" : "settings.taskSource.files"),
      (draft.customTaskFolder || tr("settings.folder.default")) + "/" + (draft.taskFilePeriod === "month" ? egMonth : egYear)].join(" · ");
    const pending = taskEl.createDiv("pref-path");
    const preview = () => pending.setText(tr("settings.pendingPath") + ": " + describe());
    preview();
    const actions = new import_obsidian.Setting(taskEl);
    actions.addButton(b => b.setButtonText(tr("settings.discard")).onClick(close));
    actions.addButton(b => b.setCta().setButtonText(tr("settings.confirmStorage")).onClick(async () => {
      if (taskEl.inert) return;
      taskEl.inert = true;
      const next = {...draft};
      const parser = this.plugin.taskParser;
      try {
        await parser.enqueue(async () => {
          if (!valid(next.customTaskFolder)) {
            new import_obsidian.Notice(tr("settings.folder.dead", {folder: next.customTaskFolder})); return;
          }
          if (!await this.plugin.saveSettings(next)) return;
          parser.taskFileCache.clear();
          parser.invalidateCache();
          done();
          this.plugin.refreshView();
        });
      } finally { taskEl.inert = false; }
    }));
  }
  getFolderOptions() {
    const now = Date.now();
    if (this.folderOptionsCache && now - this.folderOptionsCacheTime < this.folderOptionsCacheTTL) {
      return this.folderOptionsCache;
    }

    const options = {};
    const folders = /* @__PURE__ */ new Set();

    const isHiddenPath = (p) => p.split("/").some((seg) => seg.startsWith("."));
    const files = this.app.vault.getAllLoadedFiles();
    for (const file of files) {
      if (file.children && file.path !== "/" && !isHiddenPath(file.path)) folders.add(file.path);
      if (file.parent) {
        let current = file.parent;
        while (current && current.path !== "/" && !isHiddenPath(current.path)) {
          folders.add(current.path);
          current = current.parent;
        }
      }
    }

    const sortedFolders = Array.from(folders).sort();
    for (const folder of sortedFolders) {
      options[folder] = folder;
    }

    this.folderOptionsCache = options;
    this.folderOptionsCacheTime = now;
    return options;
  }
};
