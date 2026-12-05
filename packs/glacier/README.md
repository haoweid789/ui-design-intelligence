# Glacier — Data Cloud (`uikit-glacier` v2.2.0)

Commercial-grade enterprise data warehouse, SQL analytics workbench, and compute credit governance UI Skill Pack. Alternates crisp pure-white (`#ffffff`) and cool ice-grey (`#f2f6fa`) architectural bands with deep slate ink (`#0f1d2e`, `17.00:1 AAA`), arctic navy (`#071828`) footers and SQL decks, decisive sky-blue actions (`#0284c7` primary / `#0369a1` deep text & hover at `5.93:1 AA`), luminous cyan highlights (`#0ea5e9`), heavy `Space Grotesk` two-tone display headers, `Inter` body prose, `JetBrains Mono` (`tabular-nums`) credit and TB telemetry, full arctic-night Dark mode (`#09111a` / `#111d2c` / `#edf4fb` / `#38bdf8` with `#09111a` ink at `8.86:1 AAA`), W3C DTCG tokens, CSS v4 `@theme` bridge, design variables JSON, and **7 CSS-variable-first TypeScript templates**.

---

## Installation

### 1. Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md@latest add glacier --platform all --out .
npm install @phosphor-icons/react
```

### 2. Via shadcn-Compatible Registry CLI
```bash
npx shadcn@latest add https://uikits.tech/r/glacier.json
```

### 3. Via MCP Server (`@uikits-md/mcp`)
Invoke `get_ui_kit_skill` with `{ "kitId": "glacier" }` or inspect individual files via `get_ui_kit_file` (`kitId: "glacier"`, `path: "tokens.css"`).

---

## Core Palette & Dual-Mode Matrix

| Role | Semantic Token | Light Mode (Default) | Dark Mode (`.dark`) |
| :--- | :--- | :--- | :--- |
| **Primary Canvas** | `--background` / `--gl-bg` | `#ffffff` (Pure arctic white) | `#09111a` (Deep arctic night) |
| **Cool Band & Surface** | `--surface` / `--gl-surface` | `#f2f6fa` (Cool ice-grey) | `#111d2c` (Midnight slate) |
| **Navigation Rail** | `--app-bg` / `--gl-app-bg` | `#ebf1f7` | `#060d15` |
| **Elevated Data Card** | `--card` / `--gl-card` | `#ffffff` | `#111d2c` |
| **Arctic Footer & SQL Well** | `--gl-navy` / `--gl-code-bg` | `#071828` (`#ffffff` ink, `17.94:1`) | `#050b12` (`#edf4fb` ink, `17.90:1`) |
| **Primary Ink** | `--foreground` / `--gl-ink` | `#0f1d2e` (`17.00:1 AAA`) | `#edf4fb` (`17.11:1 AAA`) |
| **Muted Telemetry** | `--muted-foreground` | `#4c637a` (`6.23:1 AA`) | `#8ea7bf` (`6.82:1 AA`) |
| **Decisive Sky Blue** | `--primary` / `--accent` | `#0284c7` (`#ffffff` ink; hover/link `#0369a1` `5.93:1 AA`) | `#38bdf8` (`#09111a` ink, `8.86:1 AAA`) |
| **Glacier Highlight** | `--highlight` | `#0ea5e9` (`#0f1d2e` ink, `6.13:1 AA`) | `#0ea5e9` (`#09111a` ink, `6.66:1 AA`) |
| **Running / Healthy** | `--success` | `#047857` | `#34d399` |
| **Budget Warning** | `--warning` | `#b45309` | `#fbbf24` |
| **Query / Cap Error** | `--destructive` | `#be123c` (`#ffffff` ink) | `#fb7185` (`#09111a` ink) |
| **Cool Hairline Border** | `--border` / `--gl-border` | `#d7e3ee` | `#1f3247` |

- **Typography**: `Space Grotesk` (`--font-display`, weights `500`–`700`) for compressed two-tone geometric display headers; `Inter` (`--font-sans`, weights `400`–`700`) for body copy, tables, and controls; `JetBrains Mono` (`--font-mono`, strict `tabular-nums`) for SQL worksheets, compute credits, TB storage meters, and keycaps.
- **Geometry**: Crisp rounded `0.5rem` (`8px`) radii on warehouse cards, SQL decks, and inputs (`geometry: "rounded"` in `lint.json`), `4px` on compact tags and storage cards, `12px` on spotlight panels, and `9999px` on decisive uppercase pill CTAs and filter tabs.
- **Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, CSS v4 `@theme`, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack Inventory (27 UTF-8 Files)

| Group | Count | Files |
| :--- | :--- | :--- |
| **Core Specifications & Governance** | 10 | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md` |
| **Release & Legal Docs** | 4 | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |
| **Tokens, Bridge & Linting** | 6 | `tokens.css`, `tokens/tokens.json` (87 W3C DTCG tokens), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json` (22 Light/Dark vars), `lint.json`, `meta.json` |
| **TypeScript UI Templates** | 7 | `templates/DataCloudShell.tsx`, `templates/WarehouseCostTable.tsx`, `templates/SqlQueryWorkbench.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |

---

## Quick Verification

```bash
npx uikits-md check glacier --dir .
./node_modules/.bin/tsc --noEmit
```
