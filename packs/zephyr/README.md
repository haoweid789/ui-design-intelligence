# Zephyr — Inference Cloud (`uikit-zephyr` v2.2.0)

Commercial-grade stark monochrome and blueprint-grid GPU inference cloud UI Skill Pack. Engineered for serverless LLM inference APIs, bare-metal GPU cluster schedulers, real-time `tok/s` & `TTFT` benchmark consoles, and developer CLI platforms. Pairs `#0a0a0c` blueprint grounds, `#141418` stepped instrument panels, `rgba(244, 244, 246, 0.11)` hairline grid rules, razor `2px` (`0.125rem`) geometry, Signal Orange (`#f97316` with `#0a0a0c` AAA ink), Violet (`#a78bfa`) KV-cache telemetry highlights, `Space Grotesk` + `Inter` + `IBM Plex Mono`, full Daylight Blueprint Sheet (`#f7f7f9` / `#ffffff` / `#c2410c`) Light Mode parity, W3C DTCG tokens, Tailwind CSS v4 `@theme`, design-tool variables (`tokens/figma-variables.json`), and 7 CSS-variable-first TypeScript templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md@latest add zephyr --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/zephyr.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent, then fetch the Zephyr skill pack:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "zephyr" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Dark Mode (Default) | Light Mode (`.light`) |
| :--- | :--- | :--- | :--- |
| **Blueprint Canvas** | `--background` | `#0a0a0c` | `#f7f7f9` |
| **Console Frame** | `--app-bg` | `#060608` | `#ededf2` |
| **Instrument Panel** | `--surface` / `--card` | `#141418` | `#ffffff` |
| **Raised Popover** | `--popover` / `--muted` | `#1c1c22` | `#f2f2f6` |
| **Primary Ink** | `--foreground` | `#f4f4f6` (`18.01:1` AAA) | `#0e0e11` (`19.27:1` AAA) |
| **Muted Metadata** | `--muted-foreground` | `#8f8f9e` (`6.21:1` AA) | `#575766` (`7.09:1` AAA) |
| **Signal Orange CTA** | `--primary` / `--accent` | `#f97316` (`#0a0a0c` ink, `7.06:1` AAA) | `#c2410c` (`#ffffff` ink, `5.18:1` AA) |
| **Violet Highlight** | `--highlight` | `#a78bfa` (`7.27:1` AAA) | `#6d28d9` (`7.10:1` AAA) |
| **Nominal Emerald** | `--success` | `#34d399` (`9.56:1` AAA) | `#15803d` (`5.02:1` AA) |
| **Thermal Amber** | `--warning` | `#fbbf24` (`11.01:1` AAA) | `#b45309` (`5.02:1` AA) |
| **Fault Coral** | `--destructive` | `#f87171` (`6.64:1` AA) | `#b91c1c` (`6.47:1` AA) |
| **Blueprint Hairline** | `--border` | `rgba(244, 244, 246, 0.11)` | `rgba(14, 14, 17, 0.12)` |

- **Typography**: `Space Grotesk` (`--font-display`, tight negative tracking), `Inter` (`--font-sans`, crisp technical UI), and `IBM Plex Mono` (`--font-mono`, uppercase eyebrows and strict `tabular-nums` throughput readouts).
- **Geometry**: Razor `0.125rem` (`2px`) default radius (`geometry: "sharp"`, `maxCornerRadiusRem: 0.25` in `lint.json`), `0px` flush meter tracks and section seams, `4px` absolute cap on floating palettes.
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack Inventory (27 UTF-8 Files)

| # | File | Role |
| :--- | :--- | :--- |
| 1 | `SKILL.md` | Master v2.2.0 execution protocol, 12 contracts, task routing table, and blueprints |
| 2 | `README.md` | Pack overview, CLI + shadcn + MCP install commands, and 27-file inventory |
| 3 | `LICENSE.md` | MIT License and commercial usage terms for `uikits.tech` |
| 4 | `NOTICE.md` | Brand-safety, original provenance, and synthetic entity disclosure |
| 5 | `CHANGELOG.md` | v2.2.0 commercial release notes |
| 6 | `DESIGN.md` | Dual Light/Dark color matrix with WCAG contrast ratios, type scale, surfaces, and card archetypes |
| 7 | `MOTION.md` | Calibrated cubic-bezier curves, durations, stagger matrix, keyframes, reduced-motion, and offscreen pause |
| 8 | `APP_PATTERNS.md` | 11 full-workflow screen blueprints anchored on an inference cloud platform |
| 9 | `ASSETS.md` | Exclusive `@phosphor-icons/react` rules, procedural SVG schematics, and 6 palette-locked image prompts |
| 10 | `ACCESSIBILITY.md` | WCAG 2.2 AA/AAA contrast audit, keyboard map, skip link, focus rings, and forced-colors spec |
| 11 | `CONTENT.md` | Engineering voice, CLI/benchmark microcopy, tabular figures, and 4-state copy guidelines |
| 12 | `DATA_VIZ.md` | Dual-mode 5-series `--chart-1..5`, colorblind-safe patterns, sparklines, and benchmark tables |
| 13 | `EVALS.md` | 100-point commercial scoring rubric and 6 automated & visual acceptance assertions |
| 14 | `CHECKLIST.md` | Pre-flight release verification gate |
| 15 | `tokens.css` | Dual Dark/Light `--zp-*` + semantic CSS variables, blueprint grid, 6 keyframes, and media guards |
| 16 | `tokens/tokens.json` | W3C DTCG token specification (77 leaf `$value` tokens) |
| 17 | `tokens/tailwind.css` | Tailwind CSS v4 `@theme` semantic & animation bridge |
| 18 | `tokens/figma-variables.json` | Dual-mode (`Light`, `Dark`) design-tool variable exchange schema (21 variables) |
| 19 | `lint.json` | Sharp geometry anti-vibecode rules (`maxCornerRadiusRem: 0.25`, required tokens, banned classes) |
| 20 | `meta.json` | Registry metadata, palette, typography, accessibility summary, and exact 27-file manifest |
| 21 | `templates/InferenceCloudShell.tsx` | Responsive console layout with skip link, collapsible rail, mobile focus-trap drawer, and telemetry header |
| 22 | `templates/GpuClusterMatrix.tsx` | Interactive 16-node GPU rack matrix with Arrow-key inspection, VRAM/thermal meters, and live drain toggle |
| 23 | `templates/ThroughputBenchmarkTable.tsx` | Searchable, precision-filterable, multi-column sortable API benchmark matrix with calibration bars and copyable slugs |
| 24 | `templates/CommandPalette.tsx` | Keyboard-first `⌘K` / `Ctrl+K` inference command palette with `ArrowUp`/`ArrowDown`/`Enter` and nested `Escape` |
| 25 | `templates/StatusBadge.tsx` | Sharp `2px` status badge pairing explicit uppercase state text with orthogonal beacon indicators |
| 26 | `templates/ScrollReveal.tsx` | Compositor-only `.zp-reveal` progressive reveal with mount check, scroll fallback, and reduced-motion safety |
| 27 | `templates/Sparkline.tsx` | Accessible SVG telemetry sparkline with dashed median line, violet/orange series strokes, and latest reticle |

---

## Quick Verification

```bash
npx uikits-md check zephyr --dir .
npx tsc --noEmit
npm run build
```
