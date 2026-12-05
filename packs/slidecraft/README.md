# Slidecraft — AI Decks (`uikit-slidecraft` v2.2.0)

Starry twilight-navy to bright sky AI presentation studio design system built for interactive deck editors, narrative outlines, multi-theme visual storytelling, and audience analytics portals.

## Key Aesthetic Signatures

- **Twilight-to-Sky Polarity**: Deep `#0c1024` twilight-navy ground with `#161c3a` rounded `16px` slide cards, specular top-edge hairlines, and a crisp `#f7f9ff` / `#ffffff` sky-paper Light mode.
- **AAA Sky Primary Contrast**: Luminous `#38bdf8` primary pills always pair with `#081521` midnight ink (`8.60:1` AAA) in Dark mode, shifting to `#0369a1` with `#ffffff` ink (`5.93:1` AA) in Light mode.
- **Geometric Clarity**: `Plus Jakarta Sans` tightly tracked display headlines over `JetBrains Mono` tabular slide telemetry.
- **Calm Deck Choreography**: Compositor-only `slide-card-glide`, `sky-gradient-drift`, `outline-reorder-snap`, `present-curtain-fade`, and `pill-glow-lift` transitions with full `prefers-reduced-motion` and offscreen pause compliance.

## Installation

### Via `uikits-md` CLI

```bash
npx uikits-md add slidecraft --platform all --out .
npx uikits-md check slidecraft --dir .
```

### Via Registry JSON

```bash
npx shadcn@latest add https://uikits.tech/r/slidecraft.json
```

## Pack Contents (27 Files)

| File | Purpose |
| :--- | :--- |
| `SKILL.md` | Master agent protocol, task routing table, and 12-point contract |
| `README.md` | Overview, installation commands, and file directory |
| `LICENSE.md` | MIT License for `uikits.tech` |
| `NOTICE.md` | Independent brand-safe design system attribution notice |
| `CHANGELOG.md` | Release history (`2.2.0`) |
| `DESIGN.md` | Color contrast matrices, typography scale, hero stage architecture, Do/Don't |
| `MOTION.md` | Cubic-bezier curves, durations, keyframes, reduced-motion & offscreen pause |
| `APP_PATTERNS.md` | 11 production screen blueprints from Landing to Auth & Error states |
| `ASSETS.md` | `@phosphor-icons/react` rules, anti-clipart SVG mandate, 6 studio prompts |
| `ACCESSIBILITY.md` | WCAG 2.2 AA/AAA contrast audit, keyboard map, focus & forced-colors |
| `CONTENT.md` | Editorial voice, microcopy, tabular telemetry, empty/error copy |
| `DATA_VIZ.md` | 5-series `--chart-1..5` deck analytics palette, sparklines & tables |
| `EVALS.md` | 6 automated & visual agent verification assertions |
| `CHECKLIST.md` | Pre-flight verification gate |
| `tokens.css` | Dual Dark/Light CSS variables, semantic bridge, keyframes, accessibility rules |
| `tokens/tokens.json` | W3C DTCG JSON token export (60+ leaf tokens) |
| `tokens/tailwind.css` | Tailwind CSS v4 `@theme` bridge |
| `tokens/figma-variables.json` | Schema v1.0.0 Light/Dark variable collection (20 variables) |
| `lint.json` | CLI anti-vibecode geometry, token, and icon rules |
| `meta.json` | Registry metadata and exact 27-file manifest |
| `templates/DeckCanvasShell.tsx` | Responsive deck studio shell with sticky header, theme toggle & skip link |
| `templates/SlideOutlineStage.tsx` | Interactive 5-slide outline rail, 4 layout switchers & live inline title editor |
| `templates/ThemeGradientPicker.tsx` | Interactive 4-theme sky/twilight/nebula/ice slide theme selector |
| `templates/CommandPalette.tsx` | Keyboard `⌘K` deck & slide command dialog with Arrow/Enter/Escape navigation |
| `templates/StatusBadge.tsx` | Semantic deck status badge (`published`, `draft`, `live`, `archived`, `neutral`) |
| `templates/ScrollReveal.tsx` | Progressive no-JS-safe scroll reveal with immediate above-fold check |
| `templates/Sparkline.tsx` | Accessible SVG viewer-completion sparkline with tabular trend styling |
