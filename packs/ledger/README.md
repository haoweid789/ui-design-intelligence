# Ledger — Fintech Studio (`uikit-ledger` v2.2.0)

High-trust fintech design system for payments ledgers, usage billing dashboards, split contrast pricing, live DOM flow diagrams, and developer API portals. Features a 4-column dashed architectural grid, `#061b31` / `#0a2540` deep-navy typography (zero pure black), `#533afd` single-voltage CTA focus, animated HTML5 `<canvas>` silk-ribbon backdrops (`MeshHeroBackdrop`), compositor-only keyframes (`ldDashFlow`, `ldCardReveal`, `ldPulseRing`), strict `tabular-nums` currency alignment, full Light & Dark semantic token parity, W3C DTCG tokens, Tailwind v4 `@theme`, design-tool variables (`tokens/figma-variables.json`), and 7 drop-in React/TSX templates.

## Installation

### 1. `uikits-md` CLI (Full Skill Pack + Tokens + Templates)
```bash
npx uikits-md add ledger --platform all --out .
```

### 2. shadcn CLI (Registry Drop-In)
```bash
npx shadcn@latest add https://uikits.tech/r/ledger.json
```

### 3. MCP Server (AI Agent Discovery & Read)
Configure `@uikits-md/mcp` and invoke:
- `get_ui_kit_skill` with `{ "kitId": "ledger" }`
- `get_ui_kit_file` with `{ "kitId": "ledger", "path": "tokens.css" }`
- `run_ui_check` with `{ "kitId": "ledger", "dir": "." }`

### Peer Dependencies
```bash
npm install @phosphor-icons/react
```

## Palette Quick Reference

| Token | Light Mode | Dark Mode | Role |
| :--- | :--- | :--- | :--- |
| `--background` | `#ffffff` | `#061b31` | Primary canvas |
| `--surface` | `#f8fafd` | `#0a2540` | Subdued workspace & sidebar |
| `--foreground` | `#061b31` | `#f6f9fc` | Primary deep-navy / crisp light ink |
| `--muted-foreground` | `#50617a` | `#b4c2d4` | Supporting clauses & metadata |
| `--primary` | `#533afd` | `#7a73ff` | Single-voltage CTA & `--chart-1` |
| `--accent` | `#00d4ff` | `#00d4ff` | Enterprise CTA & syntax highlight |
| `--destructive` | `#ea2261` | `#ff5c8d` | Ruby declines & validation errors |
| `--border` | `#e3e8ee` | `rgba(255,255,255,0.14)` | Architectural hairline border |

## File Overview

| Category | Files |
| :--- | :--- |
| **Core Specs** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `CHECKLIST.md` |
| **Governance** | `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |
| **Tokens & Lint** | `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **TSX Templates (7)** | `templates/MeshHeroBackdrop.tsx`, `templates/BentoFlowCard.tsx`, `templates/SplitPricingCards.tsx`, `templates/LedgerAppShell.tsx`, `templates/SdkCodeTabs.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |

## Stack & Quick Setup

- **Stack**: React 18+/19+, Next.js 14+/16+ (App Router), Tailwind CSS v4, TypeScript 5+.
- **Setup**:
  1. Load `Inter` (`300`–`700`) and `JetBrains_Mono` in `src/app/layout.tsx`.
  2. Import `tokens.css` and `tokens/tailwind.css` after `@import "tailwindcss";` in `src/app/globals.css`.
  3. Copy or import the 7 templates from `templates/` and pair with `registry/backbone/` primitives.
  4. Verify before shipping with `npx uikits-md check ledger --dir .`.
