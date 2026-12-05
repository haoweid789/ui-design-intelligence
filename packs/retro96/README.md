# Retro96 — 1996 Web Catalog (v2.2.0)

**Retro96 Computing** is a brand-safe commercial UI Skill Pack capturing the unmistakable clarity and density of 1996 enterprise hardware web catalogs—rebuilt for modern React 19, Next.js 16, Tailwind CSS v4, and WCAG 2.2 AA/AAA accessibility.

## Signature Visual Language

- **Strict `0px` Sharp Geometry**: Zero border-radius across outer page frames, ribbon cards, buttons, tables, modals, and inputs.
- **Literal Black Outer Page Frame**: An `8px` solid black frame (`#000000`) enclosing a crisp white (`#ffffff`) catalog stage and inverted black masthead.
- **Flat Pastel Product-Line Ribbon Cards**: Dedicated flat catalog fills—sage (`#c8d3a8`), salmon (`#e09696`), sky (`#a9c4d6`), and peach (`#ebb084`)—paired with pure black ink (`>= 9.3:1` AAA) under bold white title bars.
- **Classic Hypertext Blue & Crimson Seals**: Underlined `#0000cc` links (`9.4:1` AAA), crimson `#d61f2c` primary `NEW` seals (`5.4:1` AA), sticker yellow `#fcc20f` order tabs (`12.6:1` AAA), and a full CRT Dark companion theme (`#141414` / `#1f211c` / `#f4f4f0` / `#f87171`).
- **Typography**: `Space Grotesk` display eyebrows, `Inter` catalog controls, `Georgia` / `Times New Roman` editorial descriptions, and `JetBrains Mono` tabular SKUs, clock speeds, and pricing.

## Installation

### Via `uikits-md` CLI

```bash
npx uikits-md add retro96 --platform all --out .
```

### Via Registry JSON

```bash
npx shadcn@latest add https://uikits.tech/r/retro96.json
```

### Verify Compliance

```bash
npx uikits-md check retro96 --dir .
```

## Pack Contents (27 UTF-8 Files)

| File | Purpose |
| :--- | :--- |
| `SKILL.md` | Master execution protocol, task routing, and 12 mandatory first-pass rules |
| `README.md` | Overview, installation commands, and pack inventory |
| `LICENSE.md` | MIT License (`uikits.tech`) |
| `NOTICE.md` | Independent brand-safe design system attribution notice |
| `CHANGELOG.md` | Commercial v2.2.0 release history |
| `DESIGN.md` | Full Light/CRT Dark color matrix with contrast ratios, typography, frames, and ribbons |
| `MOTION.md` | Period-authentic snap/pop curves, durations, keyframes, and reduced-motion rules |
| `APP_PATTERNS.md` | Blueprints for all 11 catalog, configurator, SKU table, pricing, auth, and docs screens |
| `ASSETS.md` | `@phosphor-icons/react` rules, anti-clipart mandate, precision SVG rules, and studio prompts |
| `ACCESSIBILITY.md` | WCAG 2.2 AA/AAA audit, keyboard maps, focus indicators, and forced-colors rules |
| `CONTENT.md` | Direct-order catalog voice, tabular numeric formatting, and empty/error microcopy |
| `DATA_VIZ.md` | 5-series benchmark chart palette, horizontal bar specs, and sparkline conventions |
| `EVALS.md` | Six automated static, visual, and behavioral verification assertions |
| `CHECKLIST.md` | Pre-flight release verification gate |
| `tokens.css` | Dual-mode Light/Dark CSS custom properties, utility classes, and `@keyframes` |
| `tokens/tokens.json` | W3C DTCG design tokens JSON (74 leaf `$value` tokens) |
| `tokens/tailwind.css` | Tailwind CSS v4 `@theme` semantic bridge |
| `tokens/figma-variables.json` | Dual-mode Light/Dark variable collection (`schemaVersion: 1.0.0`, 20 variables) |
| `lint.json` | Anti-vibecode sharp geometry and token enforcement rules |
| `meta.json` | Pack metadata, palette summary, motion profile, and 27-file manifest |
| `templates/CatalogFrameShell.tsx` | Framed 1996 enterprise shell with masthead, phone bar, navigation, and skip link |
| `templates/RibbonProductGrid.tsx` | Color-coded pastel product-line ribbon cards with toggleable NEW burst seals |
| `templates/SpecOrderTable.tsx` | Searchable, filterable SKU specification and direct-order pricing table |
| `templates/CommandPalette.tsx` | Keyboard `⌘K`/`Ctrl+K` quick catalog finder dialog with focus return |
| `templates/StatusBadge.tsx` | 0px stock/award badges, NEW burst stickers, and catalog KPI callout cards |
| `templates/ScrollReveal.tsx` | Compositor-only mount-safe scroll reveal honoring reduced-motion and no-JS |
| `templates/Sparkline.tsx` | Hard-edged 0px benchmark trend sparkline bound to `--chart-1` |
