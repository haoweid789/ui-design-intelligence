# Alabaster — Warm Editorial (`uikit-alabaster` v2.2.0)

Warm paper editorial design system crafted for AI chat workspaces, split Chat + Live Artifact studios, `⌘K` command palettes, research indexes, and long-form reading surfaces. Features `#faf9f5` warm alabaster paper, `#f0eee6` parchment surfaces, `#141413` charcoal ink, `#d97757` terracotta accents, `Newsreader` editorial serif headings, full Light & Warm Obsidian Dark modes, W3C DTCG tokens, Tailwind v4 `@theme`, Figma Variables JSON, and **7 drop-in React/TSX templates**.

## Installation

### 1. Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md add alabaster --platform all --out .
```

### 2. Via shadcn CLI Registry
```bash
npx shadcn@latest add https://uikits.tech/r/alabaster.json
```

### 3. Via `uikits-md` MCP Server
Configure the `@uikits-md/mcp` stdio server and invoke:
- `get_ui_kit_skill({ kitId: "alabaster" })`
- `get_ui_kit_file({ kitId: "alabaster", path: "templates/CommandPalette.tsx" })`
- `run_ui_check({ kitId: "alabaster", dir: "." })`

Install peer dependencies:
```bash
npm install @phosphor-icons/react
```

## Palette Overview

| Role | Light Mode (`#faf9f5`) | Warm Obsidian Dark (`#1a1917`) | Semantic Variable |
| :--- | :--- | :--- | :--- |
| Page Canvas | `#faf9f5` | `#1a1917` | `--background` |
| Oat Band | `#f5f4ed` | `#1f1e1b` | `--app-bg` |
| Parchment Surface | `#f0eee6` | `#242320` | `--surface` |
| Elevated Card | `#ffffff` | `#242320` | `--card` |
| Primary Ink | `#141413` | `#f5f3ec` | `--foreground` |
| Muted Stone Ink | `#5e5d59` | `#a8a49b` | `--muted-foreground` |
| Terracotta Accent | `#d97757` | `#e08868` | `--accent` |
| Editorial Slate Blue | `#6a9bcc` | `#7db0e0` | `--al-info` / `--chart-2` |
| Sage Olive Verified | `#788c5d` | `#92a874` | `--al-verified` / `--chart-3` |
| Hairline Border | `#dedcd1` | `#3a3832` | `--border` |

## Included Files

- **Execution & Design Specs**: `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `DATA_VIZ.md`, `CONTENT.md`, `EVALS.md`, `CHECKLIST.md`, `CHANGELOG.md`, `LICENSE.md`, `NOTICE.md`
- **Design Tokens & Linter**: `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (Tailwind v4 `@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json`
- **7 Drop-In TSX Templates (`templates/`)**:
  1. `ChatArtifactShell.tsx` — 3-pane split Chat + Live Artifact shell with mobile drawer, Copy action & `Escape` handling
  2. `CommandPalette.tsx` — `Cmd/Ctrl+K` editorial search & quick prompt launcher with full keyboard navigation
  3. `PromptComposer.tsx` — Floating `18px` rounded composer (`Enter` submit, `Shift+Enter` newline, terracotta halo)
  4. `EditorialCallout.tsx` — Semantic `info`, `verified`, and `terracotta` notices with Light & Dark contrast parity
  5. `ResearchSplitEditorial.tsx` — 50/50 editorial paper spotlight + `1px` hairline publication index
  6. `ScrollReveal.tsx` — Compositor-only calm paper settle with mount viewport check & reduced-motion guard
  7. `Sparkline.tsx` — Semantic SVG trend curve with built-in `<table className="sr-only">` fallback

## Quick Verification
```bash
npx uikits-md check alabaster --dir .
```
