# Aether — Weightless Frontier (`uikit-aether` v2.2.0)

Commercial-grade frontier AI & autonomous agent platform UI Skill Pack built on optical `#ffffff` / `#f8f9fc` light surfaces, obsidian `#121317` / `#18191d` dark surfaces, `#3279f9` luminous frontier cobalt, `#0ebc5f` telemetry emerald, procedural `<OrbitalParticleCanvas />` radial dot-wave backdrops, `9999px` pill CTAs, `24px` bento cards, a keyboard-accessible 4-surface agent switcher, a faceted workflow directory, a 4-tier pricing grid, full W3C DTCG tokens, Tailwind v4 `@theme`, `tokens/figma-variables.json`, and 7 CSS-variable-first TSX templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md add aether --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/aether.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent, then retrieve the skill pack:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "aether" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Light Mode | Dark Mode |
| :--- | :--- | :--- | :--- |
| **Page Canvas** | `--background` | `#ffffff` | `#121317` |
| **App Workspace** | `--app-bg` | `#f8f9fc` | `#0e0f12` |
| **Surface / Card** | `--surface` / `--card` | `#f8f9fc` | `#18191d` |
| **Surface High / Chips** | `--secondary` | `#eff2f7` | `#212226` |
| **Primary Ink** | `--foreground` | `#121317` | `#f8f9fc` |
| **Muted Ink** | `--muted-foreground` | `#45474d` | `#b2bbc5` |
| **Frontier Accent** | `--accent` | `#3279f9` | `#8ab4f8` |
| **Verified Highlight** | `--highlight` | `#0ebc5f` | `#81c995` |
| **Destructive Alert** | `--destructive` | `#d93025` | `#f28b82` |
| **Warning Alert** | `--warning` | `#b45309` | `#fbbf24` |

- **Typography**: `Plus Jakarta Sans` (`--font-sans` / `--font-display`, weights `400`, `500`, `600`) and `JetBrains Mono` (`--font-mono`, `tabular-nums`).
- **Geometry**: `pill-and-24` (`--radius: 1rem` default panes, `24px` bento cards, `9999px` pill CTAs; `geometry: "pill-and-24"` in `lint.json`).
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack File Overview

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `DATA_VIZ.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting** | `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/ScrollReveal.tsx`, `templates/OrbitalParticleCanvas.tsx`, `templates/AgentSurfaceSwitcher.tsx`, `templates/UseCaseFilterGrid.tsx`, `templates/PlanTierGrid.tsx`, `templates/EditorialBentoCard.tsx`, `templates/Sparkline.tsx` |
| **Governance & Legal** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Plus_Jakarta_Sans` (`--font-jakarta`) and `JetBrains_Mono` (`--font-jetbrains-mono`) in `src/app/layout.tsx` and attach both CSS variable classes to `<html>`.
2. Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`.
3. Build surfaces with `templates/*.tsx` and semantic `var(--...)` classes so `[data-theme="dark"]` / `.dark` switches seamlessly.
4. Run `npx uikits-md check aether --dir .` and `npx tsc --noEmit` before shipping.
