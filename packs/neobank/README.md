# Neobank — Metal Banking (`uikit-neobank` v2.2.0)

Commercial-grade dark multi-currency digital banking and metal card UI Skill Pack. Anchors banking cockpits, brushed metallic card stages, live USD/EUR/GBP/JPY interbank FX converters, cross-border transfer ledgers, and Metal subscription tiers on a midnight-slate canvas (`#0b0d12`) with frosted elevated tiles (`#151923`), ice-white ink (`#f5f7fb`, `18.12:1 AAA`), tightly tracked `Plus Jakarta Sans` headings, disciplined royal-cobalt pill CTAs (`#2563eb` with `#ffffff` ink, `5.17:1 AA`), yield emerald signals (`#10b981`, `8.18:1 AAA`), full Gallery-White Light mode (`#f5f7fa` / `#ffffff` / `#0e1118` / `#1d4ed8`) parity, W3C DTCG tokens, CSS v4 `@theme` bridge, design variables JSON, and **7 CSS-variable-first TypeScript templates**.

---

## Installation

### 1. Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md@latest add neobank --platform all --out .
npm install @phosphor-icons/react
```

### 2. Via shadcn-Compatible Registry CLI
```bash
npx shadcn@latest add https://uikits.tech/r/neobank.json
```

### 3. Via MCP Server (`@uikits-md/mcp`)
Invoke `get_ui_kit_skill` with `{ "kitId": "neobank" }`, fetch artifacts via `get_ui_kit_file` (`kitId: "neobank"`, `path: "tokens.css"`), and validate builds with `run_ui_check`.

---

## Core Dual-Mode Color Matrix

| Role | Semantic Token | Midnight Dark (Default) | Gallery Light (`.light`) |
| :--- | :--- | :--- | :--- |
| **Cockpit Canvas** | `--background` / `--nb-bg` | `#0b0d12` (Midnight slate) | `#f5f7fa` (Gallery white) |
| **Rail & Receipt Deck** | `--app-bg` / `--nb-app-bg` | `#07090d` | `#eaeff6` |
| **Tile & Card Surface** | `--surface` / `--card` | `#151923` | `#ffffff` |
| **Primary Ink** | `--foreground` / `--nb-ink` | `#f5f7fb` (`18.12:1 AAA`) | `#0e1118` (`17.52:1 AAA`) |
| **Muted Metadata** | `--muted-foreground` | `#98a3ba` (`7.45:1 AAA`) | `#4a5568` (`7.03:1 AAA`) |
| **Royal-Cobalt Primary** | `--primary` | `#2563eb` (`#ffffff` ink, `5.17:1 AA`) | `#1d4ed8` (`#ffffff` ink, `6.70:1 AA+`) |
| **Cobalt Accent Ring** | `--accent` | `#3b82f6` | `#1d4ed8` |
| **Yield Emerald** | `--highlight` / `--success` | `#10b981` (`8.18:1 AAA` on dark) | `#047857` (`5.48:1 AA` on white) |
| **Frozen / Pending Amber** | `--warning` | `#f59e0b` | `#b45309` |
| **Declined / Alert Rose** | `--destructive` | `#fb7185` (`#0b0d12` ink) | `#be123c` (`#ffffff` ink) |
| **Structural Hairline** | `--border` / `--nb-border` | `#23293a` | `#d7dfec` |

- **Typography**: `Plus Jakarta Sans` (`--font-display` / `--font-sans`, weights `400, 500, 600, 700, 800`) for tight geometric fintech display headlines and clean UI controls; `JetBrains Mono` (`--font-mono`, strict `tabular-nums`) for multi-currency balances, interbank FX rates, card digits, IBANs, and fee spreads.
- **Geometry**: Refined `0.75rem` (`12px`) rounded cards and inputs paired with sharp `9999px` full-pill action buttons and tabs (`geometry: "rounded"` in `lint.json`), plus `1.25rem` (`20px`) brushed-metal card showcase geometry.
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
| 6 | `DESIGN.md` | Complete Dark & Light token tables, verified WCAG 2.2 ratios & Hero Card spec |
| 7 | `MOTION.md` | Easing curves, 5 motion profiles, stagger budgets, offscreen pause & No-JS safety |
| 8 | `APP_PATTERNS.md` | 11 full-stack screen blueprints (Landing through Vaults, Transfers, Settings & Docs) |
| 9 | `ASSETS.md` | `@phosphor-icons/react` rules, Anti-Cartoon-SVG mandate & 6 studio prompts |
| 10 | `ACCESSIBILITY.md` | WCAG 2.2 AA contrast audit, keyboard map, skip link & forced-colors spec |
| 11 | `CONTENT.md` | Voice, tabular currency/FX formatting & empty/error microcopy |
| 12 | `DATA_VIZ.md` | 5-series `--chart-1..5` colorblind-safe banking telemetry & sparkline specs |
| 13 | `EVALS.md` | 100-point rubric & 6 automated/visual acceptance assertions |
| 14 | `CHECKLIST.md` | Pre-flight QA gate & automated DOM verification snippet |
| 15 | `tokens.css` | Dark + Light `--nb-*` & semantic bridge, 6 `@keyframes`, reduced-motion & forced-colors |
| 16 | `tokens/tokens.json` | 80 leaf `$value` W3C DTCG design tokens |
| 17 | `tokens/tailwind.css` | CSS v4 `@theme` semantic & animation token bridge |
| 18 | `tokens/figma-variables.json` | 22 dual-mode (`Light`, `Dark`) design variables JSON (`schemaVersion: 1.0.0`) |
| 19 | `lint.json` | Automated `uikits-md check` geometry, gradient, placeholder & icon rules |
| 20 | `meta.json` | Registry descriptor (`id: neobank`, `version: 2.2.0`, 27 UTF-8 files) |
| 21 | `templates/NeobankAppShell.tsx` | Midnight-slate cockpit shell, home currency switcher, mobile drawer & skip link |
| 22 | `templates/FxRateConverterCard.tsx` | Live USD/EUR/GBP/JPY interbank converter, currency swap & spread breakdown |
| 23 | `templates/MetalCardShowcase.tsx` | Brushed metallic card finish selector, shimmer sweep, Freeze toggle & security locks |
| 24 | `templates/CommandPalette.tsx` | Global `⌘K` banking command modal with nested `Escape` & focus restore |
| 25 | `templates/StatusBadge.tsx` | Transfer/card `StatusBadge` + tabular `BalanceMetricCard` KPI tile |
| 26 | `templates/ScrollReveal.tsx` | Viewport-checked, No-JS & reduced-motion safe progressive reveal wrapper |
| 27 | `templates/Sparkline.tsx` | 5-series semantic SVG banking telemetry sparkline with `sr-only` data table |

---

## Quick Verification

```bash
npx uikits-md check neobank --dir .
./node_modules/.bin/tsc --noEmit
```
