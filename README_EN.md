# Monthly Tasks

Plan dated Markdown tasks in a month, week or three-day timeline. Edits go back to the source note.

[简体中文](./README.md) · [Installation](#installation) · [Privacy and permissions](#privacy-and-permissions) · [Report an issue](https://github.com/duany2026/obsidian-monthly-tasks/issues)

Requires Obsidian 0.15.0 or later on desktop or mobile. The interface follows Obsidian and supports English, Simplified Chinese and Traditional Chinese.

## Get started

1. Open the calendar from the ribbon. Choose a month or week layout, or the three-day timeline.
2. Click a day on desktop or long-press an empty cell on mobile. Enter a task, set dates and optional times, then confirm. Use a trailing tag for the category filter.
3. In the timeline, drag empty space to draft a block, the block to move it, or its edges to resize in 15-minute steps. Untimed tasks appear in the all-day strip.

## Files and editing

**Task source controls discovery, not write access.** Task-list files only is the default for new users. Entire vault also includes dated checklists from ordinary notes. In both modes, checking, editing and deleting change the source note. Deletion can be undone for six seconds if the source has not changed.

In plugin settings, open **Data and storage → Change**, choose a folder and a yearly or monthly archive period, then save.

- The folder is a preference for new files. An existing task file for the same period in another folder takes precedence.
- The period applies to new tasks only. Changing either setting leaves existing files in place and older tasks visible.

English archives use `Tasks/Tasks YYYY.md` or `Tasks/Tasks YYYY-MM.md`. Chinese archive names are recognized too.

```markdown
- [ ] Finish report 📅 2026-04-22
- [x] 已Finish report 📅 2026-04-21
- [ ] Conference 🛫 2026-04-22 📅 2026-04-25
- [ ] Meeting ⏰ 09:00~12:00 📅 2026-04-22
- [ ] Urgent task 🔴 📅 2026-04-22
- [ ] Tagged task 📅 2026-04-22 #home
```

When moving a top-level archive task between periods, clearly indented child lists can move with it without changing child dates. Edit ambiguous structures manually. If a move is uncertain, check both files before retrying.

## Installation

In Settings → Community plugins → Browse, search for **Monthly Tasks**, install and enable it.

For manual installation, download `main.js`, `manifest.json` and `styles.css` from [Releases](https://github.com/duany2026/obsidian-monthly-tasks/releases/latest). Place them directly in `.obsidian/plugins/monthly-tasks/` inside your vault. Restart Obsidian and enable **Monthly Tasks**. Back up notes and settings first. For manual upgrades, disable the plugin, replace only those three files and keep `data.json`.

## Privacy and permissions

Network requests are used only for statutory holiday and make-up workday data. Viewing an uncached year with holidays enabled, refreshing manually or opting into startup prefetch can trigger requests. Startup prefetch is off by default. The plugin tries [holiday-cn](https://github.com/NateScarlet/holiday-cn) via `cdn.jsdelivr.net`, `fastly.jsdelivr.net`, `gcore.jsdelivr.net` and `raw.githubusercontent.com`, then `timor.tech` as a fallback. The URL includes the year, not note contents, vault paths or preferences. Servers receive ordinary request metadata such as IP addresses. Disable holiday display and startup refresh and avoid manual refresh to prevent these requests. Offline calendars use cached data or the bundled 2022–2026 data.

No payment, account, ads or telemetry. Open source under the [MIT license](./LICENSE) by [duany](https://github.com/duany2026).

[Release history](https://github.com/duany2026/obsidian-monthly-tasks/releases)
