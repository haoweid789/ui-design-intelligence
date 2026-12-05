# Orchestra — Agent Graph (`uikit-orchestra` v2.2.0)

Commercial-grade multi-agent orchestration, tool-connector hub, and trace observability UI Skill Pack. Anchors dark control-room workflows on void slate-black (`#090d12`) and elevated decks (`#111822`) with `rgba(237, 242, 247, 0.10)` hairlines, ice-blue primary actions (`#38bdf8` paired with `#07131c` AAA ink), emerald active-step highlights (`#10b981`), ultra-light `Inter` display typography paired with `JetBrains Mono` telemetry, full ice-paper Light mode (`#f7fafc`) parity, W3C DTCG tokens, Tailwind CSS v4 `@theme`, design-tool variables (`tokens/figma-variables.json`), and 7 CSS-variable-first TypeScript templates.

## Installation

### Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md@latest add orchestra --platform all --out .
```

### Via shadcn-Compatible Registry CLI
```bash
npx shadcn@latest add https://uikits.tech/r/orchestra.json
```

### Via MCP Server (`@uikits-md/mcp`)
Invoke `get_ui_kit_skill` with `{ "id": "orchestra" }` or fetch individual files via `get_ui_kit_file` (`id: "orchestra"`, `file: "tokens.css"`).

### Peer Dependencies
```bash
npm install @phosphor-icons/react
```

## Palette Overview

| Role | Semantic Token | Dark Mode (Default) | Light Mode (`.light`) |
| :--- | :--- | :--- | :--- |
| **Canvas** | `--background` | `#090d12` | `#f7fafc` |
| **Rail Backdrop** | `--app-bg` | `#06090d` | `#edf2f7` |
| **Trace Gutter** | `--oc-gutter` | `#0c121a` | `#f0f5fa` |
| **Elevated Deck** | `--surface` / `--card` | `#111822` | `#ffffff` |
| **Raised Drawer** | `--popover` / `--muted` | `#172130` | `#edf3f8` |
| **Primary Ink** | `--foreground` | `#edf2f7` | `#0f172a` |
| **Muted Telemetry** | `--muted-foreground` | `#8899ad` | `#475569` |
| **Ice-Blue Primary** | `--primary` / `--accent` | `#38bdf8` (ink `#07131c`) | `#0369a1` CTA / `#0284c7` accent |
| **Emerald Active Step** | `--highlight` / `--success` | `#10b981` | `#047857` |
| **Retry / Latency Warn** | `--warning` | `#f59e0b` | `#b45309` |
| **Tool Error / Alert** | `--destructive` | `#f43f5e` (ink `#090d12`) | `#be123c` (ink `#ffffff`) |
| **Structural Hairline** | `--border` | `rgba(237, 242, 247, 0.10)` | `rgba(15, 23, 42, 0.11)` |

## Pack Inventory (27 UTF-8 Files)

| Group | Files |
| :--- | :--- |
| **Specifications & Governance (14)** | `SKILL.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting (6)** | `tokens.css`, `tokens/tokens.json` (W3C DTCG, 76 tokens), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json` (22 dual-mode vars), `lint.json`, `meta.json` |
| **TypeScript Templates (7)** | `templates/AgentGraphShell.tsx`, `templates/TraceWaterfallPanel.tsx`, `templates/ToolConnectorMatrix.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |

## Quick Setup

1. Load `Inter` (`200`, `300`, `400`, `500`, `600`) and `JetBrains_Mono` (`400`, `500`, `600`) in `src/app/layout.tsx` and apply `.oc-root`.
2. Import `tokens.css` and `tokens/tailwind.css` directly below `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose multi-agent control rooms, trace waterfalls, and tool hubs using the 7 templates in `templates/`.
4. Run `npx uikits-md check orchestra --dir .` before deploying.
