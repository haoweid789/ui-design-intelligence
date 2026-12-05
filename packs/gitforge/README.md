# Gitforge — Code Platform (`uikit-gitforge` v2.2.0)

Graph-paper code hosting and DevSecOps platform UI Skill Pack built for Git repositories, pull-request diff reviews, CI/CD security check gates, merge queues, and engineering documentation. Anchors light workspaces on crisp pure white (`#ffffff`), cool repository chrome (`#f6f8fa`), `1px` hairlines (`#d0d7de`), engineering ink (`#1f2328`), saturated engineering blue (`#0969da`, `#ffffff` ink, `5.19:1 AA`), and merge-ready emerald (`#1a7f37`, `#ffffff` ink, `5.08:1 AA`), with full `#0d1117` / `#161b22` Dark Mode and `#000000` pure-black showcase parity, W3C DTCG tokens, Tailwind CSS v4 `@theme`, design-tool variables (`tokens/figma-variables.json`), and **7 CSS-variable-first TypeScript templates**.

---

## Installation

### 1. Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md add gitforge --platform all --out .
npm install @phosphor-icons/react
```

### 2. Via shadcn-Compatible Registry CLI
```bash
npx shadcn@latest add https://uikits.tech/r/gitforge.json
```

### 3. Via `uikits-md` MCP Server (`@uikits-md/mcp`)
Configure `@uikits-md/mcp` in your coding agent and invoke:
- `get_ui_kit_skill` with `{ "kitId": "gitforge" }`
- `get_ui_kit_file` with `{ "kitId": "gitforge", "path": "tokens.css" }`
- `run_ui_check` with `{ "kitId": "gitforge", "dir": "." }`

---

## Palette & Typography Quick Reference

| Role | Semantic Token | Light Mode (Default) | Dark Mode (`.dark`) |
| :--- | :--- | :--- | :--- |
| **Canvas** | `--background` / `--gf-bg` | `#ffffff` | `#0d1117` |
| **Chrome & Diff Header** | `--surface` / `--gf-surface` | `#f6f8fa` | `#161b22` |
| **Raised Control / Chip** | `--muted` / `--gf-surface-raised` | `#eff2f5` | `#21262d` |
| **Pure-Black Band** | `--gf-void` | `#000000` | `#000000` |
| **Primary Ink** | `--foreground` / `--gf-ink` | `#1f2328` (`15.80:1 AAA`) | `#e6edf3` (`16.02:1 AAA`) |
| **Muted Metadata** | `--muted-foreground` / `--gf-muted` | `#59636e` (`6.11:1 AA`) | `#8b949e` (`6.15:1 AA`) |
| **Engineering Blue CTA** | `--primary` / `--accent` | `#0969da` (`#ffffff`, `5.19:1 AA`) | `#2f81f7` (`#0d1117`, `5.05:1 AA`) |
| **Merge-Ready Emerald** | `--highlight` / `--gf-emerald` | `#1a7f37` (`#ffffff`, `5.08:1 AA`) | `#238636` (`#ffffff`, `4.63:1 AA`) |
| **Merged Purple** | `--gf-purple` | `#8250df` (`5.05:1 AA`) | `#bc8cff` (`7.51:1 AAA`) |
| **Failed Check Crimson** | `--destructive` | `#cf222e` (`5.36:1 AA`) | `#ff7b72` (`6.86:1 AA`) |
| **Structural Hairline** | `--border` / `--gf-border` | `#d0d7de` | `#30363d` |

- **Typography**: `Inter` (`--font-sans`, `--font-display`) for crisp engineering headlines and repository navigation; `JetBrains Mono` (`--font-mono`, `tabular-nums`) for commit SHAs, branch refs, diff gutters, line deltas, and CI durations.
- **Geometry**: Rounded `0.375rem` (`6px`) default radius (`geometry: "rounded"` in `lint.json`), `4px` keycaps and SHA tags, `8px` dialogs/palettes, and `9999px` status badges and branch pills.

---

## Pack Inventory (27 UTF-8 Files)

| Category | Count | Files Included |
| :--- | :--- | :--- |
| **Core Specs & Blueprints** | 10 | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md` |
| **Documentation & Legal** | 4 | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |
| **Machine Tokens & Lint** | 6 | `tokens.css`, `tokens/tokens.json` (81 W3C DTCG tokens), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json` (22 Light/Dark vars), `lint.json`, `meta.json` |
| **TSX Templates** | 7 | `templates/CodeHostShell.tsx`, `templates/PullRequestDiffCard.tsx`, `templates/PipelineChecksPanel.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |

---

## Quick Setup & Verification

1. Load `Inter` (`400`–`700`) and `JetBrains_Mono` (`400`–`600`) in `src/app/layout.tsx` and apply `.gf-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` right after `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose code-hosting views using the 7 templates in `templates/` with `@phosphor-icons/react`.
4. Verify before shipping:
```bash
npx uikits-md check gitforge --dir .
npx tsc --noEmit
```
