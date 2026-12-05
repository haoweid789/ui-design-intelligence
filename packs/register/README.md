# Register — Point of Sale (`uikit-register` v2.2.0)

Commercial-grade omni-commerce and merchant point-of-sale UI Skill Pack. Pairs editorial `Cormorant Garamond` display typography with crisp `Plus Jakarta Sans` UI chrome, tabular `JetBrains Mono` register figures, pure gallery-white (`#ffffff`) and neutral studio (`#f5f5f5`) surfaces, single-accent Register Cobalt pill CTAs (`#005ad9` with `#ffffff` ink, `6.06:1 AA+`), deep obsidian (`#0d0d0f`) footer anchors, complete Obsidian Dark mode (`#0e0e10` / `#18181c` / `#f5f5f7` / `#2563eb`) parity, W3C DTCG tokens, CSS v4 `@theme` bridge, design variables JSON, and **7 CSS-variable-first TypeScript templates**.

---

## Installation

### 1. Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md@latest add register --platform all --out .
npm install @phosphor-icons/react
```

### 2. Via shadcn-Compatible Registry CLI
```bash
npx shadcn@latest add https://uikits.tech/r/register.json
```

### 3. Via MCP Server (`@uikits-md/mcp`)
Invoke `get_ui_kit_skill` with `{ "kitId": "register" }`, fetch artifacts via `get_ui_kit_file` (`kitId: "register"`, `path: "tokens.css"`), and validate builds with `run_ui_check`.

---

## Core Dual-Mode Color Matrix

| Role | Semantic Token | Gallery Light (Default) | Obsidian Dark (`.dark`) |
| :--- | :--- | :--- | :--- |
| **Gallery Canvas** | `--background` / `--rg-bg` | `#ffffff` (Pure white) | `#0e0e10` (Counter obsidian) |
| **Workspace Rail** | `--app-bg` / `--rg-app-bg` | `#f5f5f5` | `#141418` |
| **Studio Card Surface** | `--surface` / `--rg-surface` | `#f5f5f5` | `#18181c` |
| **Elevated Card / Sheet** | `--card` / `--rg-surface-raised` | `#ffffff` | `#18181c` |
| **Primary Ink** | `--foreground` / `--rg-ink` | `#121212` (`18.73:1 AAA`) | `#f5f5f7` (`17.71:1 AAA`) |
| **Muted Labels** | `--muted-foreground` | `#595959` (`7.00:1 AAA`) | `#a0a0ad` (`7.46:1 AAA`) |
| **Register Cobalt Pill** | `--primary` | `#005ad9` (`#ffffff` ink, `6.06:1 AA+`) | `#2563eb` (`#ffffff` ink, `5.17:1 AA`) |
| **Accent & Featured Rim** | `--accent` | `#005ad9` | `#3b82f6` (`5.24:1 AA`) |
| **Companion Dark Pill** | `--highlight` | `#121212` (`#ffffff` ink, `18.73:1 AAA`) | `#f5f5f7` (`#0e0e10` ink, `17.71:1 AAA`) |
| **Approved Payment** | `--success` | `#007a33` (`5.48:1 AA`) | `#22c55e` (`7.77:1 AAA`) |
| **Pending Tip / Alert** | `--warning` | `#a65600` (`5.31:1 AA`) | `#f59e0b` (`8.24:1 AAA`) |
| **Refund / Void Alert** | `--destructive` | `#c4142c` (`6.03:1 AA`) | `#f87171` (`6.40:1 AA`) |
| **Hairline Border** | `--border` / `--rg-border` | `#d9d9d9` | `#2a2a33` |

- **Typography**: `Cormorant Garamond` (`--font-display`, weights `400, 500, 600`) for editorial display headings (`>= 36px`); `Plus Jakarta Sans` (`--font-sans`) for crisp POS item tiles, body prose, and pill buttons; `JetBrains Mono` (`--font-mono`, strict `tabular-nums`) for live register totals, SKUs, receipt serials, and card-present fee rates.
- **Geometry**: `0.75rem` (`12px`) default module cards, `20px` pricing tier sheets, full-pill (`9999px`) primary CTAs, and `5px` (`0.3125rem`) cobalt-outlined secondary controls (`geometry: "rounded"` in `lint.json`).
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
| 6 | `DESIGN.md` | Complete Light & Dark token tables, verified WCAG 2.2 ratios & type scale |
| 7 | `MOTION.md` | Easing curves, 5 motion profiles, stagger budgets, offscreen pause & No-JS safety |
| 8 | `APP_PATTERNS.md` | 11 full-stack screen blueprints (Landing through Terminal, Sales, Settings & Footer) |
| 9 | `ASSETS.md` | `@phosphor-icons/react` rules, anti-clipart mandate & 6 studio image prompts |
| 10 | `ACCESSIBILITY.md` | WCAG 2.2 AA contrast audit, keyboard map, skip link & forced-colors spec |
| 11 | `CONTENT.md` | Voice, tabular currency/tax formatting & empty/error microcopy |
| 12 | `DATA_VIZ.md` | 5-series `--chart-1..5` colorblind-safe commerce telemetry & sparkline specs |
| 13 | `EVALS.md` | 100-point rubric & 6 automated/visual acceptance assertions |
| 14 | `CHECKLIST.md` | Pre-flight QA gate & automated DOM verification snippet |
| 15 | `tokens.css` | Light + Dark `--rg-*` & semantic bridge, 6 `@keyframes`, reduced-motion & forced-colors |
| 16 | `tokens/tokens.json` | 84 leaf `$value` W3C DTCG design tokens |
| 17 | `tokens/tailwind.css` | CSS v4 `@theme` semantic & animation token bridge |
| 18 | `tokens/figma-variables.json` | 22 dual-mode (`Light`, `Dark`) design variables JSON (`schemaVersion: 1.0.0`) |
| 19 | `lint.json` | Automated `uikits-md check` geometry, gradient, placeholder & icon rules |
| 20 | `meta.json` | Registry descriptor (`id: register`, `version: 2.2.0`, 27 UTF-8 files) |
| 21 | `templates/PosCommerceShell.tsx` | Merchant console shell, location selector, mobile drawer & skip link |
| 22 | `templates/RegisterKeypadPanel.tsx` | Live item library + custom numeric keypad, tip presets & receipt generator |
| 23 | `templates/HardwareBundleGrid.tsx` | Countertop hardware bundle & transparent card-rate comparison matrix |
| 24 | `templates/CommandPalette.tsx` | Global `⌘K` merchant action palette with nested `Escape` & focus restore |
| 25 | `templates/StatusBadge.tsx` | Semantic payment `StatusBadge` + tabular `RegisterMetricCard` KPI tile |
| 26 | `templates/ScrollReveal.tsx` | Viewport-checked, No-JS & reduced-motion safe progressive reveal wrapper |
| 27 | `templates/Sparkline.tsx` | 5-series semantic SVG sales sparkline with `sr-only` data summary table |

---

## Quick Verification

```bash
npx uikits-md check register --dir .
./node_modules/.bin/tsc --noEmit
```
