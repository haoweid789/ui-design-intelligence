# Forge — AI Code IDE (`uikit-forge` v2.2.0)

Commercial-grade tactile obsidian AI code editor and block command terminal UI Skill Pack. Pairs warm obsidian `#111113` canvases, `#141417` recessed line-number gutters, and `#18181c` elevated panes with crisp `rgba(255, 255, 255, 0.09)` split dividers, warm amber `#f59e0b` focal controls (`#111113` AAA ink), `#38bdf8` sky syntax highlights, semantic emerald/rose patch diff queues, full warm code paper (`#f7f7f5`) Light mode parity, W3C DTCG tokens, Tailwind CSS v4 `@theme`, design-tool variables (`tokens/figma-variables.json`), and 7 CSS-variable-first TypeScript templates.

## Installation

### Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md@latest add forge --platform all --out .
```

### Via shadcn-Compatible Registry CLI
```bash
npx shadcn@latest add https://uikits.tech/r/forge.json
```

### Via MCP Server (`@uikits-md/mcp`)
Invoke `get_ui_kit_skill` with `{ "id": "forge" }` or fetch individual files via `get_ui_kit_file` (`id: "forge"`, `file: "tokens.css"`).

### Peer Dependencies
```bash
npm install @phosphor-icons/react
```

## Palette Overview

| Role | Semantic Token | Dark Mode (Default) | Light Mode (`.light`) |
| :--- | :--- | :--- | :--- |
| **Canvas** | `--background` | `#111113` | `#f7f7f5` |
| **Workbench Frame** | `--app-bg` | `#0c0c0e` | `#efefeb` |
| **Editor Gutter** | `--fg-gutter` | `#141417` | `#f1f1ed` |
| **Elevated Pane** | `--surface` / `--card` | `#18181c` | `#ffffff` |
| **Raised Dialog** | `--popover` / `--muted` | `#1f1f25` | `#f3f2ee` |
| **Primary Ink** | `--foreground` | `#ededf0` | `#141416` |
| **Muted Metadata** | `--muted-foreground` | `#8e8e9a` | `#575764` |
| **Warm Amber Primary** | `--primary` / `--accent` | `#f59e0b` (ink `#111113`) | `#b45309` (ink `#ffffff`) |
| **Sky Syntax Highlight** | `--highlight` | `#38bdf8` | `#0369a1` |
| **Diff Add / Pass** | `--success` | `#22c55e` | `#15803d` |
| **Diff Remove / Error** | `--destructive` | `#f43f5e` | `#be123c` |
| **Split Hairline** | `--border` | `rgba(255, 255, 255, 0.09)` | `rgba(20, 20, 22, 0.11)` |

## Pack Inventory (27 UTF-8 Files)

| Group | Files |
| :--- | :--- |
| **Specifications & Governance (14)** | `SKILL.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting (6)** | `tokens.css`, `tokens/tokens.json` (W3C DTCG, 74 tokens), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json` (21 dual-mode vars), `lint.json`, `meta.json` |
| **TypeScript Templates (7)** | `templates/IdeWorkbenchShell.tsx`, `templates/PatchDiffViewer.tsx`, `templates/BlockTerminalPanel.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |

## Quick Setup

1. Load `Inter` (`400`, `500`, `600`) and `JetBrains_Mono` (`400`, `500`, `600`) in `src/app/layout.tsx` and apply `.fg-root`.
2. Import `tokens.css` and `tokens/tailwind.css` right after `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose IDE workbenches, patch diff reviewers, and block terminals with the 7 templates in `templates/`.
4. Run `npx uikits-md check forge --dir .` before deploying.
