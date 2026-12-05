# Estate — Real Estate & Property (`uikit-estate` v2.2.0)

Commercial-grade residential property marketplace UI Skill Pack pairing crisp `#ffffff` / `#f7f7f7` listing canvases and `#1e2340` twilight navy search hubs with `#00deb6` mint-teal CTAs (`#1e2340` AAA ink), `#ff385c` wishlist hearts, interactive property discovery filter grids, live monthly mortgage estimators, dual Light & Dark semantic CSS tokens, W3C DTCG tokens, Tailwind v4 `@theme`, `tokens/figma-variables.json`, and 7 CSS-variable-first React/TSX templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md add estate --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/estate.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent, then request the complete Estate skill bundle:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "estate" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Light Mode (Default) | Dark Mode (`.dark`) |
| :--- | :--- | :--- | :--- |
| **Portal Canvas** | `--background` | `#ffffff` | `#0f1219` |
| **Surface / Filter Bar** | `--surface` | `#f7f7f7` | `#181d29` |
| **Twilight Search Hub** | `--es-navy-hero` | `#1e2340` | `#1e2340` |
| **Primary Ink** | `--foreground` | `#222222` | `#f8fafc` |
| **Secondary Metadata** | `--muted-foreground` | `#6c6c6c` | `#94a3b8` |
| **Mint Primary CTA** | `--primary` / `--accent` | `#00deb6` (`#1e2340` ink) | `#00deb6` (`#0f1219` ink) |
| **Inline Teal Link** | `--es-teal-link` | `#11828d` | `#2dd4bf` |
| **Bookmark Coral** | `--es-coral` | `#ff385c` | `#ff385c` |
| **Validation Danger** | `--destructive` | `#da1249` | `#fb7185` |
| **Structural Hairline** | `--border` | `#dddddd` | `rgba(248, 250, 252, 0.14)` |

- **Typography**: `Inter` (`--font-sans`, `--font-display`) paired with `JetBrains Mono` (`--font-mono`, strict `tabular-nums` for prices, sq-ft specs, beds/baths, and APRs).
- **Geometry**: Rounded `0.75rem` (`12px`) default card radius (`geometry: "rounded"` in `lint.json`), `8px` buttons, `20px` hero containers, and `9999px` search pills.
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack File Overview

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `DATA_VIZ.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting** | `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/PropertyPortalShell.tsx`, `templates/PropertyListingFilterGrid.tsx`, `templates/MortgageCalculatorCard.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Legal** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Inter` (`--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) in `src/app/layout.tsx` and attach `.es-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose listing portals and affordability tools with `templates/*.tsx` and semantic `var(--...)` tokens for automatic Light ↔ Dark parity.
4. Run `npx uikits-md check estate --dir .` and `npx tsc --noEmit` before shipping.
