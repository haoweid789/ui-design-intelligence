# Meridian — Enterprise Ops (`uikit-meridian` v2.2.0)

Commercial-grade enterprise intelligence, supply-chain ontology, real-time OLAP telemetry, and incident operations UI Skill Pack. Anchored on stark `#0b0d10` dark carbon grounds, `#13171d` instrument panels, `rgba(238, 242, 246, 0.12)` structural hairlines, `2px` sharp architectural geometry, `IBM Plex Mono` decimal eyebrows, Signal Amber (`#f5b700`) priority controls, Ice Telemetry Blue (`#4da6ff`) link highlights, and full daylight Light Mode (`#f4f6f8` / `#ffffff` / `#b45309`) parity.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md@latest add meridian --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/meridian.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding assistant, then request the Meridian skill pack:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "meridian" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Dark Mode (Default) | Light Mode (`.light`) |
| :--- | :--- | :--- | :--- |
| **Operations Canvas** | `--background` | `#0b0d10` | `#f4f6f8` |
| **Shell Backdrop** | `--app-bg` | `#080a0d` | `#ebeef2` |
| **Instrument Surface** | `--surface` / `--card` | `#13171d` | `#ffffff` |
| **Elevated Panel** | `--popover` / `--secondary` | `#1a2029` | `#eef1f5` |
| **Primary Ink** | `--foreground` | `#eef2f6` (`17.30:1`) | `#0f1419` (`18.51:1`) |
| **Muted Metadata** | `--muted-foreground` | `#8b95a5` (`6.43:1`) | `#4b5563` (`7.56:1`) |
| **Signal Amber CTA** | `--primary` / `--accent` | `#f5b700` (`#0b0d10` ink, `10.80:1`) | `#b45309` (`#ffffff` ink, `5.02:1`) |
| **Ice Telemetry Blue** | `--highlight` / `--focus-ring` | `#4da6ff` (`7.61:1`) | `#0369a1` (`5.93:1`) |
| **Crimson Alert** | `--destructive` | `#ef4444` (`#0b0d10` ink, `5.17:1`) | `#b91c1c` (`#ffffff` ink, `6.47:1`) |
| **Nominal Emerald** | `--success` | `#22c55e` (`7.89:1`) | `#15803d` (`5.02:1`) |
| **Structural Hairline** | `--border` | `rgba(238, 242, 246, 0.12)` | `rgba(15, 20, 25, 0.14)` |

- **Typography**: `Inter` (`--font-sans`, `--font-display`) paired with `IBM Plex Mono` (`--font-mono`, uppercase decimal eyebrows and strict `tabular-nums` for latencies, query costs, SLA percentages, and incident IDs).
- **Geometry**: Precision `0.125rem` (`2px`) default radius (`geometry: "sharp"`, `maxCornerRadiusRem: 0.25` in `lint.json`), `0px` flush split bands, and `4px` absolute cap on floating dialogs.
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack Inventory (27 UTF-8 Files)

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs (10)** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting (6)** | `tokens.css`, `tokens/tokens.json` (W3C DTCG, 69 tokens), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json` (21 dual-mode vars), `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/OperationsShell.tsx`, `templates/OntologyGraphPanel.tsx`, `templates/TelemetryIncidentTable.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Legal (4)** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Inter` (`--font-inter`) and `IBM_Plex_Mono` (`--font-ibm-plex-mono`) in `src/app/layout.tsx` and apply `.mr-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` directly after `@import "tailwindcss";` in `src/app/globals.css`.
3. Assemble operations consoles, ontology explorers, and telemetry queues using `templates/*.tsx` and semantic `var(--...)` custom properties.
4. Run `npx uikits-md check meridian --dir .` and `npx tsc --noEmit` before shipping.
