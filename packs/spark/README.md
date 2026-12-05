# Spark — Build Framework (`uikit-spark` v2.2.0)

Commercial-grade frontend build-tool and full-stack web framework UI Skill Pack. Pairs dark `#101116` hairline-ruled cells, `#181a22` stepped panels, crosshair intersection ticks, Mint Emerald (`#34d399` with `#071c14` AAA ink) primary actions, Electric Violet (`#8b5cf6`) secondary highlights, live HMR benchmark race bars, `Plus Jakarta Sans` + `JetBrains Mono` typography, warm Editorial Paper (`#fafaf8` / `#ffffff` / `#059669`) light mode with `Georgia` serif documentation bands, W3C DTCG tokens, CSS v4 `@theme` bridge, design-tool variables (`tokens/figma-variables.json`), and 7 CSS-variable-first TypeScript templates.

---

## Installation

### 1. `uikits-md` CLI (Recommended)
```bash
npx uikits-md@latest add spark --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn-Compatible Registry CLI
```bash
npx shadcn@latest add https://uikits.tech/r/spark.json
```

### 3. MCP Server Integration (`@uikits-md/mcp`)
Invoke `get_ui_kit_skill` with `{ "id": "spark" }` or retrieve any individual token or template file via `get_ui_kit_file` (`id: "spark"`, `file: "tokens.css"`).

---

## Core Palette & Typography

| Role | Semantic Token | Dark Mode (Default) | Light Mode (`.light`) |
| :--- | :--- | :--- | :--- |
| **Ruled Canvas** | `--background` | `#101116` | `#fafaf8` (Editorial paper) |
| **Shell Backdrop** | `--app-bg` | `#0b0c10` | `#f2f2ee` |
| **Cell Surface** | `--surface` / `--card` | `#181a22` | `#ffffff` |
| **Raised Popover** | `--popover` | `#20232e` | `#ffffff` |
| **Muted / Code** | `--muted` | `#1d202a` | `#eceee9` |
| **Primary Ink** | `--foreground` | `#f3f4f8` (`17.15:1` AAA) | `#16181d` (`16.99:1` AAA) |
| **Muted Metadata** | `--muted-foreground` | `#9499ad` (`6.13:1` AA on surface) | `#585e6e` (`6.20:1` AA) |
| **Primary Mint CTA** | `--primary` / `--accent` | `#34d399` (`#071c14` ink, `9.22:1` AAA) | `#047857` / `#059669` (`#ffffff` ink, `5.48:1` AA) |
| **Violet Highlight** | `--highlight` | `#8b5cf6` (`#a78bfa` text, `6.38:1` AA) | `#6d28d9` (`6.80:1` AA on paper) |
| **Warning Amber** | `--warning` | `#fbbf24` (`10.40:1` AAA) | `#b45309` (`5.02:1` AA) |
| **Build Fault Coral** | `--destructive` | `#f87171` (`6.28:1` AA) | `#b91c1c` (`6.47:1` AA) |
| **Cell Hairline** | `--border` | `rgba(243, 244, 248, 0.10)` | `rgba(22, 24, 29, 0.11)` |

- **Typography**: `Plus Jakarta Sans` (`--font-display` / `--font-sans`, tight negative display tracking), `JetBrains Mono` (`--font-mono`, CLI tabs, config blocks, uppercase eyebrows, and strict `tabular-nums` benchmarks), and `Georgia` (`--font-serif`) for editorial documentation callouts and release essays.
- **Geometry**: Calibrated `0.5rem` (`8px`) rounded geometry (`geometry: "rounded"` in `lint.json`), `0px` flush ruled grid bands, `4px` inline code and `<kbd>` chips.
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, CSS v4 `@theme`, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack Inventory (27 UTF-8 Files)

| # | File | Role |
| :--- | :--- | :--- |
| 1 | `SKILL.md` | Master v2.2.0 execution protocol, 12 contracts, task routing table, and blueprints |
| 2 | `README.md` | Pack overview, CLI + registry + MCP install commands, palette table, and 27-file inventory |
| 3 | `LICENSE.md` | MIT License and commercial usage terms for `uikits.tech` |
| 4 | `NOTICE.md` | Brand-safety, original provenance, and synthetic entity disclosure |
| 5 | `CHANGELOG.md` | v2.2.0 commercial release notes |
| 6 | `DESIGN.md` | Dual Dark/Light color matrix with WCAG AA/AAA ratios, type scale, surfaces, and card archetypes |
| 7 | `MOTION.md` | Empirically calibrated cubic-bezier curves, durations, stagger matrix, 6 keyframes, and motion guards |
| 8 | `APP_PATTERNS.md` | 11 full-workflow screen blueprints anchored on a build framework and docs portal |
| 9 | `ASSETS.md` | Exclusive `@phosphor-icons/react` rules, procedural SVG schematics, and 6 palette-locked image prompts |
| 10 | `ACCESSIBILITY.md` | WCAG 2.2 AA/AAA contrast audit, keyboard map, skip link, focus rings, and forced-colors spec |
| 11 | `CONTENT.md` | Developer-tool voice, CLI microcopy, tabular metrics, and 4-state copy guidelines |
| 12 | `DATA_VIZ.md` | Dual-mode 5-series `--chart-1..5`, colorblind-safe patterns, sparklines, and benchmark tables |
| 13 | `EVALS.md` | 100-point commercial acceptance rubric and 6 automated & visual verification scenarios |
| 14 | `CHECKLIST.md` | Pre-flight verification gate before shipping |
| 15 | `tokens.css` | Dual Dark/Light `--sp-*` + semantic CSS variables, ruled cells, 6 keyframes, and media guards |
| 16 | `tokens/tokens.json` | W3C DTCG token specification (75 leaf `$value` tokens) |
| 17 | `tokens/tailwind.css` | CSS v4 `@theme` semantic and easing bridge |
| 18 | `tokens/figma-variables.json` | Dual-mode (`Light`, `Dark`) design-tool variable exchange schema (21 variables) |
| 19 | `lint.json` | Rounded geometry anti-vibecode rules (`geometry: "rounded"`, required tokens, banned classes) |
| 20 | `meta.json` | Registry metadata, palette, typography, accessibility summary, and exact 27-file manifest |
| 21 | `templates/FrameworkDocsShell.tsx` | Three-column docs and framework shell with skip link, collapsible sidebar, mobile drawer, theme switch, and `⌘K` trigger |
| 22 | `templates/HmrBenchmarkPanel.tsx` | Interactive HMR & build latency comparator with scenario tabs, replay trigger, animated `.sp-hmr-bar` races, and `tabular-nums` speedup badges |
| 23 | `templates/ModuleGraphGrid.tsx` | Filterable, searchable plugin and module graph grid in hairline-ruled cells with live dependency inspector and copyable install command |
| 24 | `templates/CommandPalette.tsx` | Keyboard-first `⌘K` / `Ctrl+K` docs, config, and CLI command palette with `ArrowUp`/`ArrowDown`/`Enter`, nested `Escape`, and focus restore |
| 25 | `templates/StatusBadge.tsx` | Calibrated pill/chip status badge pairing explicit semantic text with mint, violet, amber, sky, or coral indicators |
| 26 | `templates/ScrollReveal.tsx` | Compositor-only `.sp-reveal` progressive reveal with immediate mount check, IO fallback, and reduced-motion safety |
| 27 | `templates/Sparkline.tsx` | Accessible SVG build-latency sparkline driven by `--chart-1` / `--chart-2` with threshold baseline and live endpoint dot |

---

## Quick Verification

```bash
npx uikits-md check spark --dir .
npx tsc --noEmit
npm run build
```
