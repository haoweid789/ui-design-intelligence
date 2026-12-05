# Chrono — Scheduling & Booking (`uikit-chrono` v2.2.0)

Commercial-grade architectural UI Skill Pack for scheduling platforms, public 3-pane booking pages, weekly availability editors, round-robin routing consoles, and calendar analytics dashboards. Built on Chrono's crisp `#ffffff` / `#f3f4f6` / warm `#fbfaf7` triad, `700`-weight tight-tracked `Inter` typography, `JetBrains Mono` `tabular-nums` timestamps, tactile button top bevels, full Light & Dark semantic CSS tokens, W3C DTCG tokens, Tailwind v4 `@theme`, `tokens/figma-variables.json`, and 7 CSS-variable-first React/TSX templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md add chrono --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/chrono.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent, then request the full skill bundle:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "chrono" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Light Mode | Dark Mode |
| :--- | :--- | :--- | :--- |
| **Page Canvas** | `--background` | `#ffffff` | `#111111` |
| **Booking Workspace** | `--app-bg` / `--cr-surface-warm` | `#fbfaf7` | `#0d0d0f` / `#18181b` |
| **Toolbar / Surface** | `--surface` | `#f3f4f6` | `#1c1c1c` |
| **Card / Panel** | `--card` | `#ffffff` | `#18181b` |
| **Primary Ink** | `--foreground` | `#242424` | `#f5f5f5` |
| **Muted Metadata** | `--muted-foreground` | `#676b75` | `#a1a1aa` |
| **Primary CTA / Accent** | `--primary` / `--accent` | `#18181b` | `#f5f5f5` |
| **Booked Highlight** | `--highlight` | `#22c55e` | `#22c55e` |
| **Pending Warning** | `--warning` | `#b45309` | `#fbbf24` |
| **Conflict / Danger** | `--destructive` | `#ef4444` | `#f87171` |

- **Typography**: `Inter` (`--font-sans` & `--font-display`, weights `400`–`700`), `JetBrains Mono` (`--font-mono`, strict `tabular-nums`).
- **Geometry**: Rounded `0.5rem` (`8px`) default control radius, `14px` cards, `22px` hero showcase frames (`geometry: "rounded"` in `lint.json`).
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack File Overview

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `DATA_VIZ.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting** | `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/BookingCalendarShell.tsx`, `templates/BookingSlotPicker.tsx`, `templates/AvailabilityScheduleEditor.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Legal** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Inter` (`--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) in `src/app/layout.tsx` and attach `.cr-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose booking pages and scheduling consoles using `templates/*.tsx` and semantic `var(--...)` classes for automatic Light ↔ Dark parity.
4. Run `npx uikits-md check chrono --dir .` and `npx tsc --noEmit` before shipping.
