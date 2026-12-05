# Atelier — Luxury Gallery (`uikit-atelier` v2.2.0)

Commercial-grade luxury gallery storefront and editorial commerce UI Skill Pack pairing pure `#ffffff` gallery canvases, warm stone `#f8f7f5` `4:5` packshot plinths, jet black `#0a0a0a` ink and square-cornered primary CTAs, warm bronze-taupe `#8a7967` editorial highlights, `Cormorant Garamond` serif headlines, and `11px` tracked uppercase `Inter` catalog labels. Ships with dual Light & Gallery Night Dark CSS tokens, W3C DTCG JSON tokens, Tailwind v4 `@theme` bridge, design-tool variables (`tokens/figma-variables.json`), anti-vibecode lint rules, and 7 CSS-variable-driven TypeScript templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md@latest add atelier --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/atelier.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent and request the Atelier pack:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "atelier" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Light Mode (Default) | Dark Mode (`.dark`) |
| :--- | :--- | :--- | :--- |
| **Gallery Canvas** | `--background` | `#ffffff` | `#0a0a0a` |
| **Packshot Plinth** | `--surface` / `--at-packshot` | `#f8f7f5` | `#141413` |
| **Elevated Plinth** | `--muted` / `--at-plinth-elevated` | `#f1efe9` | `#1c1b19` |
| **Primary Ink** | `--foreground` | `#0a0a0a` | `#f8f7f5` |
| **Secondary Metadata** | `--muted-foreground` | `#6e6c68` | `#a6a29a` |
| **Primary CTA Fill** | `--primary` / `--accent` | `#0a0a0a` (`#ffffff` ink) | `#f8f7f5` (`#0a0a0a` ink) |
| **Editorial Highlight** | `--highlight` | `#8a7967` | `#b8a692` |
| **Hairline Divider** | `--border` | `#e6e3dd` | `rgba(248, 247, 245, 0.14)` |
| **Input Underline** | `--at-underline` | `#0a0a0a` | `#f8f7f5` |
| **Validation Crimson** | `--destructive` | `#9e2a2b` | `#e07a7b` |

- **Typography**: `Cormorant Garamond` (`--font-display`) for sculptural editorial titles, `Inter` (`--font-sans`) for `11px` uppercase tracked labels (`0.12em`) and body prose, and `JetBrains Mono` (`--font-mono`) with `tabular-nums` for SKUs, edition serials, and pricing.
- **Geometry**: Radical `0px` razor-sharp corners (`radius: "0px"`, `geometry: "sharp"`, `maxCornerRadiusRem: 0.125`) across every button, packshot tile, drawer, modal, badge, and underline field.
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack Inventory (27 UTF-8 Files)

| Category | Included Files |
| :--- | :--- |
| **Execution & Design Specs (10)** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Config (6)** | `tokens.css`, `tokens/tokens.json` (78 W3C DTCG tokens), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json` (21 Light/Dark variables), `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/MaisonStorefrontShell.tsx`, `templates/LookbookPackshotGrid.tsx`, `templates/SlideOverBagDrawer.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Release Docs (4)** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Inter` (`--font-inter`), `JetBrains_Mono` (`--font-jetbrains-mono`), and `Cormorant_Garamond` (`--font-cormorant-garamond`) in `src/app/layout.tsx` and attach `.at-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` directly below `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose storefronts, lookbook grids, and bag drawers with `templates/*.tsx` using semantic `var(--...)` variables for automatic Light and Gallery Night Dark switching.
4. Run `npx uikits-md check atelier --dir .` and `npx tsc --noEmit` before deployment.
