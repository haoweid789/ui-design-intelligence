# Silicon — GPU Compute (`uikit-silicon` v2.2.0)

Commercial-grade GPU compute and AI datacenter UI Skill Pack built on deep carbon surfaces (`#0a0c0a` / `#141814`), kinetic compute lime accents (`#76b900` paired strictly with `#0a0c0a` AAA dark ink), razor-sharp `2px` (`0.125rem`) hardware geometry, uppercase `Barlow Condensed` display headlines, and tabular `JetBrains Mono` TFLOPS telemetry.

Includes dual-mode Dark (default) and Light technical paper CSS tokens, W3C DTCG JSON tokens, Tailwind v4 `@theme` bridge, design-tool variables (`tokens/figma-variables.json`), `lint.json` anti-vibecode rules, 14 governance and engineering specs, and 7 CSS-variable-first TypeScript/React templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md add silicon --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/silicon.json
```

### 3. MCP Server Integration
Request the full skill pack from the `uikits-md` stdio MCP server:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "silicon" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Dark Mode (Default) | Light Mode |
| :--- | :--- | :--- | :--- |
| **Page Canvas** | `--background` | `#0a0c0a` | `#f7f8f6` |
| **Rack Shell Canvas** | `--app-bg` | `#060806` | `#eff2ed` |
| **Surface Band** | `--surface` | `#141814` | `#ffffff` |
| **Elevated Card** | `--card` | `#1a201a` | `#ffffff` |
| **Primary Ink** | `--foreground` | `#f4f7f4` (18.4:1 AAA) | `#111511` (17.5:1 AAA) |
| **Muted Metadata** | `--muted-foreground` | `#9fb09f` (8.5:1 AAA) | `#4b574b` (7.1:1 AAA) |
| **Primary / Accent** | `--primary` / `--accent` | `#76b900` (`#0a0c0a` ink, 8.6:1 AAA) | `#4d7c0f` (`#ffffff` ink, 5.1:1 AA) |
| **Highlight Peak** | `--highlight` | `#a3e635` (`#0a0c0a` ink, 13.7:1 AAA) | `#65a30d` |

- **Typography**: `Barlow Condensed` (`--font-display`, weights 500–800), `Inter` (`--font-sans`), `JetBrains Mono` (`--font-mono`, `tabular-nums`).
- **Geometry**: Sharp `0.125rem` (`2px`) default radius (`geometry: "sharp"`, `maxCornerRadiusRem: 0.25` in `lint.json`).
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## 27-File Pack Manifest

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs (10)** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting (6)** | `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/ComputeRackShell.tsx`, `templates/TflopsBenchmarkStage.tsx`, `templates/ArchitectureSpecTable.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Legal (4)** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Barlow_Condensed` (`weight: ["500", "600", "700", "800"]`), `Inter`, and `JetBrains_Mono` via `next/font/google` in `src/app/layout.tsx`.
2. Import `tokens.css` and `tokens/tailwind.css` right after `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose benchmark portals, driver registries, and cluster consoles using `templates/*.tsx` and semantic `var(--...)` classes.
4. Run `npx uikits-md check silicon --dir .` and `npx tsc --noEmit` to validate geometry, contrast, and type safety.
