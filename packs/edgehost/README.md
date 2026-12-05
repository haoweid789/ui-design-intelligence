# Edgehost — Web Edge Cloud (`uikit-edgehost` v2.2.0)

Commercial-grade web deployment and edge functions UI Skill Pack. Pairs cool studio mist grounds (`#f3f7f8`) and generous `1rem` (`16px`) rounded pure white deployment stages (`#ffffff`) with deep teal-slate contrast cards (`#0f2228`), accessible cyan-teal primary pill actions (`#0e7490` with `#ffffff` ink at `5.36:1 AA`), electric teal `#14b8a6` live region beacons, full abyssal-teal Dark mode (`#071317` / `#0f2127` / `#edf7f9` / `#22d3ee` with `#071317` ink at `10.43:1 AAA`), W3C DTCG tokens, CSS v4 `@theme` bridge, design-tool variables JSON, and **7 CSS-variable-first TypeScript templates**.

---

## Installation

### 1. Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md@latest add edgehost --platform all --out .
npm install @phosphor-icons/react
```

### 2. Via shadcn-Compatible Registry CLI
```bash
npx shadcn@latest add https://uikits.tech/r/edgehost.json
```

### 3. Via MCP Server (`@uikits-md/mcp`)
Invoke `get_ui_kit_skill` with `{ "kit": "edgehost" }` or inspect individual artifacts via `get_ui_kit_file` (`kit: "edgehost"`, `path: "tokens.css"`).

---

## Core Palette & Dual-Mode Matrix

| Role | Semantic Token | Light Mode (Default) | Dark Mode (`.dark`) |
| :--- | :--- | :--- | :--- |
| **Studio Canvas** | `--background` / `--eh-bg` | `#f3f7f8` (Cool mist) | `#071317` (Abyssal teal) |
| **Workspace Rail** | `--app-bg` / `--eh-app-bg` | `#eaf2f4` | `#040c0f` |
| **Deployment Stage** | `--surface` / `--card` | `#ffffff` (Pure white) | `#0f2127` (Teal-slate) |
| **Tab Rail / Muted Pill** | `--secondary` / `--muted` | `#e6eff2` | `#162d35` |
| **Contrast Runtime Card** | `--eh-contrast-card` | `#0f2228` (`#edf7f9` ink) | `#0b191e` (`#edf7f9` ink) |
| **Primary Ink** | `--foreground` / `--eh-ink` | `#0f2228` (`16.41:1 AAA`) | `#edf7f9` (`17.29:1 AAA`) |
| **Secondary Body Ink** | `--eh-ink-secondary` | `#334e57` (`8.87:1 AAA`) | `#b8d4dc` (`10.65:1 AAA`) |
| **Muted Telemetry Ink** | `--muted-foreground` | `#4a656e` (`6.22:1 AA+`) | `#8ab0bb` (`7.11:1 AAA`) |
| **Primary Pill Action** | `--primary` / `--accent` | `#0e7490` (`#ffffff` ink, `5.36:1 AA`) | `#22d3ee` (`#071317` ink, `10.43:1 AAA`) |
| **Electric Teal Highlight** | `--highlight` | `#14b8a6` (`#0f2228` ink, `6.59:1 AA+`) | `#2dd4bf` (`#071317` ink) |
| **Electric Cyan Contrast Pill** | `--eh-electric-cyan` | `#22d3ee` (`#071317` ink, `10.43:1 AAA`) | `#22d3ee` (`#071317` ink, `10.43:1 AAA`) |
| **Live / Ready Status** | `--success` | `#047857` (`5.48:1 AA`) | `#34d399` (`8.62:1 AAA`) |
| **Queued / Building** | `--warning` | `#b45309` (`5.02:1 AA`) | `#fbbf24` (`9.93:1 AAA`) |
| **Failed / Rollback** | `--destructive` | `#be123c` (`6.29:1 AA`) | `#fb7185` (`6.16:1 AA+`) |
| **Structural Hairline** | `--border` / `--eh-border` | `#d4e2e6` | `rgba(237, 247, 249, 0.14)` |

