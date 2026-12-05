# Blitz — Browser Game Portal (`uikit-blitz` v2.2.0)

Commercial-grade OLED-dark browser game portal UI Skill Pack built for instant-play HTML5/WebGL arcades, bento game discovery grids, 16:9 theater players, tournament leaderboards, and multiplayer squad matchmaking HUDs. Ships with full dual-mode Dark & Light semantic CSS tokens, W3C DTCG tokens, Tailwind v4 `@theme`, `tokens/figma-variables.json`, tactile 3D Play controls, GPU-composited motion primitives, and 7 CSS-variable-first React/TSX templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md add blitz --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/blitz.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent, then load the full skill pack:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "blitz" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | OLED Dark (Default) | Light Portal Mode |
| :--- | :--- | :--- | :--- |
| **Portal Canvas** | `--background` | `#0f1117` | `#f8fafc` |
| **Inset Stage Canvas** | `--app-bg` | `#0b0d14` | `#f1f5f9` |
| **Rail & Card Surface** | `--surface` / `--card` | `#17191f` | `#ffffff` |
| **Elevated Controls** | `--surface-2` / `--popover` | `#1c2233` | `#eef2ff` |
| **Primary Ink** | `--foreground` | `#f8fafc` | `#0f172a` |
| **Electric Cyan Accent** | `--accent` | `#00e5ff` (`#0b0d14` ink) | `#0369a1` (`#ffffff` ink) |
| **Acid Lime Highlight** | `--highlight` | `#c7ff5b` (`#0f1a00` ink) | `#4d7c0f` (`#ffffff` ink) |
| **Electric Violet 3D CTA** | `--violet` | `#6842ff` (`#ffffff` ink) | `#6842ff` (`#ffffff` ink) |
| **Disconnect / Error** | `--destructive` | `#ef4444` | `#dc2626` |

- **Typography**: `Space Grotesk` (`--font-display`), `Inter` (`--font-sans`), `JetBrains Mono` (`--font-mono`, `tabular-nums`).
- **Geometry**: Rounded `0.75rem` (`12px`) default control radius + `1rem` (`16px`) squircle tiles (`geometry: "rounded"` in `lint.json`).
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack File Overview

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `DATA_VIZ.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting** | `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/GamePortalShell.tsx`, `templates/ArcadeGameTileGrid.tsx`, `templates/LobbyMatchmakingDrawer.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Legal** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Space_Grotesk`, `Inter`, and `JetBrains_Mono` in `src/app/layout.tsx`, attach their CSS variables to `<html>`, and apply `.bz-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose portal pages with `templates/*.tsx` and semantic `var(--...)` classes so Dark default and `[data-theme="light"]` / `.light` switch cleanly.
4. Run `npx uikits-md check blitz --dir .` and `npx tsc --noEmit` before shipping.
