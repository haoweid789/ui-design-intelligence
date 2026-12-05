# Kiosk — Commerce Platform (`uikit-kiosk` v2.2.0)

Commercial-grade dual-polarity UI Skill Pack for obsidian-teal editorial storefronts, `#ffffff` express checkout flows, merchant order fulfillment queues, POS hardware showcases, and multi-currency retail analytics. Built on `--radius: 0.5rem` rounded precision, `300`-weight tight-tracked `Inter` display headlines paired with `JetBrains Mono` `tabular-nums`, W3C DTCG tokens, Tailwind v4 `@theme`, `tokens/figma-variables.json`, full Dark Editorial & Light Checkout CSS variables, and 7 CSS-variable-first React/TSX templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md add kiosk --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/kiosk.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent and load the full Kiosk skill pack:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "kiosk" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Dark Editorial (Default) | Light Checkout (`[data-theme="light"]`) |
| :--- | :--- | :--- | :--- |
| **Page Canvas** | `--background` | `#02090a` | `#ffffff` |
| **Console Shell** | `--app-bg` | `#010708` | `#f8f9fa` |
| **Surface / Card** | `--surface` / `--card` | `#061a1c` | `#f4f4f5` / `#ffffff` |
| **Emerald Tray** | `--kk-surface-emerald` | `#041e18` | `#ecfdf5` |
| **Primary Ink** | `--foreground` | `#ffffff` | `#02090a` |
| **Muted Metadata** | `--muted-foreground` | `#99b3ad` | `#52525b` |
| **Primary CTA / Accent** | `--primary` / `--accent` | `#5fd5b6` (`#02090a` ink) | `#008060` (`#ffffff` ink) |
| **Conversion Highlight** | `--highlight` | `#95bf47` | `#5fd5b6` (`#02090a` ink) |
| **Destructive Alert** | `--destructive` | `#ef4444` (`#02090a` ink) | `#dc2626` (`#ffffff` ink) |

- **Typography**: `Inter` (`300`/`400`/`500`/`600`, `--font-sans` & `--font-display`) + `JetBrains Mono` (`--font-mono`, `tabular-nums`).
- **Geometry**: Rounded `0.5rem` (`8px`) default controls, `12px` commerce cards, `9999px` pill CTAs (`geometry: "rounded"` in `lint.json`).
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack File Overview

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `DATA_VIZ.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting** | `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/MerchantConsoleShell.tsx`, `templates/StorefrontConversionCard.tsx`, `templates/MerchantOrderFulfillment.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Legal** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Inter` (`300`–`600`) and `JetBrains_Mono` in `src/app/layout.tsx` and attach `.kk-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` right after `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose storefronts, checkout cards, and order queues with `templates/*.tsx` so toggling `[data-theme="dark"]` / `[data-theme="light"]` works automatically.
4. Verify before release with `npx uikits-md check kiosk --dir .` and `npx tsc --noEmit`.
