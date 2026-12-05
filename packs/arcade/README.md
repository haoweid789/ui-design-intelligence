# Arcade — Creator Commerce (`uikit-arcade` v2.2.0)

Commercial-grade neo-brutalist UI Skill Pack for independent creator storefronts, digital download catalogs, creator payout ledgers, and high-contrast commerce consoles. Built on `#ffffff` canvases and `#f4f4f0` warm archival paper (`#141413` / `#1f1f1d` in `.dark`), crisp `2px` structural borders, hard zero-blur offset shadows (`4px 4px 0`), high-energy pop swatches (`#ff90e8`, `#ffc900`, `#f1f333`, `#23a094`, `#dc341e`), W3C DTCG tokens, Tailwind v4 `@theme`, `tokens/figma-variables.json`, and 7 CSS-variable-first React/TSX templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md add arcade --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/arcade.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent, then request the full skill bundle:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "arcade" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Light Mode | Dark Mode |
| :--- | :--- | :--- | :--- |
| **Storefront Canvas** | `--background` | `#ffffff` | `#141413` |
| **Warm Paper Surface / Card** | `--surface` / `--card` | `#f4f4f0` | `#1f1f1d` |
| **Primary Ink & `2px` Borders** | `--foreground` / `--border` | `#000000` | `#f4f4f0` |
| **Muted Creator Handles** | `--muted-foreground` | `#4a4a47` | `#b5b5ae` |
| **Primary Accent (Pink)** | `--primary` / `--accent` | `#ff90e8` (`#000000` ink) | `#ff90e8` (`#000000` ink) |
| **Highlight (Sunshine Yellow)** | `--highlight` / `--warning` | `#ffc900` (`#000000` ink) | `#ffc900` (`#000000` ink) |
| **Acid Promo Swatch** | `--ar-acid` | `#f1f333` (`#000000` ink) | `#f1f333` (`#000000` ink) |
| **Mint Paid / In Bag** | `--success` | `#23a094` (`#000000` ink) | `#34d399` (`#000000` ink) |
| **Crimson Hold / Error** | `--destructive` | `#dc341e` (`#ffffff` ink) | `#f87171` (`#000000` ink) |
| **Hard Offset Shadow** | `--ar-shadow-card` | `4px 4px 0 #000000` | `4px 4px 0 #ff90e8` |

- **Typography**: `Inter` (`--font-sans` with OpenType `"ss04" 1, "ss11" 1`) + `Space Mono` (`--font-mono`, `tabular-nums`).
- **Geometry**: Sharp `0.25rem` (`4px`) default button/input radius and `0.375rem` (`6px`) card radius (`geometry: "sharp"` in `lint.json`).
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack File Overview

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `DATA_VIZ.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting** | `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/CreatorStoreShell.tsx`, `templates/BrutalistProductCard.tsx`, `templates/CreatorPayoutLedger.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Legal** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Inter` (`--font-inter`) and `Space_Mono` (`--font-space-mono`) in `src/app/layout.tsx` and attach `.ar-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`.
3. Build storefront and payout views with `templates/*.tsx` and semantic `var(--...)` classes so Light and Dark modes stay synchronized.
4. Run `npx uikits-md check arcade --dir .` and `npx tsc --noEmit` before shipping.