- **Typography**: `Plus Jakarta Sans` (`--font-sans` / `--font-display`, weights `400`–`700`, tight negative tracking on display sizes) paired with `JetBrains Mono` (`--font-mono`, strict `tabular-nums` for atomic preview URLs, commit SHAs, PoP region codes, build durations, and P95 latencies).
- **Geometry**: Generous `1rem` (`16px`) default stage/card radius (`geometry: "rounded"` in `lint.json`), `1.5rem` (`24px`) outer showcase stages (`--radius-lg`), `10px` inset metric wells (`--radius-sm`), and `9999px` (`--radius-pill`) pills for every button, tab switcher, and status chip.
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, CSS v4 `@theme`, TypeScript 5+, `@phosphor-icons/react`.

---

## Complete 27-File Pack Inventory (UTF-8 Text Only)

| # | Path | Role |
| :--- | :--- | :--- |
| 1 | `SKILL.md` | Master agent execution protocol, 12-point contract, and Task Routing Table |
| 2 | `README.md` | Package overview, CLI/shadcn install commands, and file directory |
| 3 | `LICENSE.md` | MIT License and commercial usage terms for `uikits.tech` |
| 4 | `NOTICE.md` | Independent brand-safe provenance notice and attribution policy |
| 5 | `CHANGELOG.md` | Commercial v2.2.0 release notes and token/template inventory |
| 6 | `DESIGN.md` | Light & Dark WCAG color matrix, typography hierarchy, elevation, and archetypes |
| 7 | `MOTION.md` | 5 motion profiles, cubic-bezier curves, stagger table, offscreen pause, reduced-motion |
| 8 | `APP_PATTERNS.md` | 11 full-stack screen blueprints (Landing, Workspace, Lists, Detail, Settings, Docs, Pricing, Auth, Forms, States, Footer) |
| 9 | `ASSETS.md` | `@phosphor-icons/react` rules, procedural PoP/dot-grid SVG specs, 6 palette-locked prompts |
| 10 | `ACCESSIBILITY.md` | WCAG 2.2 AA/AAA audit matrix, keyboard map, skip link, focus rings, forced-colors |
| 11 | `CONTENT.md` | Technical cloud voice, microcopy, tabular formatting, empty/error copy |
| 12 | `DATA_VIZ.md` | 5-series `--chart-1..5` telemetry palette, colorblind patterns, sparklines & tables |
| 13 | `EVALS.md` | 100-point rubric and 6 automated & visual agent assertions |
| 14 | `CHECKLIST.md` | Pre-flight release verification gate and Playwright assertion snippet |
| 15 | `tokens.css` | Light + Dark CSS variables (`--eh-*` + semantic bridge), 5 keyframes, reduced-motion, forced-colors |
| 16 | `tokens/tokens.json` | W3C DTCG JSON specification with 71 leaf `$value` tokens |
| 17 | `tokens/tailwind.css` | CSS v4 `@theme` semantic bridge for colors, fonts, radii, easings, and keyframes |
| 18 | `tokens/figma-variables.json` | Dual Light/Dark design-tool variables collection (`schemaVersion: "1.0.0"`, 22 variables) |
| 19 | `lint.json` | Anti-vibecode CLI lint rules (`rounded`, banned classes, 10 required tokens, Phosphor icons) |
| 20 | `meta.json` | Registry descriptor (`id: "edgehost"`, `version: "2.2.0"`, `radius: "1rem"`, 27 files) |
| 21 | `templates/EdgeDeployShell.tsx` | Sticky frosted deploy chrome shell, pill nav, PoP beacon, `⌘K` button, accessible mobile dialog |
| 22 | `templates/AtomicPreviewList.tsx` | Interactive atomic deployment stage with env tabs, live deploy progress sweep, URL copy, promote/rollback |
| 23 | `templates/EdgeFunctionInspector.tsx` | Deep teal-slate contrast inspector with PoP region selector, P95 telemetry, sparkline, live edge invocation |
| 24 | `templates/CommandPalette.tsx` | Keyboard-navigable `⌘K` edge command dialog (`↑`/`↓`/`Enter`/`Esc` with nested stopPropagation) |
| 25 | `templates/StatusBadge.tsx` | Semantic deployment status pill (`ready`, `building`, `queued`, `failed`, `preview`, `neutral`) |
| 26 | `templates/ScrollReveal.tsx` | No-JS safe compositor reveal with mount check, reduced-motion guard, and passive scroll fallback |
| 27 | `templates/Sparkline.tsx` | Accessible semantic SVG sparkline (`role="img"`) bound to `--chart-1..4` telemetry series |

---

## Quick Verification

```bash
npx uikits-md check edgehost --dir .
./node_modules/.bin/tsc --noEmit
```
