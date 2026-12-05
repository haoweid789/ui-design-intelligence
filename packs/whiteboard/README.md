# Whiteboard — Infinite Canvas (`uikit-whiteboard` v2.2.0)

Dot-grid infinite collaboration canvas design system anchored by sunlit `#ffd02f` studio yellow, crisp `#3b5bfd` cobalt connectors, tactile pastel sticky-note clusters, and floating white toolbars.

## Key Aesthetic Signatures

- **Spatial Dot-Grid Ground**: Warm `#fbfbfa` infinite dot-grid canvas (`#11121d` in Dark mode) keeping floating `#ffffff` (`#1a1c2b`) tool docks and sticky notes unmistakably legible.
- **Sunlit Yellow + Cobalt Precision**: Iconic `#ffd02f` studio yellow ALWAYS paired with `#050038` midnight-indigo ink (`13.46:1` AAA) alongside `#3b5bfd` cobalt primary actions (`5.12:1` AA with white ink).
- **Tactile Pastel Clusters**: Four AAA-legible sticky-note washes (`Yellow #ffd02f`, `Mint #bff5e4`, `Coral #ffd1cc`, `Sky #cde6ff`) with live `+1` dot voting and spring tilt micro-motion.
- **Playful Yet Disciplined Motion**: Compositor-only `sticky-note-tilt`, `tool-dock-spring`, `connector-curve-draw`, `cursor-tag-glide`, and `zoom-panel-settle` keyframes with `prefers-reduced-motion` and offscreen pause guards.

## Installation

### Via `uikits-md` CLI

```bash
npx uikits-md add whiteboard --platform all --out .
npx uikits-md check whiteboard --dir .
```

### Via Registry JSON

```bash
npx shadcn@latest add https://uikits.tech/r/whiteboard.json
```

## Pack Contents (27 Files)

| File | Purpose |
| :--- | :--- |
| `SKILL.md` | Master agent protocol, task routing table, and 12-point contract |
| `README.md` | Overview, CLI/registry install, and 27-file directory |
| `LICENSE.md` | MIT License for `uikits.tech` |
| `NOTICE.md` | Independent brand-safe design system attribution notice |
| `CHANGELOG.md` | Release history (`2.2.0`) |
| `DESIGN.md` | Light/Dark WCAG contrast audit, typography scale, sticky & hero craft, Do/Don't |
| `MOTION.md` | Spring/glide curves, durations, keyframes, reduced-motion & offscreen pause |
| `APP_PATTERNS.md` | 11 production screen blueprints from Landing to Auth & Error states |
| `ASSETS.md` | `@phosphor-icons/react` rules, anti-clipart SVG mandate, 6 studio prompts |
| `ACCESSIBILITY.md` | WCAG 2.2 AA/AAA contrast audit, keyboard map, focus & forced-colors |
| `CONTENT.md` | Facilitator voice, concise sticky copy, tabular tallies, empty/error copy |
| `DATA_VIZ.md` | 5-series `--chart-1..5` workshop analytics palette, sparklines & tables |
| `EVALS.md` | 6 automated & visual agent verification assertions |
| `CHECKLIST.md` | Pre-flight verification gate |
| `tokens.css` | Dual Light/Dark CSS variables, dot-grid class, keyframes, accessibility rules |
| `tokens/tokens.json` | W3C DTCG JSON token export (58+ leaf tokens) |
| `tokens/tailwind.css` | Tailwind CSS v4 `@theme` bridge |
| `tokens/figma-variables.json` | Schema v1.0.0 Light/Dark variable collection (20 variables) |
| `lint.json` | CLI anti-vibecode geometry, token, and icon rules |
| `meta.json` | Registry metadata and exact 27-file manifest |
| `templates/InfiniteBoardShell.tsx` | Responsive board shell with topbar, skip link, theme toggle & mobile nav |
| `templates/StickyClusterCanvas.tsx` | Interactive dot-grid canvas with Add Note, 4 sticky colors, `+1` votes & zoom |
| `templates/FloatingToolDock.tsx` | Floating toolbar dock (`Select`, `Sticky`, `Connector`, `Frame`, `Hand`) |
| `templates/CommandPalette.tsx` | Keyboard `⌘K` board & template command dialog with Arrow/Enter/Escape |
| `templates/StatusBadge.tsx` | Semantic workshop badge (`live`, `voting`, `template`, `locked`, `neutral`) |
| `templates/ScrollReveal.tsx` | Progressive no-JS-safe scroll reveal with immediate above-fold check |
| `templates/Sparkline.tsx` | Accessible SVG workshop participation sparkline using semantic chart tokens |
