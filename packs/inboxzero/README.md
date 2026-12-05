# Inboxzero — Velocity Comms (`uikit-inboxzero` v2.2.0)

Keyboard-first dark inbox, split-channel triage workspace, and async video-thread client engineered for high-velocity teams. Anchored on a calibrated dark plum-obsidian surface ladder (`#0c0b10` -> `#16151d` -> `#1e1c28` -> `#272434`), a subtle top violet crown glow (`#8b5cf6`), WCAG AA/AAA solid violet CTAs (`#7c3aed` dark / `#6d28d9` light), cobalt highlights (`#3b82f6` / `#2563eb`), `Inter` + `JetBrains Mono` typography with prominent `<kbd>` shortcut chips (`J`, `K`, `E`, `H`, `R`, `⌘K`), crisp `0.5rem` (`8px`) rounded geometry, full Light & Dark CSS custom property parity, compositor-only motion primitives, W3C DTCG tokens, and 7 drop-in TypeScript React templates.

## Installation

### Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md add inboxzero --platform all --out .
```

### Via shadcn-Compatible Registry CLI
```bash
npx shadcn@latest add https://uikits.tech/r/inboxzero.json
```

### Via MCP Server (`@uikits-md/mcp`)
Invoke `get_ui_kit_skill` with `{ "id": "inboxzero" }` or retrieve individual files via `get_ui_kit_file` (`id: "inboxzero"`, `file: "tokens.css"`).

### Peer Dependencies
```bash
npm install @phosphor-icons/react
```

## Palette Overview

| Role | Semantic Token | Dark Mode (Default) | Light Mode (`.light`) |
| :--- | :--- | :--- | :--- |
| **Canvas** | `--background` / `--iz-bg` | `#0c0b10` | `#ffffff` |
| **Surface 1 (List / Rail)** | `--surface` / `--card` | `#16151d` | `#f6f6fa` |
| **Surface 2 (Hover / Card)** | `--secondary` / `--popover` | `#1e1c28` | `#edeaf5` (`#ffffff` popover) |
| **Surface 3 (Selected / Kbd)** | `--muted` | `#272434` | `#e4dff0` |
| **Primary Ink** | `--foreground` | `#f4f3f8` | `#16151d` |
| **Muted Ink** | `--muted-foreground` | `#9a95ad` | `#5a566b` |
| **Brand Violet (Crown / Ring)** | `--iz-violet` / `--chart-1` | `#8b5cf6` | `#6d28d9` |
| **Action Violet CTA (`#fff` ink)** | `--accent` | `#7c3aed` (`5.70:1 AA`) | `#6d28d9` (`7.10:1 AAA`) |
| **Cobalt Highlight** | `--highlight` / `--chart-2` | `#3b82f6` | `#2563eb` |
| **Success / Done** | `--success` / `--chart-3` | `#34d399` | `#047857` |
| **Warning / Snoozed** | `--warning` / `--chart-4` | `#fbbf24` | `#b45309` |
| **Destructive / Urgent** | `--destructive` / `--chart-5` | `#dc2626` | `#b91c1c` |

## Stack & Compatibility

- **React** 18+ / 19+ · **Next.js** 14+ / 16+ (App Router)
- **Tailwind CSS v4** (`tokens/tailwind.css`) · **TypeScript** 5+ (strict mode)
- **Icons**: `@phosphor-icons/react` · **Fonts**: `Inter` + `JetBrains Mono`
- **Accessibility**: WCAG 2.2 Level AA verified across Dark and Light themes

## Complete 27-File Pack Inventory

| # | File | Category | Purpose |
| :--- | :--- | :--- | :--- |
| 1 | `SKILL.md` | Protocol | Master agent execution contract, 12 rules, and task routing table |
| 2 | `README.md` | Overview | Pack summary, CLI/registry installation, palette table, and inventory |
| 3 | `LICENSE.md` | Governance | MIT License and commercial usage terms for `uikits.tech` |
| 4 | `NOTICE.md` | Governance | Independent brand-safe provenance and neutral sample-data policy |
| 5 | `CHANGELOG.md` | Governance | Commercial v2.2.0 release notes |
| 6 | `DESIGN.md` | Spec | Dual-mode color matrix, WCAG ratios, typography scale, radii, cards, Do/Don't |
| 7 | `MOTION.md` | Spec | Curves, durations, 5 signature keyframes, offscreen pause, reduced motion |
| 8 | `APP_PATTERNS.md` | Spec | 11 full application screens designed around one velocity-comms workflow |
| 9 | `ASSETS.md` | Spec | `@phosphor-icons/react` rules, procedural SVG/Canvas, 6 image prompt templates |
| 10 | `ACCESSIBILITY.md` | Spec | WCAG 2.2 AA contrast audit, keyboard map, skip link, focus & forced-colors |
| 11 | `CONTENT.md` | Spec | Voice, shortcut microcopy, tabular figures, empty/error copy, neutral data |
| 12 | `DATA_VIZ.md` | Spec | 5-series `--chart-1..5` colorblind-safe palette, sparklines, and telemetry tables |
| 13 | `EVALS.md` | QA | 6 weighted automated and visual acceptance assertions (100-point rubric) |
| 14 | `CHECKLIST.md` | QA | Pre-flight binary verification gate and Playwright assertion snippet |
| 15 | `tokens.css` | Tokens | Dark + Light `--iz-*` and semantic bridge, keyframes, reduced-motion, forced-colors |
| 16 | `tokens/tokens.json` | Tokens | W3C DTCG machine tokens (70 leaf `$value` entries) |
| 17 | `tokens/tailwind.css` | Tokens | Tailwind CSS v4 `@theme` semantic bridge |
| 18 | `tokens/figma-variables.json` | Tokens | Schema v1.0.0 Light & Dark design-tool variable collection (20 variables) |
| 19 | `lint.json` | QA | Anti-vibecode geometry, token, gradient, placeholder, and icon lint rules |
| 20 | `meta.json` | Metadata | Registry catalog metadata, palette, motion profile, and 27-file manifest |
| 21 | `templates/VelocityInboxShell.tsx` | Template | Collapsible 3-pane velocity inbox shell with split tabs & mobile drawer |
| 22 | `templates/TriageMessageList.tsx` | Template | J/K keyboard triage list with E/H/R shortcut hints, clips & undo toast |
| 23 | `templates/AsyncClipRecorderCard.tsx` | Template | Async video-thread clip recorder & chaptered playback card with waveform |
| 24 | `templates/CommandPalette.tsx` | Template | Global `⌘K` / `Ctrl+K` velocity command bar with keyboard & focus restore |
| 25 | `templates/StatusBadge.tsx` | Template | Dual-mode comms status pill (`unread`, `triaged`, `snoozed`, `clip`, `urgent`, `channel`) |
| 26 | `templates/ScrollReveal.tsx` | Template | Compositor-only progressive scroll reveal with no-JS & reduced-motion guards |
| 27 | `templates/Sparkline.tsx` | Template | Accessible SVG response-time & triage-velocity sparkline (`--chart-1..5`) |

## Quick Setup & Verification

1. Load `Inter` and `JetBrains_Mono` in `src/app/layout.tsx` and attach `.iz-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose your comms workspace and landing surfaces from `templates/*.tsx`.
4. Run `npx uikits-md check inboxzero --dir .` to verify zero errors before shipping.
