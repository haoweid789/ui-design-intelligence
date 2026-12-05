# Broadsheet — Tech Editorial (`uikit-broadsheet` v2.2.0)

Commercial-grade high-voltage dark tech magazine, chronological StoryStream newsroom, and headless editorial CMS storefront UI Skill Pack. Pairs a near-black `#111114` default canvas and `#1c1c21` slate tiles with `#3cffd0` acid-mint (`#0b0d0e` AAA ink), `#6c2eff` electric violet highlights, saturated color-block feature stories, crisp `1px` hairline borders (zero soft drop shadows), bold `Space Grotesk` display headlines, uppercase `JetBrains Mono` timestamps, dual Dark & Light Broadsheet Paper CSS tokens, W3C DTCG tokens, Tailwind v4 `@theme`, design-tool variable exports (`tokens/figma-variables.json`), and 7 CSS-variable-first React/TSX templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md@latest add broadsheet --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/broadsheet.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent, then request the complete Broadsheet skill bundle:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "broadsheet" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Dark Mode (Default) | Broadsheet Paper (`.light`) |
| :--- | :--- | :--- | :--- |
| **Editorial Canvas** | `--background` | `#111114` | `#fafaf9` |
| **Recessed CMS Frame** | `--app-bg` | `#0b0b0e` | `#f3f2ef` |
| **Slate Tile / Card** | `--surface` / `--card` | `#1c1c21` | `#ffffff` |
| **Primary Ink** | `--foreground` | `#f4f4f6` | `#111114` |
| **Secondary Metadata** | `--muted-foreground` | `#9e9ea8` | `#5c5c66` |
| **Primary CTA / Accent** | `--primary` / `--accent` | `#3cffd0` (`#0b0d0e` AAA ink) | `#0f766e` (`#ffffff` AA ink) |
| **Secondary Highlight** | `--highlight` | `#6c2eff` (`#ffffff` AA ink) | `#5b21b6` (`#ffffff` AAA ink) |
| **Link Hover Signal** | `--bs-link-hover` | `#60a5fa` | `#1d4ed8` |
| **Review / Embargo** | `--warning` | `#fbbf24` | `#a16207` |
| **Correction / Alert** | `--destructive` | `#fb7185` | `#be123c` |
| **1px Structural Hairline** | `--border` | `rgba(244, 244, 246, 0.18)` | `#d6d5d0` |

- **Typography**: `Space Grotesk` (`--font-display`, bold tight-tracked headlines), `Inter` (`--font-sans`, reading prose & workspace UI), and `JetBrains Mono` (`--font-mono`, UPPERCASE `tabular-nums` timestamps, kickers, and review scores).
- **Geometry**: Rounded `1.25rem` (`20px`) default StoryStream tile radius (`geometry: "rounded"` in `lint.json`), `24px` color-block feature tiles & primary CTA pills, `4px` typewriter inputs & photo frames, `9999px` category pills, and **zero soft drop shadows**.
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack Inventory (27 UTF-8 Files)

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs (10)** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting (6)** | `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/EditorialStreamShell.tsx`, `templates/StoryStreamTimeline.tsx`, `templates/FeatureBlockCard.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Legal (4)** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Space_Grotesk` (`--font-space-grotesk`), `Inter` (`--font-inter`), and `JetBrains_Mono` (`--font-jetbrains-mono`) in `src/app/layout.tsx` and attach `.bs-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose front pages, StoryStream feeds, and CMS desks with `templates/*.tsx` and semantic `var(--...)` tokens for automatic Dark ↔ Light Paper parity.
4. Run `npx uikits-md check broadsheet --dir .` and `npx tsc --noEmit` before shipping.
