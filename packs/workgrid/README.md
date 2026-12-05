# Workgrid — Multi-Status OS (`uikit-workgrid` v2.2.0)

> Colorful relational Work OS and spreadsheet-database hybrid pairing crisp white tables, electric-indigo CTAs, and vibrant semantic status columns.

## Overview

**Workgrid — Multi-Status OS** is a brand-safe commercial UI Skill Pack engineered for relational Work OS platforms, sprint roadmaps, spreadsheet-database workspaces, and cross-functional team trackers. It pairs pure white grids (`#ffffff`) and soft mist bands (`#f5f6fa`) with deep navy ink (`#1b1f3b`), electric indigo actions (`#4f46e5`), and WCAG 2.2 AA multi-status triage cells (`Done`, `Working`, `Stuck`, `Review`, `Planned`).

## Quick Install

### Via `uikits-md` CLI
```bash
npx uikits-md@latest add workgrid --platform all --out .
```

### Via Registry JSON
```bash
npx shadcn@latest add https://uikits.tech/r/workgrid.json
```

### Peer Dependencies
```bash
npm install @phosphor-icons/react
```

### Verify Compliance
```bash
npx uikits-md check workgrid --dir .
```

## Pack Contents (27 UTF-8 Files)

| File | Purpose |
| :--- | :--- |
| `SKILL.md` | Master execution protocol, task routing table, 12 mandatory rules, and banned anti-patterns |
| `README.md` | Package overview, CLI/registry install commands, and 27-file manifest |
| `LICENSE.md` | MIT License (`uikits.tech`) |
| `NOTICE.md` | Independent brand-safe design system attribution notice |
| `CHANGELOG.md` | Version 2.2.0 commercial release notes |
| `DESIGN.md` | Light + Dark WCAG 2.2 AA/AAA color matrix, typography scale, surfaces, and Hero Stage architecture |
| `MOTION.md` | 5 motion profiles, cubic-bezier curves, stagger rules, offscreen pause, and reduced-motion safeguards |
| `APP_PATTERNS.md` | Complete 11-screen architectural specs from Multi-View Landing through Settings, Auth, and Error states |
| `ASSETS.md` | `@phosphor-icons/react` standards, Anti-Cartoon-SVG mandate, precision SVG rules, and studio prompts |
| `ACCESSIBILITY.md` | WCAG 2.2 AA contrast audit across every status fill, keyboard map, focus rings, and forced-colors mode |
| `CONTENT.md` | Voice & tone, concise status labels, tabular figures, and empty/error state templates |
| `DATA_VIZ.md` | 5-series `--chart-1..5` palette, stacked status progress bars, sparklines, and colorblind-safe encoding |
| `EVALS.md` | 6 automated and visual agent verification assertions |
| `CHECKLIST.md` | Pre-flight delivery gate for engineers and coding agents |
| `tokens.css` | Light default + Dark companion CSS variables, multi-status semantic bridge, keyframes, and motion guards |
| `tokens/tokens.json` | W3C DTCG machine-readable design tokens (55+ leaf `$value` entries) |
| `tokens/tailwind.css` | Tailwind CSS v4 `@theme` semantic bridge |
| `tokens/figma-variables.json` | Multi-mode (`Light`, `Dark`) design variables export (`schemaVersion: 1.0.0`) |
| `lint.json` | Anti-vibecode geometry, required tokens, and placeholder linter rules |
| `meta.json` | Registry metadata, palette summary, typography, and exact 27-file manifest |
| `templates/WorkOsShell.tsx` | Responsive Work OS shell with collapsible workspace rail, top chrome, and skip link |
| `templates/MultiStatusDataGrid.tsx` | Grouped relational table with clickable status cycling, inline Add Item form, and stacked progress rollup |
| `templates/ViewSwitcherToolbar.tsx` | Multi-view switcher (`Main Table`, `Kanban`, `Timeline`) with live search and status filter bar |
| `templates/CommandPalette.tsx` | Global `⌘K` board command palette with arrow navigation and nested `Escape` |
| `templates/StatusBadge.tsx` | Interactive & static semantic status pill (`Done`, `Working`, `Stuck`, `Review`, `Planned`) |
| `templates/ScrollReveal.tsx` | Mount-safe compositor scroll reveal with reduced-motion and No-JS visibility guarantees |
| `templates/Sparkline.tsx` | Accessible sprint velocity SVG sparkline with screen-reader summary table |
