# Clarity — Answer Engine (`uikit-clarity` v2.2.0)

Editorial monochrome and teal-navy answer engine UI Skill Pack engineered for AI research workspaces, grounded source synthesis, centered floating prompt composers, `⌘K` knowledge launchers, and calm paper-white reading surfaces. Built around a warm paper canvas (`#fcfcfa`), quiet tonal surfaces (`#f3f3ee`), deep teal-navy ink (`#13343b`), accessible Clarity teal accents (`#20808d`), obsidian-slate highlights (`#0f172a`), `Instrument Serif` editorial headlines paired with `Inter` UI chrome and `JetBrains Mono` tabular citations, full Light & Dark semantic tokens, W3C DTCG JSON, Tailwind CSS v4 `@theme`, design-tool variables, and **7 CSS-variable-first TypeScript templates**.

---

## Installation

### 1. Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md@latest add clarity --platform all --out .
npm install @phosphor-icons/react
```

### 2. Via shadcn CLI Registry
```bash
npx shadcn@latest add https://uikits.tech/r/clarity.json
```

### 3. Via `uikits-md` MCP Server
Configure the `@uikits-md/mcp` stdio server in your coding agent, then request the Clarity pack:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kitId": "clarity" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Light Mode (Default) | Dark Mode (`.dark`) |
| :--- | :--- | :--- | :--- |
| **Paper Canvas** | `--background` / `--cl-bg` | `#fcfcfa` | `#14181a` |
| **Workspace Rail** | `--app-bg` | `#f6f6f2` | `#171c1f` |
| **Tonal Surface** | `--surface` / `--cl-surface` | `#f3f3ee` | `#1d2326` |
| **Prompt & Source Card** | `--card` / `--cl-card` | `#ffffff` | `#20272b` |
| **Teal-Navy Ink** | `--foreground` / `--cl-ink` | `#13343b` (`12.92:1 AAA`) | `#eef3f4` (`15.96:1 AAA`) |
| **Muted Provenance** | `--muted-foreground` | `#4f686e` (`5.78:1 AA`) | `#92a6ab` (`7.03:1 AAA`) |
| **Clarity Teal Primary** | `--primary` / `--accent` | `#20808d` (`#ffffff` ink, `4.63:1 AA`) | `#38b2c2` (`#14181a` ink, `7.07:1 AAA`) |
| **Obsidian Highlight** | `--highlight` | `#0f172a` (`#fcfcfa` ink, `17.38:1 AAA`) | `#e2ecee` (`#14181a` ink, `14.86:1 AAA`) |
| **Hairline Divider** | `--border` / `--cl-hairline` | `#dde3e4` / `rgba(19,52,59,0.12)` | `#2a3338` / `rgba(238,243,244,0.11)` |

- **Typography**: `Instrument Serif` (`--font-display`) for editorial research headlines, `Inter` (`--font-sans`) for workspace controls and `64ch`–`68ch` reading columns, and `JetBrains Mono` (`--font-mono`, strict `tabular-nums`) for numbered inline citation pills (`[1]`), timestamps, latencies, and telemetry figures.
- **Geometry**: Rounded `0.75rem` (`12px`) default card radius (`geometry: "rounded"` in `lint.json`), `8px` inputs and rail items, `16px` dialogs, `20px` floating prompt composer, and `9999px` pill controls and citation chips.
- **Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack Inventory (27 UTF-8 Files)

| Category | Count | Files Included |
| :--- | :--- | :--- |
| **Execution & Architecture Specs** | 10 | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Governance** | 6 | `tokens.css`, `tokens/tokens.json` (79 W3C DTCG tokens), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json` (Light/Dark), `lint.json`, `meta.json` |
| **Drop-In TSX Templates** | 7 | `templates/AnswerEngineShell.tsx`, `templates/CitationThreadPanel.tsx`, `templates/FloatingPromptBar.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Documentation & Legal** | 4 | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Verification

```bash
npx uikits-md check clarity --dir .
npx tsc --noEmit
```
