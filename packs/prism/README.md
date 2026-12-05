# Prism — Product Analytics (`uikit-prism` v2.2.0)

Commercial-grade product analytics and business intelligence UI Skill Pack built around a pale ivory-cool hairline-ruled analytical sheet (`#fbfbfd`), pure white chart cards (`#ffffff`) framed by crisp `1px` rules (`#e5e5ef`), deep indigo-ink typography (`#181826`), decisive electric violet (`#7856ff`) primary tracks, warm coral (`#ff6b57`) comparison accents, emerald (`#10b981`) uplift indicators, `Space Grotesk` display headings paired with `JetBrains Mono` tabular figures, dual Light & Dark semantic tokens, W3C DTCG JSON, Tailwind CSS v4 `@theme`, design-tool variables, and 7 CSS-variable-first React/TSX templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md@latest add prism --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/prism.json
```

### 3. MCP Server Integration
Connect the `uikits-md` stdio MCP server in your coding agent, then request the complete Prism pack:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "prism" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Light Mode (Default) | Dark Mode (`.dark`) |
| :--- | :--- | :--- | :--- |
| **Analytical Canvas** | `--background` | `#fbfbfd` | `#0e0e16` |
| **Workspace Chrome** | `--app-bg` | `#f4f4fa` | `#12121d` |
| **Chart Card Surface** | `--surface` / `--card` | `#ffffff` | `#171723` |
| **Primary Indigo Ink** | `--foreground` | `#181826` | `#f4f4fa` |
| **Muted Metadata Ink** | `--muted-foreground` | `#62627a` | `#9d9db8` |
| **Primary Electric Violet** | `--primary` / `--accent` | `#7856ff` (`#ffffff` ink) | `#9175ff` (`#0e0e16` ink) |
| **Secondary Coral Accent** | `--highlight` | `#ff6b57` | `#ff8573` |
| **Positive Emerald Delta** | `--pr-emerald` / `--success` | `#10b981` / `#047857` ink | `#34d399` |
| **Structural Hairline** | `--border` / `--pr-hairline` | `#e5e5ef` | `rgba(244, 244, 250, 0.11)` |

- **Typography**: `Space Grotesk` (`--font-sans`, `--font-display`) paired with `JetBrains Mono` (`--font-mono`, strict `tabular-nums` for funnel counts, conversion rates, retention cells, p-values, and event timestamps).
- **Geometry**: Rounded `0.5rem` (`8px`) chart card radius (`geometry: "rounded"` in `lint.json`), `6px` controls and inputs, `4px` cohort cells, `12px` modals, and `9999px` filter chips.
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack Inventory (27 UTF-8 Files)

| Category | Files Included |
| :--- | :--- |
| **Execution & Architecture Specs (10)** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Governance (6)** | `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/AnalyticsStudioShell.tsx`, `templates/ConversionFunnelChart.tsx`, `templates/RetentionCohortMatrix.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Documentation & Legal (4)** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Space_Grotesk` (`--font-space-grotesk`) and `JetBrains_Mono` (`--font-jetbrains-mono`) in `src/app/layout.tsx` and apply `.pr-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` directly below `@import "tailwindcss";` in `src/app/globals.css`.
3. Build funnels, cohort grids, and event workspaces with `templates/*.tsx` and semantic `var(--...)` tokens for automatic Light/Dark parity.
4. Run `npx uikits-md check prism --dir .` and `npx tsc --noEmit` before deploying.
