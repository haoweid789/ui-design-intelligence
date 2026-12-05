# Obsidian — Precision Workspace (`uikit-obsidian` v2.2.0)

Dark-first obsidian workspace design system engineered for issue trackers, triage consoles, hairline-divided 4-column pricing, monochrome editorial customer grids, and keyboard-first engineering apps. Features crisp `6px` (`0.375rem`) geometry, a 4-step luminance ladder (`#08090a` -> `#0f1011` -> `#141516` -> `#191a1b`), `1px inset` hairlines, `#d0d6e0` metallic silver display ink, precision indigo (`#5e6ad2`) accents, full Light & Dark dual-mode CSS custom properties, compositor-only motion (`obReveal`, `obCmdkPop`, `obBeamSweep`), W3C DTCG tokens, Tailwind v4 `@theme`, `tokens/figma-variables.json`, and 7 drop-in semantic TypeScript templates.

## Installation

### Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md add obsidian --platform all --out .
```

### Via shadcn-Compatible Registry CLI
```bash
npx shadcn@latest add https://uikits.tech/r/obsidian.json
```

### Via MCP Server (`@uikits-md/mcp`)
Invoke `get_ui_kit_skill` with `{ "id": "obsidian" }` or fetch individual files via `get_ui_kit_file` (`id: "obsidian"`, `file: "tokens.css"`).

### Peer Dependencies
```bash
npm install @phosphor-icons/react
```

## Palette Overview

| Role | Token | Dark Mode (Default) | Light Mode (`.light`) |
| :--- | :--- | :--- | :--- |
| **Canvas** | `--background` | `#08090a` | `#fafafa` |
| **Surface 1** | `--surface` / `--card` | `#0f1011` | `#ffffff` |
| **Surface 2** | `--secondary` / `--popover` | `#141516` | `#f4f4f6` |
| **Surface 3** | `--muted` | `#191a1b` | `#eceef2` |
| **Primary Ink** | `--foreground` | `#f7f8f8` | `#111214` |
| **Silver Secondary** | `--ob-silver` | `#d0d6e0` | `#3f434a` |
| **Muted Ink** | `--muted-foreground` | `#8a8f98` | `#5c606b` |
| **Precision Accent** | `--accent` | `#5e6ad2` | `#5e6ad2` |
| **Highlight** | `--ob-highlight` | `#828fff` | `#4c56b8` |
| **Destructive** | `--destructive` | `#eb5757` | `#d9383a` |

## Stack & Compatibility

- **React** 18+ / 19+ · **Next.js** 14+ / 16+ (App Router)
- **Tailwind CSS** v4 (`tokens/tailwind.css`) · **TypeScript** 5+
- **Icons**: `@phosphor-icons/react` · **Fonts**: `Inter` + `JetBrains Mono`

## Pack File Overview

- **Specifications**: `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `DATA_VIZ.md`, `CONTENT.md`, `EVALS.md`, `CHECKLIST.md`
- **Tokens & Rules**: `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json`, `meta.json`
- **Templates (`templates/`)**: `WorkspaceShell.tsx`, `CommandPalette.tsx`, `PricingColumns.tsx`, `CustomerEditorialGrid.tsx`, `IssueBadge.tsx`, `Sparkline.tsx`, `ScrollReveal.tsx`
- **Governance**: `README.md`, `CHANGELOG.md`, `LICENSE.md`, `NOTICE.md`

## Quick Setup

1. Load `Inter` (`400`, `500`, `600`) and `JetBrains_Mono` in `src/app/layout.tsx` and apply `.ob-root`.
2. Import `tokens.css` and `tokens/tailwind.css` after `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose screens using the 7 templates in `templates/` and pair with `registry/backbone/` as needed.
4. Run `npx uikits-md check obsidian --dir .` before shipping.
