# Catalog — Component Workshop (`uikit-catalog` v2.2.0)

Interactive UI component workshop and cross-platform preview deck crafted for design-system sandboxes, live prop control docks, multi-device web/mobile viewport simulators, visual regression dashboards, and developer documentation portals.

Features midnight-navy `#0f1422` canvases, `#171e30` toolbar chrome, `#f4f6fc` ink, coral-pink `#f43f8e` highlight pins (`#db2777` primary fills with `#ffffff` ink at `4.60:1` WCAG AA), electric cyan `#38bdf8` active story links, crisp white Light catalog mode (`#ffffff` stage / `#f5f7fb` sidebar / `#111827` ink / `#be185d` accent), 6 compositor-only `@keyframes`, W3C DTCG tokens, CSS v4 `@theme` bridge, design variables JSON, and **7 CSS-variable-first React/TSX templates**.

---

## Installation

### 1. Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md add catalog --platform all --out .
npm install @phosphor-icons/react
```

### 2. Via shadcn CLI Registry
```bash
npx shadcn@latest add https://uikits.tech/r/catalog.json
```

### 3. Via MCP Server (`uikits-md`)
Ask your coding agent to invoke:
- `get_ui_kit_skill({ id: "catalog" })` — loads `SKILL.md` master execution protocol
- `get_ui_kit_file({ id: "catalog", file: "tokens.css" })` — retrieves dual-mode tokens & workshop keyframes
- `run_ui_check({ kit: "catalog", dir: "." })` — runs the automated anti-vibecode gate

---

## Dual-Mode Color Palette

| Role | Semantic Token | Midnight Dark (Default) | White Catalog Light |
| :--- | :--- | :--- | :--- |
| **Canvas / Stage Ground** | `--background` | `#0f1422` | `#ffffff` |
| **App / Sidebar Chrome** | `--app-bg` / `--ct-sidebar-bg` | `#0b101c` / `#131a2b` | `#f5f7fb` |
| **Toolbars & Cards** | `--surface` / `--card` | `#171e30` | `#ffffff` |
| **Elevated Trays** | `--secondary` / `--ct-surface-elevated` | `#1f2840` | `#eef2f9` |
| **Primary Ink** | `--foreground` | `#f4f6fc` | `#111827` |
| **Muted Metadata** | `--muted-foreground` | `#9aa7c7` | `#4b5563` |
| **Primary CTA Fill** | `--primary` (white ink) | `#db2777` (`4.60:1` AA) | `#be185d` (`6.04:1` AA+) |
| **Coral Highlight Pin** | `--ct-coral` / `--chart-1` | `#f43f8e` | `#be185d` |
| **Active Story Cyan** | `--ct-cyan` / `--chart-2` | `#38bdf8` | `#0369a1` |
| **Passing Check Emerald** | `--ct-emerald` / `--chart-3` | `#34d399` | `#047857` |
| **Visual Diff Amber** | `--ct-amber` / `--chart-4` | `#fbbf24` | `#b45309` |
| **Addon Layer Violet** | `--ct-violet` / `--chart-5` | `#a78bfa` | `#6d28d9` |

---

## Quick Setup

1. **Stack**: React 18+/19+, Next.js 14+/16+ (App Router), CSS v4 `@theme`, TypeScript 5+.
2. **Fonts**: Load `Space_Grotesk` (`--font-space-grotesk`), `Inter` (`--font-inter`), and `JetBrains_Mono` (`--font-jetbrains-mono`) in `src/app/layout.tsx`.
3. **Tokens**: Import `tokens.css` (and optionally `tokens/tailwind.css`) in `src/app/globals.css`.
4. **Verify**: Run `npx uikits-md check catalog --dir .` before shipping.

---

## Complete 27-File Pack Inventory

| # | File | Purpose |
| :---: | :--- | :--- |
| 1 | `SKILL.md` | Master v2.2.0 execution protocol, 12 mandatory rules, task routing, and blueprints |
| 2 | `README.md` | Pack overview, CLI + shadcn install, palette matrix, and 27-file table |
| 3 | `LICENSE.md` | MIT License for `uikits.tech` and commercial deployment terms |
| 4 | `NOTICE.md` | Independent brand-safe provenance and IP hygiene notice |
| 5 | `CHANGELOG.md` | Commercial v2.2.0 release notes |
| 6 | `DESIGN.md` | Light/Dark WCAG AA/AAA matrices, typography scale, surfaces, shadows, Do/Don't |
| 7 | `MOTION.md` | Workshop bezier physics, durations, stagger matrix, 6 `@keyframes`, offscreen pause |
| 8 | `APP_PATTERNS.md` | 11 full screens (Landing, Workspace, List/Diffs, Detail, Settings, Docs, Pricing, Auth, Form, States, Footer) |
| 9 | `ASSETS.md` | `@phosphor-icons/react` rules, procedural SVG/Canvas stage guide, 6 palette-locked image prompts |
| 10 | `ACCESSIBILITY.md` | WCAG 2.2 AA contrast audit, keyboard shortcut map, skip link, focus rings, forced-colors |
| 11 | `CONTENT.md` | Engineering workshop voice, microcopy, `tabular-nums` dimensions, empty & error states |
| 12 | `DATA_VIZ.md` | 5-series `--chart-1..5`, colorblind-safe patterns, sparklines, and coverage tables |
| 13 | `EVALS.md` | 100-point rubric and 6 automated & visual agent assertions |
| 14 | `CHECKLIST.md` | Binary pre-flight QA gate and Playwright verification snippet |
| 15 | `tokens.css` | Dual-mode Light/Dark `--ct-*` + semantic CSS tokens, helpers, and 6 `@keyframes` |
| 16 | `tokens/tokens.json` | W3C DTCG JSON containing 75 typed leaf `$value` tokens |
| 17 | `tokens/tailwind.css` | CSS v4 `@theme` semantic bridge for colors, fonts, radii, and workshop easing |
| 18 | `tokens/figma-variables.json` | Design Variables JSON (`schemaVersion: 1.0.0`, Light & Dark modes, 22 typed variables) |
| 19 | `lint.json` | Anti-vibecode lint rules (`rounded`, required tokens, banned classes, icon enforcement) |
| 20 | `meta.json` | Registry manifest with palette, typography, motion profile, and exact 27 UTF-8 files |
| 21 | `templates/WorkshopShell.tsx` | Responsive workshop shell with skip link, collapsible story-tree, mobile drawer, theme toggle |
| 22 | `templates/ComponentPropStage.tsx` | Live dot-grid preview stage with reactive prop controls, action log, a11y audit, and JSX code tab |
| 23 | `templates/ViewportDeviceFrame.tsx` | Cross-platform preview simulator (`Mobile`/`Tablet`/`Desktop`/`Fluid`), orientation, zoom & grid |
| 24 | `templates/CommandPalette.tsx` | Accessible `⌘ K` story/viewport/addon palette with arrow navigation and two-stage `Escape` |
| 25 | `templates/StatusBadge.tsx` | Workshop `StatusBadge` (`passed`, `coral`, `cyan`, `diff`, `failed`, `neutral`) + `WorkshopMetricTile` |
| 26 | `templates/ScrollReveal.tsx` | Viewport-checked, `html.js-ready`, reduced-motion & No-JS safe progressive reveal wrapper |
| 27 | `templates/Sparkline.tsx` | Multi-series SVG coverage/bundle sparkline with `aria-label` and `sr-only` summary table |
