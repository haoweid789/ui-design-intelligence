# Vectorlab — Native Craft Tool (`uikit-vectorlab` v2.2.0)

Tactile desktop design tool UI skill pack pairing high-contrast `Cormorant Garamond` editorial serif display headings over crisp `Inter` controls, soft silver-grey `#f5f5f7` canvases, floating pure-white `#ffffff` inspector cards, glossy jet-black `#121216` primary pills with pastel ambient halos, and warm diamond amber `#f59e0b` precision highlights.

## Quick Installation

### Via `uikits-md` CLI

```bash
npx uikits-md add vectorlab --out .
```

### Via Registry JSON

```bash
npx shadcn@latest add https://uikits.tech/r/vectorlab.json
```

### Anti-Slop Compliance Check

```bash
npx uikits-md check vectorlab --dir .
```

## Design Signature

| Token Role | Light Mode | Dark Mode | WCAG 2.2 Contrast |
| :--- | :--- | :--- | :--- |
| Canvas (`--background`) | `#f5f5f7` | `#111115` | Ground surface |
| Floating Card (`--surface`) | `#ffffff` | `#1b1b22` | Elevated inspector / bento |
| Primary Ink (`--foreground`) | `#121216` | `#f5f5f7` | 17.1:1 (L) / 17.5:1 (D) AAA |
| Glossy Pill (`--primary`) | `#121216` (`#ffffff` ink) | `#f5f5f7` (`#111115` ink) | 18.8:1 (L) / 17.5:1 (D) AAA |
| Diamond Highlight (`--vl-highlight`) | `#f59e0b` (`#121216` ink) | `#f59e0b` (`#111115` ink) | 8.3:1 (L) / 8.4:1 (D) AAA |

## Complete 27-File Pack Inventory

| # | File Path | Purpose |
| :--- | :--- | :--- |
| 1 | `SKILL.md` | Master execution protocol, 12-point contract & task routing |
| 2 | `README.md` | Pack overview, CLI/registry install & inventory |
| 3 | `LICENSE.md` | MIT license & commercial deployment terms |
| 4 | `NOTICE.md` | Independent brand-safety provenance notice |
| 5 | `CHANGELOG.md` | Semantic release history (`2.2.0`) |
| 6 | `DESIGN.md` | Full Light + Dark color, type, elevation, halo & hero blueprint |
| 7 | `MOTION.md` | Motion physics, easing curves, stagger matrix & reduced-motion |
| 8 | `APP_PATTERNS.md` | 11 complete screen recipes from Landing to Footer |
| 9 | `ASSETS.md` | Iconography rules, precision SVG craft & studio art direction |
| 10 | `ACCESSIBILITY.md` | WCAG 2.2 AA audit, keyboard choreography & forced-colors |
| 11 | `CONTENT.md` | Designer-first voice, microcopy, tabular metrics & states |
| 12 | `DATA_VIZ.md` | 5-series chart tokens, sparkline semantics & screen-reader tables |
| 13 | `EVALS.md` | 6 automated & visual acceptance assertions |
| 14 | `CHECKLIST.md` | Pre-flight shipping verification gate |
| 15 | `tokens.css` | Dual-mode CSS variables, specular shadows & motion keyframes |
| 16 | `tokens/tokens.json` | W3C DTCG JSON design tokens (70 leaf `$value` entries) |
| 17 | `tokens/tailwind.css` | Tailwind CSS v4 `@theme` semantic bridge |
| 18 | `tokens/figma-variables.json` | Design tool variable collection (`Light` & `Dark` modes) |
| 19 | `lint.json` | Automated geometry, token & icon lint policy |
| 20 | `meta.json` | Registry metadata, palette, typography & 27-file manifest |
| 21 | `templates/NativeToolShell.tsx` | Responsive desktop showcase shell with skip link & theme slot |
| 22 | `templates/VectorInspectorStage.tsx` | Live interactive Bezier artboard + corner/blur/stroke/fill inspector |
| 23 | `templates/PluginReleaseCards.tsx` | Searchable plugin & desktop build changelog deck with channel filter |
| 24 | `templates/CommandPalette.tsx` | Global `Cmd/Ctrl+K` quick-action studio palette (`aria-modal="true"`) |
| 25 | `templates/StatusBadge.tsx` | Accessible channel, release & inspection status pill badges |
| 26 | `templates/ScrollReveal.tsx` | Progressive compositor-only reveal with mount & reduced-motion guards |
| 27 | `templates/Sparkline.tsx` | Semantic chart sparkline with accessible `sr-only` data table |
