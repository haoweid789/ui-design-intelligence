# Haven — Hospitality & Stays (`uikit-haven` v2.2.0)

Commercial-grade hospitality and travel stay marketplace UI Skill Pack combining a pure white `#ffffff` photography canvas, warm `#f7f7f7` utility surfaces, crisp `#ebebeb`/`#dddddd` hairlines, `#222222` charcoal ink, a single `#e63956` coral-rose conversion accent (hover `#cc2945`), `#1f2937` deep dusk highlights, generous rounded-full pill search bars, `14px` stay cards, transparent total-with-taxes pricing toggles, dual Light/Dark semantic tokens, W3C DTCG tokens, Tailwind v4 `@theme`, design variable exports, and 7 CSS-variable-first React/TSX templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md@latest add haven --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/haven.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent and load the complete Haven bundle:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "haven" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Light Mode (Default) | Dark Mode (`.dark`) |
| :--- | :--- | :--- | :--- |
| **Marketplace Canvas** | `--background` | `#ffffff` | `#0f1115` |
| **Warm Utility Surface** | `--surface` | `#f7f7f7` | `#181b22` |
| **Strong Surface / Controls** | `--secondary` | `#f2f2f2` | `#222631` |
| **Primary Ink & Stars** | `--foreground` | `#222222` | `#f5f5f7` |
| **Secondary Metadata** | `--muted-foreground` | `#6a6a6a` | `#9ca3af` |
| **Coral-Rose Primary CTA** | `--primary` / `--accent` | `#e63956` (hover `#cc2945`, `#ffffff` ink) | `#ff5470` (`#0f1115` ink) |
| **Deep Dusk Highlight** | `--highlight` | `#1f2937` (`#ffffff` ink) | `#f5f5f7` (`#0f1115` ink) |
| **Structural Hairlines** | `--border` / `--hv-hairline-soft` | `#dddddd` / `#ebebeb` | `rgba(245,245,247,0.14)` / `0.08` |

- **Typography**: `Plus Jakarta Sans` (`--font-sans`, `--font-display`) paired with `JetBrains Mono` (`--font-mono`, `tabular-nums` for nightly pricing, tax totals, and ratings).
- **Geometry**: Rounded `0.875rem` (`14px`) stay cards (`geometry: "rounded"` in `lint.json`), `8px` buttons & inputs, `20px` spotlight banners, and `9999px` pill search bars.
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack Inventory (27 UTF-8 Files)

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs (10)** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md` |
| **Tokens, Bridge & Linting (6)** | `tokens.css`, `tokens/tokens.json` (72 W3C DTCG tokens), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json` (21 dual-mode variables), `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/StayMarketplaceShell.tsx`, `templates/PillSearchBar.tsx`, `templates/StayListingCard.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Releases (4)** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Verification

```bash
npx uikits-md check haven --dir .
npx tsc --noEmit
```
