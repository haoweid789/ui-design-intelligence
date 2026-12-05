# Searchly — Search API (`uikit-searchly` v2.2.0)

Commercial-grade hosted instant search and AI discovery API UI Skill Pack. Anchors search consoles, hybrid vector playgrounds, relevance tuners, developer API portals, and SaaS pricing calculators on a midnight-navy canvas (`#0a1026`) with stepped navy panels (`#131c3d`), ice-white ink (`#f1f5ff`), tightly tracked `Space Grotesk` headings, disciplined electric-blue CTAs (`#2563eb` with `#ffffff` ink, `5.17:1 AA`), cyan sub-10ms latency telemetry (`#38bdf8`, `8.79:1 AAA`), full Cloud-White Light mode (`#f7f9fc` / `#ffffff` / `#0f172a` / `#1d4ed8`) parity, W3C DTCG tokens, CSS v4 `@theme` bridge, design variables JSON, and **7 CSS-variable-first TypeScript templates**.

---

## Installation

### 1. Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md@latest add searchly --platform all --out .
npm install @phosphor-icons/react
```

### 2. Via shadcn-Compatible Registry CLI
```bash
npx shadcn@latest add https://uikits.tech/r/searchly.json
```

### 3. Via MCP Server (`@uikits-md/mcp`)
Invoke `get_ui_kit_skill` with `{ "kitId": "searchly" }`, fetch artifacts via `get_ui_kit_file` (`kitId: "searchly"`, `path: "tokens.css"`), and validate builds with `run_ui_check`.

---

## Core Dual-Mode Color Matrix

| Role | Semantic Token | Midnight Dark (Default) | Cloud Light (`.light`) |
| :--- | :--- | :--- | :--- |
| **Stage Canvas** | `--background` / `--sr-bg` | `#0a1026` (Midnight navy) | `#f7f9fc` (Cloud white) |
| **Sidebar & Code Deck** | `--app-bg` / `--sr-app-bg` | `#070c1e` | `#eef2f8` |
| **Panel & Card Surface** | `--surface` / `--card` | `#131c3d` | `#ffffff` |
| **Primary Ink** | `--foreground` / `--sr-ink` | `#f1f5ff` (`17.26:1 AAA`) | `#0f172a` (`16.93:1 AAA`) |
| **Muted Telemetry** | `--muted-foreground` | `#94a3c8` (`6.61:1 AA`) | `#475569` (`7.58:1 AAA`) |
| **Electric-Blue Primary** | `--primary` | `#2563eb` (`#ffffff` ink, `5.17:1 AA`) | `#1d4ed8` (`#ffffff` ink, `6.70:1 AA+`) |
| **Accent & Score Bar** | `--accent` | `#3b82f6` | `#1d4ed8` |
| **Latency Highlight** | `--highlight` | `#38bdf8` (`8.79:1 AAA`) | `#0369a1` (`5.93:1 AA`) |
| **Indexed Healthy** | `--success` | `#34d399` | `#047857` |
| **Reindexing Warning** | `--warning` | `#fbbf24` | `#b45309` |
| **Query Error** | `--destructive` | `#fb7185` (`#0a1026` ink) | `#be123c` (`#ffffff` ink) |
| **Panel Hairline** | `--border` / `--sr-border` | `#1e2c5c` | `#d8e0ef` |

- **Typography**: `Space Grotesk` (`--font-display`, weights `300, 500, 600, 700`) for tightly tracked headings; `Inter` (`--font-sans`) for crisp body prose and hit snippets; `JetBrains Mono` (`--font-mono`, strict `tabular-nums`) for sub-10ms latency gauges, relevance scores, JSON responses, and API keys.
- **Geometry**: Disciplined `0.5rem` (`8px`) rounded geometry across buttons, hit cards, ranking panels, and pricing stages (`geometry: "rounded"` in `lint.json`), reserving full-pill geometry (`9999px`) strictly for `.sr-search-pill` inputs and latency tracks.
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
| 6 | `DESIGN.md` | Complete Dark & Light token tables, verified WCAG 2.2 ratios & type scale |
| 7 | `MOTION.md` | Easing curves, 5 motion profiles, stagger budgets, offscreen pause & No-JS safety |
| 8 | `APP_PATTERNS.md` | 11 full-stack screen blueprints (Landing through Settings, Docs, Pricing & Footer) |
| 9 | `ASSETS.md` | `@phosphor-icons/react` rules, procedural SVG/Canvas rules & 6 image prompts |
| 10 | `ACCESSIBILITY.md` | WCAG 2.2 AA contrast audit, keyboard map, skip link & forced-colors spec |
| 11 | `CONTENT.md` | Voice, tabular latency/score formatting & empty/error microcopy |
| 12 | `DATA_VIZ.md` | 5-series `--chart-1..5` colorblind-safe telemetry palette & sparkline specs |
| 13 | `EVALS.md` | 100-point rubric & 6 automated/visual acceptance assertions |
| 14 | `CHECKLIST.md` | Pre-flight QA gate & automated DOM verification snippet |
| 15 | `tokens.css` | Dark + Light `--sr-*` & semantic bridge, 6 `@keyframes`, reduced-motion & forced-colors |
| 16 | `tokens/tokens.json` | 81 leaf `$value` W3C DTCG design tokens |
| 17 | `tokens/tailwind.css` | CSS v4 `@theme` semantic & animation token bridge |
| 18 | `tokens/figma-variables.json` | 22 dual-mode (`Light`, `Dark`) design variables JSON (`schemaVersion: 1.0.0`) |
| 19 | `lint.json` | Automated `uikits-md check` geometry, gradient, placeholder & icon rules |
| 20 | `meta.json` | Registry descriptor (`id: searchly`, `version: 2.2.0`, 27 UTF-8 files) |
| 21 | `templates/SearchPlatformShell.tsx` | Midnight-navy console shell, index switcher, mobile drawer & skip link |
| 22 | `templates/InstantSearchPlayground.tsx` | Hybrid/Keyword/Vector search pill, latency gauge, facet chips & JSON view |
| 23 | `templates/RelevanceRankingPanel.tsx` | Keyboard-reorderable tie-breaking criteria, weight sliders & live score preview |
| 24 | `templates/CommandPalette.tsx` | Global `⌘K` search command modal with nested `Escape` & focus restore |
| 25 | `templates/StatusBadge.tsx` | Cluster/index `StatusBadge` + sub-10ms `LatencyGaugeCard` KPI tile |
| 26 | `templates/ScrollReveal.tsx` | Viewport-checked, No-JS & reduced-motion safe progressive reveal wrapper |
| 27 | `templates/Sparkline.tsx` | 5-series semantic SVG telemetry sparkline with `sr-only` data table |

---

## Quick Verification

```bash
npx uikits-md check searchly --dir .
./node_modules/.bin/tsc --noEmit
```
