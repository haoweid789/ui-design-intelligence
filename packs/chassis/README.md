# Chassis — Industrial Hardware (`uikit-chassis` v2.2.0)

Commercial-grade industrial hardware UI Skill Pack for audio hardware portals, DSP mixing consoles, embedded IoT telemetry, and tactile modular configurators. Built on bead-blasted matte aluminum surfaces, pitch-black OLED schematic readout bays, sharp `0px` grid geometry with `4px` physical keycaps and `8.67px` CNC module bezels, safety-orange tactile detents, dual Light Aluminum / Dark Obsidian Rig semantic CSS tokens, W3C DTCG tokens, Tailwind v4 `@theme`, `tokens/figma-variables.json`, and 7 CSS-variable-first React/TSX templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md add chassis --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/chassis.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent, then request the full skill bundle:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "chassis" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Light Mode (Aluminum) | Dark Mode (Obsidian Rig) |
| :--- | :--- | :--- | :--- |
| **Chassis Deck Canvas** | `--background` | `#d3d4d7` | `#111111` |
| **Outer Rack Backdrop** | `--app-bg` | `#c9cacd` | `#0b0b0c` |
| **Module Tray / Surface** | `--surface` | `#e5e5e5` | `#1c1c1a` |
| **Embossed Tile / Card** | `--card` | `#eaeae8` | `#1c1c1a` |
| **OLED Schematic Bay** | `--bay-bg` / `--bay-foreground` | `#000000` / `#f1f2f2` | `#000000` / `#f1f2f2` |
| **Primary Engraving Ink** | `--foreground` | `#000000` | `#f1f2f2` |
| **Safety-Orange Detent** | `--primary` / `--accent` | `#ff4d00` | `#ff4d00` |
| **Obsidian Highlight** | `--highlight` | `#0f0e12` | `#f1f2f2` |
| **MUTE / Clip Fault** | `--destructive` | `#d92d20` | `#f87171` |
| **Sync / Buffer Warning** | `--warning` | `#92400e` | `#fbbf24` |

- **Typography**: `Space Grotesk` (`--font-sans`), `Space Mono` (`--font-mono` & `--font-display`, `tabular-nums`).
- **Geometry**: Sharp `0px` default radius (`radius: "0px"`, `geometry: "sharp"` in `lint.json`) paired with `4px` physical keycaps (`--ch-keycap-radius`) and `8.67px` CNC module bezels (`--ch-bezel-radius`).
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack File Overview

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `DATA_VIZ.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting** | `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/HardwareGridShell.tsx`, `templates/HardwareKnobGrid.tsx`, `templates/SequencerStepMatrix.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Legal** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Space_Grotesk` (`--font-space-grotesk`) and `Space_Mono` (`--font-space-mono`) in `src/app/layout.tsx`, attach their variables to `<html>`, and apply `.ch-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose hardware consoles with `templates/*.tsx` and semantic `var(--...)` tokens so Light Aluminum and Dark Obsidian Rig switch cleanly.
4. Run `npx uikits-md check chassis --dir .` and `npx tsc --noEmit` before shipping.
