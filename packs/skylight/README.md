# Skylight — Conversational AI (`uikit-skylight` v2.2.0)

Commercial-grade conversational AI and persona companion UI Skill Pack pairing an airy pale-sky `#f4f8ff` canvas, pure white `#ffffff` translucent cards, frosted glass prompt composers, quiet zinc `#f4f4f5` workspace shells, decisive near-black `#0f172a` pill CTAs, and restrained `#2563eb` royal sky blue interactive accents with full midnight-sky `#0d111a` Dark mode parity, W3C DTCG tokens, Tailwind v4 `@theme`, `tokens/figma-variables.json`, and 7 CSS-variable-first React/TSX templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md add skylight --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/skylight.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent, then request the complete Skylight skill bundle:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "skylight" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Light Mode (Default) | Dark Mode (`.dark`) |
| :--- | :--- | :--- | :--- |
| **Sky Canvas** | `--background` | `#f4f8ff` | `#0d111a` |
| **Zinc Workspace Shell** | `--app-bg` | `#f4f4f5` | `#0a0e16` |
| **Card / Response Surface** | `--surface` / `--card` | `#ffffff` | `#151c29` |
| **Frosted Prompt Glass** | `--sk-glass` | `rgba(255, 255, 255, 0.78)` | `rgba(21, 28, 41, 0.80)` |
| **Primary Ink** | `--foreground` | `#18181b` | `#f1f5f9` |
| **Secondary Metadata** | `--muted-foreground` | `#52525b` | `#94a3b8` |
| **Royal Sky Primary** | `--primary` / `--accent` | `#2563eb` (`#ffffff` ink) | `#60a5fa` (`#0d111a` ink) |
| **Decisive Pill CTA** | `--highlight` | `#0f172a` (`#ffffff` ink) | `#f1f5f9` (`#0d111a` ink) |
| **Validation Danger** | `--destructive` | `#dc2626` | `#f87171` |
| **Sky Structural Hairline** | `--border` | `#d7e2f2` | `rgba(241, 245, 249, 0.14)` |

- **Typography**: `Plus Jakarta Sans` (`--font-sans`, `--font-display`) paired with `JetBrains Mono` (`--font-mono`, strict `tabular-nums` for token counts, context limits, latencies, citations, and usage tables).
- **Geometry**: Rounded `1rem` (`16px`) default shell radius (`geometry: "rounded"` in `lint.json`), `1.5rem` (`24px`) frosted prompt composer, `0.75rem` (`12px`) controls, and `9999px` pill CTAs.
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack File Overview (27 Files)

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs (10)** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting (6)** | `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/ChatCompanionShell.tsx`, `templates/GlassPromptComposer.tsx`, `templates/PersonaCardGrid.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Legal (4)** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Plus_Jakarta_Sans` (`--font-plus-jakarta-sans`) and `JetBrains_Mono` (`--font-jetbrains-mono`) in `src/app/layout.tsx` and attach `.sk-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose chat workspaces, hero prompt composers, and persona directories with `templates/*.tsx` and semantic `var(--...)` tokens for automatic Light ↔ Dark parity.
4. Run `npx uikits-md check skylight --dir .` and `npx tsc --noEmit` before shipping.
