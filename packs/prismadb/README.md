# Prismadb — TypeScript ORM (`uikit-prismadb` v2.2.0)

Commercial-grade TypeScript ORM, declarative schema studio, migration deploy console, and connection accelerator UI Skill Pack. Layers soft white stacked-paper cards (`#ffffff`, `0.75rem` radius, crisp `1px solid #e5e7eb` hairlines) over subtle cool drafting grain (`#f9fafb`), paired with decisive near-black pill actions (`#111827`, `#ffffff` ink at `17.74:1 AAA`), accessible teal primary signals (`#0f766e`, `#ffffff` ink at `5.47:1 AA`), indigo foreign-key relation highlights (`#4f46e5`, `#ffffff` ink at `6.29:1 AA`), `Space Grotesk` + `Inter` + `JetBrains Mono` typography, deep-slate Dark Mode (`#0c1017` / `#151b26` / `#f3f6fa` / `#2dd4bf`), W3C DTCG tokens, CSS v4 `@theme` bridge, design-tool variables JSON, and **7 CSS-variable-first TypeScript templates**.

---

## Installation

### 1. Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md add prismadb --platform all --out .
npm install @phosphor-icons/react
```

### 2. Via shadcn-Compatible Registry CLI
```bash
npx shadcn@latest add https://uikits.tech/r/prismadb.json
```

### 3. Via `uikits-md` MCP Server (`@uikits-md/mcp`)
Configure `@uikits-md/mcp` in your coding agent and invoke:
- `get_ui_kit_skill` with `{ "kitId": "prismadb" }`
- `get_ui_kit_file` with `{ "kitId": "prismadb", "path": "tokens.css" }`
- `run_ui_check` with `{ "kitId": "prismadb", "dir": "." }`

---

## Core Palette & Dual-Mode Matrix

| Role | Semantic Token | Light Mode (Default) | Dark Mode (`.dark`) |
| :--- | :--- | :--- | :--- |
| **Drafting Canvas** | `--background` / `--pm-bg` | `#f9fafb` | `#0c1017` |
| **Recessed Studio Rail** | `--app-bg` / `--pm-app-bg` | `#f3f4f6` | `#080b10` |
| **Stacked Paper Card** | `--surface` / `--card` | `#ffffff` | `#151b26` |
| **Popover / Palette** | `--popover` | `#ffffff` | `#1c2433` |
| **Deep Code Well** | `--pm-code-bg` | `#0c1017` | `#080b10` |
| **Primary Deep Ink** | `--foreground` / `--pm-ink` | `#111827` (`16.98:1 AAA`) | `#f3f6fa` (`17.58:1 AAA`) |
| **Muted Annotations** | `--muted-foreground` | `#4b5563` (`7.56:1 AAA`) | `#94a3b8` (`7.43:1 AAA`) |
| **Primary Pill CTA** | `--pm-pill` | `#111827` (`#ffffff`, `17.74:1 AAA`) | `#f3f6fa` (`#0c1017`, `17.58:1 AAA`) |
| **Accessible Teal Accent** | `--primary` / `--accent` | `#0f766e` (`#ffffff`, `5.47:1 AA`) | `#2dd4bf` (`#0c1017`, `10.24:1 AAA`) |
| **Indigo Relation Highlight** | `--highlight` | `#4f46e5` (`#ffffff`, `6.29:1 AA`) | `#818cf8` (`#0c1017`, `6.39:1 AA`) |
| **Structural Hairline** | `--border` / `--pm-border` | `#e5e7eb` | `#242e40` |

- **Typography**: `Space Grotesk` (`500`–`600`) for display headlines and card titles, `Inter` (`400`–`600`) for UI navigation and body prose, and `JetBrains Mono` (`tabular-nums`) for `schema.pmdb` models, TypeScript queries, SQL plans, and pool latency.
- **Geometry**: Rounded `0.75rem` (`12px`) default card radius (`geometry: "rounded"` in `lint.json`), `8px` chips/inputs, `18px` showcase cards, `24px` framed drafting bands, and `9999px` pill CTAs.

---

## Pack Inventory (27 UTF-8 Files)

| Category | Count | Files Included |
| :--- | :--- | :--- |
| **Core Specs & Governance** | 10 | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md` |
| **Release & Legal Docs** | 4 | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |
| **Machine Tokens & Lint** | 6 | `tokens.css`, `tokens/tokens.json` (74 W3C DTCG tokens), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json` (21 Light/Dark vars), `lint.json`, `meta.json` |
| **TSX Templates** | 7 | `templates/OrmStudioShell.tsx`, `templates/SchemaRelationDiagram.tsx`, `templates/TypedQueryEditor.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |

---

## Quick Setup & Verification

1. Load `Space_Grotesk`, `Inter`, and `JetBrains_Mono` in `src/app/layout.tsx` and apply `.pm-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` directly below your root stylesheet import in `src/app/globals.css`.
3. Compose ORM studios and landing showcases using the 7 starter templates in `templates/` with `@phosphor-icons/react`.
4. Verify before shipping:

```bash
npx uikits-md check prismadb --dir .
npx tsc --noEmit
```
