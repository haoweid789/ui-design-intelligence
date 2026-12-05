# Ratewise — Finance Compare (`uikit-ratewise` v2.2.0)

Commercial-grade personal finance, high-yield savings, and mortgage APR comparison UI Skill Pack. Anchors editorial rate hubs, side-by-side institution comparison matrices, interactive compound yield calculators, and transparent partner disclosures on a crisp pure-white canvas (`#ffffff`) punctuated by deep spruce-green hero bands (`#0c6b48` with `#ffffff` ink, `6.34:1 AA+`), calm mint-wash highlight panels (`#eef6f2`), deep spruce ink (`#102820`, `15.53:1 AAA`), pale-lime expert callouts (`#e8f8c2`), crisp `4px` rectilinear controls, full Spruce-Dark mode (`#0b1411` / `#13221d` / `#edf7f2` / `#34d399`) parity, W3C DTCG tokens, CSS v4 `@theme` bridge, design variables JSON, and **7 CSS-variable-first TypeScript templates**.

---

## Installation

### 1. Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md@latest add ratewise --platform all --out .
npm install @phosphor-icons/react
```

### 2. Via shadcn-Compatible Registry CLI
```bash
npx shadcn@latest add https://uikits.tech/r/ratewise.json
```

### 3. Via MCP Server (`@uikits-md/mcp`)
Invoke `get_ui_kit_skill` with `{ "kitId": "ratewise" }`, fetch artifacts via `get_ui_kit_file` (`kitId: "ratewise"`, `path: "tokens.css"`), and validate builds with `run_ui_check`.

---

## Core Dual-Mode Color Matrix

| Role | Semantic Token | Editorial Light (Default) | Spruce Dark (`.dark`) |
| :--- | :--- | :--- | :--- |
| **Page Canvas** | `--background` / `--rw-bg` | `#ffffff` (Pure white) | `#0b1411` (Spruce black) |
| **Mint-Wash Band** | `--surface` / `--rw-surface` | `#eef6f2` (Mint wash) | `#13221d` (Spruce slate) |
| **Product Card** | `--card` / `--rw-surface-card` | `#ffffff` | `#13221d` |
| **Primary Ink** | `--foreground` / `--rw-ink` | `#102820` (`15.53:1 AAA`) | `#edf7f2` (`16.72:1 AAA`) |
| **Muted Metadata** | `--muted-foreground` | `#3f584f` (`7.52:1 AAA`) | `#96b4a8` (`8.51:1 AAA`) |
| **Spruce Primary CTA** | `--primary` | `#0c6b48` (`#ffffff` ink, `6.34:1 AA+`) | `#34d399` (`#0b1411` ink, `10.64:1 AAA`) |
| **Yield Highlight** | `--highlight` | `#10b981` | `#a3e635` (`#0b1411` ink) |
| **Pale-Lime Advisory** | `--rw-lime-panel` | `#e8f8c2` (`#102820` ink, `13.5:1 AAA`) | `#1b2d1b` |
| **Reference Inline Link** | `--rw-link-blue` | `#0b5cad` (`6.81:1 AA+`) | `#60a5fa` (`7.28:1 AAA`) |
| **Hairline Border** | `--border` / `--rw-border` | `#d6e5de` | `#213930` |

- **Typography**: `Space Grotesk` (`--font-display`, weights `500, 600, 700`) for decisive geometric headings and headline APY/APR stats; `Inter` (`--font-sans`, weights `300, 400, 500, 600, 700`) for airy editorial prose contrasted against bold UI labels; `JetBrains Mono` (`--font-mono`, strict `tabular-nums`) for every APY/APR percentage, fee schedule, and compound interest projection.
- **Geometry**: Crisp `0.25rem` (`4px`) rectilinear buttons and controls paired with `8px` hairline-ruled product cards and `12px` mint wash panels (`geometry: "rounded"` in `lint.json`).
- **Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, CSS v4 `@theme`, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack Inventory (27 UTF-8 Files)

| # | File | Purpose |
| :---: | :--- | :--- |
| 1 | `SKILL.md` | Master execution protocol, 12 mandatory rules, task routing & blueprints |
| 2 | `README.md` | Package overview, installation methods, dual-mode matrix & file index |
| 3 | `LICENSE.md` | MIT commercial license for `uikits.tech` |
| 4 | `NOTICE.md` | Independent brand-safe provenance & usage notice |
| 5 | `CHANGELOG.md` | Commercial v2.2.0 release notes |
| 6 | `DESIGN.md` | Complete Light & Dark token tables, verified WCAG 2.2 ratios & Hero Card spec |
| 7 | `MOTION.md` | Easing curves, 5 motion profiles, stagger budgets, offscreen pause & No-JS safety |
| 8 | `APP_PATTERNS.md` | 11 full-stack screen blueprints (Landing through Compare, Guides, Settings & Docs) |
| 9 | `ASSETS.md` | `@phosphor-icons/react` rules, Anti-Cartoon-SVG mandate & 6 studio prompts |
| 10 | `ACCESSIBILITY.md` | WCAG 2.2 AA contrast audit, keyboard map, skip link & forced-colors spec |
| 11 | `CONTENT.md` | Voice, tabular APY/APR formatting, partner disclosures & empty/error microcopy |
| 12 | `DATA_VIZ.md` | 5-series `--chart-1..5` colorblind-safe yield telemetry & sparkline specs |
| 13 | `EVALS.md` | 100-point rubric & 6 automated/visual acceptance assertions |
| 14 | `CHECKLIST.md` | Pre-flight QA gate & automated DOM verification snippet |
| 15 | `tokens.css` | Light + Dark `--rw-*` & semantic bridge, 6 `@keyframes`, reduced-motion & forced-colors |
| 16 | `tokens/tokens.json` | 80 leaf `$value` W3C DTCG design tokens |
| 17 | `tokens/tailwind.css` | CSS v4 `@theme` semantic & animation token bridge |
| 18 | `tokens/figma-variables.json` | 22 dual-mode (`Light`, `Dark`) design variables JSON (`schemaVersion: 1.0.0`) |
| 19 | `lint.json` | Automated `uikits-md check` geometry, gradient, placeholder & icon rules |
| 20 | `meta.json` | Registry descriptor (`id: ratewise`, `version: 2.2.0`, 27 UTF-8 files) |
| 21 | `templates/ComparePortalShell.tsx` | Pure-white editorial portal shell, category rail, mobile drawer & skip link |
| 22 | `templates/AprComparisonMatrix.tsx` | Side-by-side hairline-ruled APR/APY matrix with live sorting & pin comparison |
| 23 | `templates/YieldEstimatorCard.tsx` | Interactive deposit/term yield calculator with national benchmark spread bars |
| 24 | `templates/CommandPalette.tsx` | Global `⌘K` rate & guide lookup modal with nested `Escape` & focus restore |
| 25 | `templates/StatusBadge.tsx` | Editorial award `StatusBadge` + tabular `RateHighlightCard` KPI tile |
| 26 | `templates/ScrollReveal.tsx` | Viewport-checked, No-JS & reduced-motion safe progressive reveal wrapper |
| 27 | `templates/Sparkline.tsx` | 5-series semantic SVG rate benchmark sparkline with `sr-only` data table |

---

## Quick Verification

```bash
npx uikits-md check ratewise --dir .
./node_modules/.bin/tsc --noEmit
```
