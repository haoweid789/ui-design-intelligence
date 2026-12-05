# Canvas — Multiplayer Studio (`uikit-canvas` v2.2.0)

Commercial-grade multiplayer design studio UI Skill Pack built for visual editors, prototyping platforms, component-library consoles, and creative AI studios. Pairs crisp white `#ffffff` / `#fafafa` marketing stages and ambient violet+lime mesh washes with neutral graphite `#1e1e1e` / `#252526` / `#2c2c2c` dark editing rails, weight `400` `-0.02em` optically kerned display typography, W3C DTCG tokens, Tailwind v4 `@theme`, `tokens/figma-variables.json`, and 7 CSS-variable-first React/TSX templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md add canvas --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/canvas.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent, then load the full skill pack:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "canvas" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Light Mode | Dark Mode |
| :--- | :--- | :--- | :--- |
| **Gallery / Studio Canvas** | `--background` | `#ffffff` | `#1e1e1e` |
| **Bounded Stage Viewport** | `--app-bg` | `#fafafa` | `#181818` |
| **Rails & Inspector Surface** | `--surface` / `--card` | `#f5f5f5` / `#ffffff` | `#252526` |
| **Floating Dock / Popover** | `--popover` | `#ffffff` | `#2c2c2c` |
| **Primary Ink** | `--foreground` | `#111111` | `#ffffff` |
| **Muted Coordinate Labels** | `--muted-foreground` | `#555555` | `#a1a1aa` |
| **Selection Blue Accent** | `--accent` / `--primary` | `#0d99ff` | `#0d99ff` |
| **Collaborator Violet** | `--highlight` | `#a259ff` | `#a259ff` |
| **Published Mint** | `--success` | `#14ae5c` | `#34d399` |
| **Sync Conflict Coral** | `--destructive` | `#f24e1e` | `#ff6b4a` |

- **Typography**: `Inter` (`--font-sans`, `"kern" 1`, weight `400` `-0.02em` display headlines) and `JetBrains Mono` (`--font-mono`, `tabular-nums` coordinates & shortcuts).
- **Geometry**: Rounded studio hierarchy (`0.25rem` default control radius, `8px` buttons/inputs, `12px` studio panels, `16px` floating artboards; `geometry: "rounded"` in `lint.json`).
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack File Overview

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `DATA_VIZ.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting** | `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/StudioCanvasShell.tsx`, `templates/MultiplayerStage.tsx`, `templates/TokenInspectorPanel.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Legal** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Inter` (`400`, `500`, `600`) and `JetBrains_Mono` in `src/app/layout.tsx`, attach their CSS variables to `<html>`, and apply `.cv-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose interfaces using `templates/*.tsx` and semantic `var(--...)` tokens so Light and Dark studio modes switch cleanly.
4. Run `npx uikits-md check canvas --dir .` and `npx tsc --noEmit` before shipping.
