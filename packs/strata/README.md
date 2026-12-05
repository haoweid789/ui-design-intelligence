# Strata — Database Studio (`uikit-strata` v2.2.0)

Commercial-grade Postgres-first cloud database studio UI Skill Pack featuring dual-luminance Light (`#fcfcfc` / `#f4f5f4`) and Obsidian Dark (`#121212` / `#1c1c1c`) modes, contrast-safe emerald accents (`#168053` / `#3ecf8e`), inset panel hairlines, emerald dot-grid banners, W3C DTCG tokens, Tailwind v4 `@theme`, `tokens/figma-variables.json`, and 7 CSS-variable-first React/TSX templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md add strata --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/strata.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent, then load the full skill pack:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "strata" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Light Mode | Dark Mode |
| :--- | :--- | :--- | :--- |
| **Page Canvas** | `--background` | `#fcfcfc` | `#121212` |
| **Studio Workspace** | `--app-bg` | `#f8faf9` | `#0f0f0f` |
| **Toolbar / Panel Surface** | `--surface` | `#f4f5f4` | `#1c1c1c` |
| **Bento / Schema Card** | `--card` | `#ffffff` | `#171717` |
| **Primary Ink** | `--foreground` | `#171717` | `#ededed` |
| **Muted Metadata Ink** | `--muted-foreground` | `#525252` | `#a1a1aa` |
| **Primary Emerald CTA** | `--primary` / `--accent` | `#168053` (on `#ffffff`) | `#3ecf8e` (on `#091811`) |
| **Luminous Highlight** | `--highlight` | `#3ecf8e` | `#3ecf8e` |
| **SQL Error / Danger** | `--destructive` | `#dc2626` | `#f87171` |
| **Replication Warning** | `--warning` | `#b45309` | `#fbbf24` |

- **Typography**: `Manrope` (`--font-display`), `Inter` (`--font-sans`), `JetBrains Mono` (`--font-mono`, `tabular-nums`).
- **Geometry**: Rounded studio precision (`--radius: 0.5rem`, `6px` controls, `10.67px` cards, `15px` bento modules; `geometry: "rounded"` in `lint.json`).
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack File Overview

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `DATA_VIZ.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting** | `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/DatabaseStudioShell.tsx`, `templates/SqlSchemaExplorer.tsx`, `templates/RlsPolicyMatrix.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Legal** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Manrope`, `Inter`, and `JetBrains_Mono` in `src/app/layout.tsx`, attach their CSS variables to `<html>`, and apply `.st-db-root` on `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`.
3. Build studio consoles and landing pages using `templates/*.tsx` and semantic `var(--...)` classes so Light and Dark themes switch cleanly.
4. Run `npx uikits-md check strata --dir .` and `npx tsc --noEmit` before shipping.
