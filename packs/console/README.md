# Console — Internal Ops (`uikit-console` v2.2.0)

Commercial-grade internal-tools app builder and CI/CD automation UI Skill Pack. Anchors engineering operations on a warm bone canvas (`#f5f4f0`) with pure white inspector panes (`#ffffff`), a warm charcoal top chrome bar (`#1c1b19`), warm stone hairline grids (`#d8d5ce`), decisive blue primary actions (`#2563eb` with `#ffffff` ink, `5.17:1 AA`), compact `4px` (`0.25rem`) utilitarian radii paired with pill action buttons, `Inter` + `JetBrains Mono` typography, full warm charcoal Dark mode (`#141413` / `#1e1d1b` / `#f3f2ee` / `#60a5fa`) parity, W3C DTCG tokens, CSS v4 `@theme` bridge, design variables JSON, and **7 CSS-variable-first TypeScript templates**.

---

## Installation

### 1. Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md@latest add console --platform all --out .
npm install @phosphor-icons/react
```

### 2. Via shadcn-Compatible Registry CLI
```bash
npx shadcn@latest add https://uikits.tech/r/console.json
```

### 3. Via MCP Server (`@uikits-md/mcp`)
Invoke `get_ui_kit_skill` with `{ "kitId": "console" }` or inspect individual artifacts via `get_ui_kit_file` (`kitId: "console"`, `path: "tokens.css"`).

---

## Core Palette & Dual-Mode Matrix

| Role | Semantic Token | Light Mode (Default) | Dark Mode (`.dark`) |
| :--- | :--- | :--- | :--- |
| **Workspace Canvas** | `--background` / `--cn-bg` | `#f5f4f0` (Warm bone) | `#141413` (Warm charcoal) |
| **Navigation Rail** | `--app-bg` / `--cn-app-bg` | `#eceae3` | `#10100f` |
| **Query / Table Gutter** | `--cn-gutter` / `--muted` | `#efede7` | `#191816` / `#252421` |
| **Inspector Pane** | `--surface` / `--card` | `#ffffff` | `#1e1d1b` |
| **Top Operational Chrome** | `--cn-chrome` | `#1c1b19` (`#f5f4f0` ink) | `#10100f` (`#f3f2ee` ink) |
| **Primary Ink** | `--foreground` / `--cn-ink` | `#1c1b19` (`15.64:1 AAA`) | `#f3f2ee` (`16.46:1 AAA`) |
| **Muted Telemetry** | `--muted-foreground` | `#635f57` (`5.77:1 AA`) | `#a3a097` (`6.44:1 AA`) |
| **Decisive Primary Blue** | `--primary` / `--accent` | `#2563eb` (`#ffffff` ink, `5.17:1 AA`) | `#60a5fa` (`#141413` ink, `7.25:1 AAA`) |
| **Utilitarian Pill Highlight** | `--highlight` | `#1c1b19` (`#f5f4f0` ink) | `#f3f2ee` (`#141413` ink) |
| **Passed / OK Status** | `--success` | `#047857` | `#34d399` |
| **Queued / Warning** | `--warning` | `#b45309` | `#fbbf24` |
| **Failed / SQL Error** | `--destructive` | `#be123c` (`#ffffff` ink) | `#fb7185` (`#141413` ink) |
| **Hairline Grid Divider** | `--border` / `--cn-border` | `#d8d5ce` | `#2e2d29` |

- **Typography**: `Inter` (`--font-sans` / `--font-display`, weights `300`–`600`) for architectural display headlines and crisp operational labels; `JetBrains Mono` (`--font-mono`, strict `tabular-nums`) for SQL/API editors, commit SHAs, build durations, row counts, and keyboard shortcuts.
- **Geometry**: Compact utilitarian `0.25rem` (`4px`) radii on panes, code wells, inputs, and matrix rows (`geometry: "rounded"` in `lint.json`), `6px` on floating drawers/palettes, and `9999px` on crisp utilitarian pill actions.
- **Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, CSS v4 `@theme`, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack Inventory (27 UTF-8 Files)

| Group | Count | Files |
| :--- | :--- | :--- |
| **Core Specifications & Governance** | 10 | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md` |
| **Release & Legal Docs** | 4 | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |
| **Tokens, Bridge & Linting** | 6 | `tokens.css`, `tokens/tokens.json` (83 W3C DTCG tokens), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json` (22 Light/Dark vars), `lint.json`, `meta.json` |
| **TypeScript UI Templates** | 7 | `templates/InternalOpsShell.tsx`, `templates/QueryBuilderPanel.tsx`, `templates/BuildPipelineMatrix.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |

---

## Quick Verification

```bash
npx uikits-md check console --dir .
./node_modules/.bin/tsc --noEmit
```
