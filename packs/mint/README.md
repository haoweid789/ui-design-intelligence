# Mint — Developer Docs (`uikit-mint` v2.2.0)

Commercial-grade developer documentation portal and interactive REST reference UI Skill Pack built on a reading-optimized pure white `#ffffff` drafting sheet, `#f8faf9` drafting-tint navigation rails, `#e4ebe8` hairline blueprint rules, `#0d9373` leaf-emerald active rails (`#0a7a5f` deep emerald AA small links), `#0284c7` sky HTTP method highlights, dark pine-charcoal `#0f1716` syntax code slabs, dual Light & Dark CSS tokens, W3C DTCG tokens, Tailwind v4 `@theme`, design-tool variable exports (`tokens/figma-variables.json`), and 7 CSS-variable-first React/TSX templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md@latest add mint --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/mint.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent, then request the Mint skill pack:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "mint" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Light Mode (Default) | Dark Mode (`.dark`) |
| :--- | :--- | :--- | :--- |
| **Reading Sheet Canvas** | `--background` | `#ffffff` | `#0b1110` |
| **Drafting Rail / Surface** | `--surface` / `--app-bg` | `#f8faf9` | `#121c1a` / `#080d0c` |
| **Raised Control Ground** | `--mt-surface-raised` | `#f1f5f3` | `#172421` |
| **Primary Ink** | `--foreground` | `#11181c` (`17.93:1 AAA`) | `#eef5f2` (`17.22:1 AAA`) |
| **Secondary / TOC Ink** | `--muted-foreground` | `#5a686e` (`5.77:1 AA`) | `#9db2aa` (`8.51:1 AAA`) |
| **Leaf-Emerald Active Rail** | `--primary` / `--accent` | `#0d9373` (`#0a7a5f` small text) | `#2dd4a8` (`#061a15` AAA ink) |
| **Sky HTTP Highlight** | `--highlight` / `--info` | `#0284c7` (`#0369a1` small text) | `#38bdf8` (`8.90:1 AAA`) |
| **Dark Syntax Code Slab** | `--mt-code-bg` / `--mt-code-fg` | `#0f1716` / `#eef5f2` | `#080d0c` / `#eef5f2` |
| **Blueprint Hairline Rule** | `--border` | `#e4ebe8` | `rgba(238, 245, 242, 0.10)` |

- **Typography**: `Inter` (`--font-sans`, `--font-display`) paired with `JetBrains Mono` (`--font-mono`, strict `tabular-nums` for routes, HTTP status codes, latencies, quotas, and line numbers).
- **Geometry**: Rounded `0.5rem` (`8px`) default cards, callouts, code slabs, and playground containers (`geometry: "rounded"` in `lint.json`), `6px` buttons/inputs, and `9999px` version/delta capsules.
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack Inventory (27 UTF-8 Files)

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs (10)** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting (6)** | `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/DocsPortalShell.tsx`, `templates/ApiPlaygroundPanel.tsx`, `templates/CalloutCodeCard.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Legal (4)** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Inter` (`--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) in `src/app/layout.tsx` and attach `.mt-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` directly after `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose 3-column docs portals, OpenAPI references, and Try-It playgrounds with `templates/*.tsx` and semantic `var(--...)` variables for seamless Light ↔ Dark parity.
4. Run `npx uikits-md check mint --dir .` and `npx tsc --noEmit` before deploying.
