# Leafdb — Document Database (`uikit-leafdb` v2.2.0)

Commercial-grade cloud document database and vector search UI Skill Pack. Anchors developer studios on a deep evergreen-slate ground (`#001e2b`) with elevated canopy cards (`#062a3a`), frost-mint primary ink (`#f2f8f5`, `15.99:1 AAA`), vibrant spring-leaf primary actions (`#00ed64` strictly paired with `#001e2b` ink at `10.89:1 AAA`), deep forest green badges (`#00684a`), `Instrument Serif` editorial display accents paired with `Inter` UI copy and `JetBrains Mono` (`tabular-nums`) JSON pipelines, full crisp Light mode (`#ffffff` canvas, `#f5f9f7` surface, `#001e2b` ink, `#00684a` accessible forest accent) parity, W3C DTCG tokens, CSS v4 `@theme` bridge, design variables JSON, and **7 CSS-variable-first TypeScript templates**.

---

## Installation

### 1. Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md@latest add leafdb --platform all --out .
npm install @phosphor-icons/react
```

### 2. Via shadcn-Compatible Registry CLI
```bash
npx shadcn@latest add https://uikits.tech/r/leafdb.json
```

### 3. Via MCP Server (`@uikits-md/mcp`)
Invoke `get_ui_kit_skill` with `{ "kitId": "leafdb" }` or inspect individual pack files via `get_ui_kit_file` (`kitId: "leafdb"`, `path: "tokens.css"`).

---

## Core Palette & Dual-Mode Matrix

| Role | Semantic Token | Dark Mode (Default) | Light Mode (`.light`) |
| :--- | :--- | :--- | :--- |
| **Canopy Ground** | `--background` / `--lf-bg` | `#001e2b` (Evergreen-slate) | `#ffffff` (Crisp white) |
| **Navigation Rail** | `--app-bg` / `--lf-app-bg` | `#001620` | `#eff6f2` |
| **Pipeline / Table Gutter** | `--lf-gutter` | `#032433` | `#f5f9f7` |
| **Primary Card Surface** | `--surface` / `--card` | `#062a3a` | `#f5f9f7` |
| **Popover / Drawer** | `--popover` | `#0a3548` | `#ffffff` |
| **Primary Ink** | `--foreground` / `--lf-ink` | `#f2f8f5` (`15.99:1 AAA`) | `#001e2b` (`17.20:1 AAA`) |
| **Muted Telemetry** | `--muted-foreground` | `#8faab0` (`7.00:1 AAA` on bg) | `#4e6672` (`6.06:1 AA`) |
| **Primary Action Pill** | `--primary` / `--accent` | `#00ed64` (`#001e2b` ink, `10.89:1 AAA`) | `#00684a` (`#ffffff` ink, `6.82:1 AA`) |
| **Forest Highlight Badge** | `--highlight` | `#00684a` (`#f2f8f5` ink, `6.34:1 AA`) | `#00ed64` (`#001e2b` ink, `10.89:1 AAA`) |
| **Vector Search Stage** | `--chart-3` / `--lf-violet` | `#c084fc` | `#6d28d9` |
| **Rebalancing / Warning** | `--warning` | `#fbbf24` | `#b45309` |
| **Degraded / JSON Error** | `--destructive` | `#fb7185` (`#001e2b` ink) | `#be123c` (`#ffffff` ink) |
| **Evergreen Hairline** | `--border` / `--lf-border` | `#133b4d` | `#d4e2dc` |

- **Typography**: `Instrument Serif` (`--font-display`, weight `400`, normal/italic) for editorial headlines; `Inter` (`--font-sans`, weights `400`–`600`) for product controls and documentation; `JetBrains Mono` (`--font-mono`, strict `tabular-nums`) for JSON aggregation stages, ObjectIds, shard latencies, and keycaps.
- **Geometry**: Rounded `0.5rem` (`8px`) cards, inputs, and pipeline wells (`geometry: "rounded"` in `lint.json`), `12px` drawers/palettes, and signature `9999px` full-pill action buttons.
- **Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, CSS v4 `@theme`, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack Inventory (27 UTF-8 Files)

| Group | Count | Files |
| :--- | :--- | :--- |
| **Core Specifications & Governance** | 10 | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md` |
| **Release & Legal Docs** | 4 | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |
| **Tokens, Bridge & Linting** | 6 | `tokens.css`, `tokens/tokens.json` (88 W3C DTCG tokens), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json` (22 Light/Dark vars), `lint.json`, `meta.json` |
| **TypeScript UI Templates** | 7 | `templates/DocumentDbShell.tsx`, `templates/AggregationPipelineCard.tsx`, `templates/ClusterTopologyGrid.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |

---

## Quick Verification

```bash
npx uikits-md check leafdb --dir .
./node_modules/.bin/tsc --noEmit
```
