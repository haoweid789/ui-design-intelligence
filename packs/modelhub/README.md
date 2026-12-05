# Modelhub — Open ML Registry (`uikit-modelhub` v2.2.0)

Commercial-grade developer-dense open-weight ML model hub, dataset catalog, and local runner CLI registry UI Skill Pack. Pairs pure white `#ffffff` canvases, `#f7f8fa` card headers, and crisp `1px` `#e5e7eb` hairlines with jet `#111827` ink and black pill actions, warm amber `#d97706` registry tags (`#111827` dark-on-amber AA contrast), `IBM Plex Mono` repository slugs and SHA-256 digests, live interactive inference playgrounds, full `#0c0e12` Dark Mode parity, W3C DTCG tokens, Tailwind CSS v4 `@theme`, design-tool variables (`tokens/figma-variables.json`), and 7 CSS-variable-first TypeScript templates.

## Installation

### Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md@latest add modelhub --platform all --out .
```

### Via shadcn-Compatible Registry CLI
```bash
npx shadcn@latest add https://uikits.tech/r/modelhub.json
```

### Via MCP Server (`@uikits-md/mcp`)
Invoke `get_ui_kit_skill` with `{ "id": "modelhub" }` or retrieve individual files via `get_ui_kit_file` (`id: "modelhub"`, `file: "tokens.css"`).

### Peer Dependencies
```bash
npm install @phosphor-icons/react
```

## Palette Overview

| Role | Semantic Token | Light Mode (Default) | Dark Mode (`.dark`) |
| :--- | :--- | :--- | :--- |
| **Canvas** | `--background` | `#ffffff` | `#0c0e12` |
| **Card Header / Surface** | `--surface` | `#f7f8fa` | `#141820` |
| **Card Body** | `--card` | `#ffffff` | `#141820` |
| **Raised / Muted Well** | `--muted` / `--popover` | `#f1f3f6` / `#ffffff` | `#1a202b` |
| **Primary Ink** | `--foreground` | `#111827` | `#f3f4f6` |
| **Muted Metadata** | `--muted-foreground` | `#4b5563` | `#9ca3af` |
| **Primary Action Pill** | `--primary` / `--highlight` | `#111827` (ink `#ffffff`) | `#f3f4f6` (ink `#0c0e12`) |
| **Warm Amber Accent** | `--accent` | `#d97706` (ink `#111827`) | `#f59e0b` (ink `#0c0e12`) |
| **Amber Label Ink** | `--mh-amber-ink` | `#92400e` (on `#fffbeb`) | `#f59e0b` (on amber wash) |
| **Dataset Blue** | `--mh-blue` | `#1d4ed8` | `#60a5fa` |
| **Verified Emerald** | `--success` | `#047857` | `#34d399` |
| **Gated / Error Rose** | `--destructive` | `#be123c` | `#f43f5e` |
| **Structural Hairline** | `--border` | `#e5e7eb` | `rgba(255, 255, 255, 0.10)` |

## Pack Inventory (27 UTF-8 Files)

| Group | Files |
| :--- | :--- |
| **Specifications & Governance (14)** | `SKILL.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting (6)** | `tokens.css`, `tokens/tokens.json` (W3C DTCG, 79 tokens), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json` (22 dual-mode vars), `lint.json`, `meta.json` |
| **TypeScript Templates (7)** | `templates/RegistryHubShell.tsx`, `templates/ModelCardTable.tsx`, `templates/InferenceSandboxPanel.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |

## Quick Setup

1. Load `Inter` (`400`, `500`, `600`, `700`) and `IBM_Plex_Mono` (`400`, `500`, `600`) in `src/app/layout.tsx` and apply `.mh-root`.
2. Import `tokens.css` and `tokens/tailwind.css` right after `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose open-weight model hubs, CLI runner docs, and live inference sandboxes using the 7 templates in `templates/`.
4. Run `npx uikits-md check modelhub --dir .` before shipping.
