# Canopy — Forest Technical (`uikit-canopy` v2.2.0)

Commercial-grade technical editorial UI Skill Pack for AI developer tools, code intelligence graphs, static analysis consoles, and B2B engineering workspaces. Built on sharp `0px–2px` geometry, `1px dashed` structural grids, L-shaped emerald corner brackets, full dual-mode Light & Dark semantic CSS tokens, W3C DTCG tokens, Tailwind v4 `@theme`, `tokens/figma-variables.json`, and 7 CSS-variable-first React/TSX templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md add canopy --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/canopy.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent, then request the full skill bundle:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "canopy" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Light Mode | Dark Mode |
| :--- | :--- | :--- | :--- |
| **Page Canvas** | `--background` | `#ffffff` | `#062314` |
| **App Workspace** | `--app-bg` | `#fafbf9` | `#041a0f` |
| **Tinted Surface / Card** | `--surface` / `--card` | `#f6fbf8` / `#ffffff` | `#0a311d` |
| **Primary Ink** | `--foreground` | `#062314` | `#f0fdf4` |
| **Primary Accent** | `--accent` | `#118d4f` | `#4dea9c` |
| **Highlight Mint** | `--highlight` | `#4dea9c` | `#1be480` |
| **Witness Error** | `--destructive` | `#b3402a` | `#f87171` |
| **Syncing Warning** | `--warning` | `#b45309` | `#fbbf24` |

- **Typography**: `Geist` (`--font-sans`), `Geist Mono` (`--font-mono`, `tabular-nums`), `Bricolage Grotesque` (`--font-display`).
- **Geometry**: Sharp `0.125rem` (`2px`) default radius (`geometry: "sharp"` in `lint.json`).
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack File Overview

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `DATA_VIZ.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting** | `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/AppShell.tsx`, `templates/NodeGraph.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx`, `templates/TypewriterHeading.tsx`, `templates/WireframeCanvas.tsx` |
| **Governance & Legal** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Geist`, `Geist_Mono`, and `Bricolage_Grotesque` in `src/app/layout.tsx` and attach their CSS variables to `<html>`.
2. Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose surfaces with `templates/*.tsx` and semantic `var(--...)` classes so `[data-theme="dark"]` / `.dark` switches seamlessly.
4. Run `npx uikits-md check canopy --dir .` and `npx tsc --noEmit` before shipping.
