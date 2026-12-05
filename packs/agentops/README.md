# Agentops — Terminal Agents (`v2.2.0`)

Void-black terminal-native AI agent engineering and CLI supervisor UI Skill Pack built for `uikits.tech`. Combines hairline-framed `#0f1513` terminal panes over `#070a09` void ground, specular top-edge lighting, `JetBrains Mono` display headers, `#10b981` emerald primary controls (`#041b12` dark ink at `8.53:1 AAA`), structured JSON trace drawers, and tight `0.25rem` (`4px`) geometry — with full Sage-Paper Light mode (`#f5f8f6` / `#047857`) parity.

## Quick Install

```bash
# 1. Install the full Skill Pack via uikits-md CLI
npx uikits-md@latest add agentops --platform all --out .

# 2. Or install via shadcn-compatible registry JSON
npx shadcn@latest add https://uikits.tech/r/agentops.json

# 3. Install peer icon dependency
npm install @phosphor-icons/react
```

## Verify Compliance

```bash
npx uikits-md check agentops --dir .
```

## Included 27 UTF-8 Pack Files

| File | Role |
| :--- | :--- |
| `SKILL.md` | Master agent protocol, 12 first-pass rules, task routing, and blueprints |
| `README.md` | Package overview, CLI/registry installation, and file manifest |
| `LICENSE.md` | MIT License (`uikits.tech`) |
| `NOTICE.md` | Independent brand-safe visual system notice |
| `CHANGELOG.md` | Commercial `v2.2.0` release notes |
| `DESIGN.md` | Light + Dark palette contrast matrix, typography, surfaces, and Terminal Cockpit architecture |
| `MOTION.md` | CLI motion curves, durations, 5 keyframes, offscreen pause, and reduced-motion |
| `APP_PATTERNS.md` | 11 full-screen blueprints (Hero Cockpit, Supervisor, Traces, Settings, Docs, Pricing, Auth, Forms) |
| `ASSETS.md` | `@phosphor-icons/react` rules, anti-clipart SVG mandate, precision SVG craft, and 6 studio prompts |
| `ACCESSIBILITY.md` | WCAG 2.2 AA/AAA contrast audit, keyboard map, focus rings, and forced-colors |
| `CONTENT.md` | CLI documentation tone, ASCII markers, tabular metrics, and empty/error patterns |
| `DATA_VIZ.md` | 5-series `--chart-1..5` tool-latency palette, collision-free sparklines, and token budgets |
| `EVALS.md` | 6 automated and visual verification assertions |
| `CHECKLIST.md` | Pre-flight delivery verification gate |
| `tokens.css` | Dual-mode Dark/Light custom properties, semantic bridge, keyframes, reduced-motion, forced-colors |
| `tokens/tokens.json` | W3C DTCG design tokens (58+ leaf `$value` tokens) |
| `tokens/tailwind.css` | Tailwind CSS v4 `@theme` semantic bridge |
| `tokens/figma-variables.json` | Dual-mode (`Light`, `Dark`) design variables export (`schemaVersion: "1.0.0"`) |
| `lint.json` | Automated geometry, token, gradient, placeholder, and icon library guardrails |
| `meta.json` | Machine-readable pack metadata, palette, typography, accessibility, and 27-file index |
| `templates/TerminalAgentShell.tsx` | Responsive CLI supervisor shell with skip link, theme toggle, and `⌘K` trigger |
| `templates/LiveAgentStreamPanel.tsx` | Specular terminal cockpit streaming execution lines with Run/Pause/Step controls |
| `templates/ToolCallPolicyMatrix.tsx` | Interactive tool-call permission & guardrail matrix (`Allow / Prompt / Deny`) |
| `templates/CommandPalette.tsx` | Global `Cmd/Ctrl+K` CLI palette with wrap navigation and nested `Escape` |
| `templates/StatusBadge.tsx` | Execution status pills (`Completed / Running / Blocked / Retried`) and alert banner |
| `templates/ScrollReveal.tsx` | Mount-safe progressive scroll reveal honoring `prefers-reduced-motion` |
| `templates/Sparkline.tsx` | Collision-free 5-series SVG latency sparkline with opaque `rx="4"` pill labels and `sr-only` table |
