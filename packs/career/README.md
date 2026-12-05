# Career — Tasks & Hiring (`uikit-career` v2.2.0)

Commercial-grade personal productivity, project checklist, and AI career/hiring tracker UI Skill Pack. Synthesizes calm warm off-white paper canvases (`#faf8f5`), floating pure white task and role cards (`#ffffff`), deep warm charcoal ink (`#1c1917`), tactile terracotta-coral primary actions (`#d93829` with `#f7b5a8` pressable lip), crisp dark action pills, and spring-emerald match-score rings (`#059669`). Ships complete dual Light & Dark semantic CSS tokens, W3C DTCG JSON, Tailwind CSS v4 `@theme`, design-tool variables (`tokens/figma-variables.json`), anti-vibecode linting (`lint.json`), and **7 CSS-variable-first React/TSX templates**.

---

## Installation

### 1. Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md add career --platform all --out .
npm install @phosphor-icons/react
```

### 2. Via shadcn CLI Registry
```bash
npx shadcn@latest add https://uikits.tech/r/career.json
```

### 3. Via `uikits-md` MCP Server
Configure the `@uikits-md/mcp` stdio server in your coding agent, then retrieve the Career skill pack:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "career" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Light Mode (Default) | Dark Mode (`.dark`) |
| :--- | :--- | :--- | :--- |
| **Warm Paper Canvas** | `--background` / `--cr-bg` | `#faf8f5` | `#141210` |
| **Workspace Rail** | `--app-bg` / `--cr-app-bg` | `#f5f2ec` | `#191613` |
| **Floating Card / Sheet** | `--surface` / `--card` | `#ffffff` | `#1f1c19` |
| **Subtle Recessed Fill** | `--secondary` / `--muted` | `#f3efe9` | `#292521` |
| **Primary Ink** | `--foreground` / `--cr-ink` | `#1c1917` (`16.50:1 AAA`) | `#f5f3ef` (`16.86:1 AAA`) |
| **Muted Metadata** | `--muted-foreground` | `#66605a` (`5.85:1 AA`) | `#a8a29e` (`6.72:1 AA`) |
| **Tactile Coral Primary** | `--primary` / `--accent` | `#d93829` (`#ffffff` ink, `4.62:1 AA`) | `#f87171` (`#141210` ink, `6.76:1 AA`) |
| **Spring Emerald Highlight** | `--highlight` | `#059669` (`#1c1917` ink, `4.64:1 AA`) | `#34d399` (`#141210` ink, `9.72:1 AAA`) |
| **Committed Action Pill** | `--cr-pill-ink` | `#1c1917` (`#faf8f5` ink, `16.50:1 AAA`) | `#f5f3ef` (`#141210` ink, `16.86:1 AAA`) |
| **Warm Stone Hairline** | `--border` / `--cr-border` | `#e7e2da` | `#302b26` |

- **Typography**: `Plus Jakarta Sans` (`--font-sans`, `--font-display`) for confident tightly tracked headings and readable checklist copy, paired with `JetBrains Mono` (`--font-mono`, strict `tabular-nums`) for match scores, priority levels, salary bands, dates, and keyboard shortcuts.
- **Geometry**: Rounded `0.5rem` (`8px`) default card and tactile button radius (`geometry: "rounded"` in `lint.json`), `6px` inputs and rail items, `12px` modal dialogs, and `9999px` pill filters, status badges, and committed action pills.
- **Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Complete Pack Inventory (27 UTF-8 Files)

| # | File | Category | Purpose |
| :--- | :--- | :--- | :--- |
| 1 | `SKILL.md` | Execution | Master agent protocol, task routing, 12 mandatory rules, and anti-patterns |
| 2 | `README.md` | Overview | Quick install, dual-mode palette summary, and complete file inventory |
| 3 | `LICENSE.md` | Legal | MIT License and commercial usage terms for `uikits.tech` |
| 4 | `NOTICE.md` | Governance | Independent provenance and strict brand-safety policy |
| 5 | `CHANGELOG.md` | Governance | Commercial v2.2.0 release notes |
| 6 | `DESIGN.md` | Design Spec | Light/Dark WCAG matrix, typography scale, spacing, elevation, and Do/Don't |
| 7 | `MOTION.md` | Motion Spec | 5 registered curves, keyframes, stagger cadence, reduced-motion, and offscreen pause |
| 8 | `APP_PATTERNS.md` | App Spec | 11 production screen blueprints from Landing and Workspace to Settings and Footer |
| 9 | `ASSETS.md` | Media Spec | `@phosphor-icons/react` rules, procedural SVG rules, and 6 palette-locked prompts |
| 10 | `ACCESSIBILITY.md` | QA Spec | WCAG 2.2 AA contrast audit, keyboard map, skip links, focus rings, forced-colors |
| 11 | `CONTENT.md` | Content Spec | Voice principles, tabular formatting, and empty/error microcopy |
| 12 | `DATA_VIZ.md` | Analytics Spec | 5-series `--chart-1..5` palette, colorblind-safe pairings, sparklines, and tables |
| 13 | `EVALS.md` | Verification | 6 automated and visual acceptance assertions with 100-point rubric |
| 14 | `CHECKLIST.md` | Verification | Pre-flight verification gate, browser assertion script, and CLI checks |
| 15 | `tokens.css` | Tokens | Light + Dark `--cr-*` tokens, semantic bridge, 6 `@keyframes`, and media guards |
| 16 | `tokens/tokens.json` | Tokens | W3C DTCG JSON containing 85 typed leaf `$value` tokens |
| 17 | `tokens/tailwind.css` | Tokens | Tailwind CSS v4 `@theme` semantic and animation bridge |
| 18 | `tokens/figma-variables.json` | Tokens | Design-tool variable modes (`Light`, `Dark`) under schema `1.0.0` |
| 19 | `lint.json` | Linting | Anti-vibecode geometry, banned class, required token, and icon library rules |
| 20 | `meta.json` | Registry | Machine-readable pack descriptor, palette, motion profiles, and 27-file manifest |
| 21 | `templates/TaskBoardShell.tsx` | Template | Collapsible sidebar workspace shell with mobile dialog drawer and `⌘K` trigger |
| 22 | `templates/PriorityTaskList.tsx` | Template | Interactive quick-add checklist with P1–P3 flags, filter pills, and spring pop |
| 23 | `templates/MatchScoreCard.tsx` | Template | AI role match card with circular SVG progress ring, skill chips, and save/apply |
| 24 | `templates/CommandPalette.tsx` | Template | Keyboard-navigable `⌘K` task and hiring launcher with nested `Esc` handling |
| 25 | `templates/StatusBadge.tsx` | Template | Accessible icon + text status pill for match, priority, warning, and stage states |
| 26 | `templates/ScrollReveal.tsx` | Template | No-JS-safe, reduced-motion-safe scroll reveal wrapper with passive fallback |
| 27 | `templates/Sparkline.tsx` | Template | Semantic dual-mode SVG progress and pipeline sparkline with `role="img"` |

---

## Quick Verification

```bash
npx uikits-md check career --dir .
npx tsc --noEmit
npm run build
```
