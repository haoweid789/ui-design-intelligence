# Folio — Block Workspace (`uikit-folio` v2.2.0)

Commercial-grade warm paper editorial UI Skill Pack for collaborative document studios, block-based wikis, AI note workspaces, and relational project databases. Built on `#ffffff` / `#f7f6f3` / `#f6f5f4` paper-to-stone surfaces, contextual pastel block tints, `"lnum", "ss01"` OpenType typography, whisper card elevation, full dual-mode Light & Dark semantic CSS tokens, W3C DTCG tokens, Tailwind v4 `@theme`, `tokens/figma-variables.json`, and 7 CSS-variable-first React/TSX templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md add folio --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/folio.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent, then request the full skill bundle:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "folio" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Light Mode | Dark Mode |
| :--- | :--- | :--- | :--- |
| **Document Canvas** | `--background` | `#ffffff` | `#191918` |
| **Warm Workspace Bed** | `--app-bg` | `#f7f6f3` | `#242423` |
| **Sidebar Rail / Toolbar** | `--surface` | `#f6f5f4` | `#20201f` |
| **Primary Ink** | `--foreground` | `#191918` | `#f4f4f2` |
| **Muted Metadata** | `--muted-foreground` | `#6f6e69` | `#a6a5a0` |
| **Primary Blue Accent** | `--accent` | `#2383e2` | `#4493f8` |
| **Completed Emerald** | `--highlight` | `#1f4d3a` | `#34d399` |
| **Destructive / Coral** | `--destructive` | `#eb5757` | `#f87171` |
| **Contextual Block Tints** | `--fl-tint-blue` / `amber` / `pink` / `green` | `#f2f9ff` / `#fff5ed` / `#fbebf4` / `#dbeddb` | `#132132` / `#261c12` / `#281520` / `#163628` |

- **Typography**: `Inter` (`--font-sans` with `"lnum" 1, "locl" 0, "ss01" 1`) and `JetBrains Mono` (`--font-mono`, `tabular-nums`).
- **Geometry**: Rounded editorial `0.375rem` (`6px`) default radius (`geometry: "rounded"` in `lint.json`), `12px` cards, whisper `--fl-shadow-card` depth.
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack File Overview

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `DATA_VIZ.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting** | `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/BlockWorkspaceShell.tsx`, `templates/BlockSlashEditor.tsx`, `templates/DatabaseRollupView.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Legal** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Inter` (`--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) in `src/app/layout.tsx` and apply `.fl-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose block editors, relational rollups, and command palettes with `templates/*.tsx` using semantic `var(--...)` classes so Light ↔ Dark parity works automatically.
4. Run `npx uikits-md check folio --dir .` and `npx tsc --noEmit` before shipping.
