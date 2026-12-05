# Telecom — Global Carrier (`uikit-telecom` · v2.2.0)

Monumental uppercase global telecom carrier UI Skill Pack with strict `0px` sharp architectural geometry, decisive `#d9001b` signal-red chapter bands, `#121216` charcoal control frames, `Barlow Condensed` + `Inter` + `JetBrains Mono` typography, interactive 5G + Fiber bundle configurators, and dual Light/Dark WCAG 2.2 AA tokens.

## Installation

### uikits-md CLI

```bash
npx uikits-md@latest add telecom --platform all --out .
```

### shadcn Registry

```bash
npx shadcn@latest add https://uikits.tech/r/telecom.json
```

### Peer Dependencies

```bash
npm install @phosphor-icons/react
```

## Design Identity Snapshot

- **Geometry**: Strict `0px` sharp architectural (`lint.json`: `"geometry": "sharp"`, `"maxCornerRadiusRem": 0.125`)
- **Light Palette**: `#ffffff` canvas · `#f4f4f6` surface band · `#121216` charcoal ink (`18.69:1 AAA`) · `#d9001b` signal red (`5.29:1 AA` with `#ffffff` ink)
- **Dark Palette**: `#0d0d10` canvas · `#18181d` surface · `#f6f6f8` ink (`17.98:1 AAA`) · `#f43f5e` signal rose-red (`5.29:1 AA` with `#0d0d10` ink)
- **Typography**: `Barlow Condensed` (800 uppercase display) · `Inter` (300 sub-display, 400/600 UI) · `JetBrains Mono` (tabular telemetry)
- **Motion Profile**: `chapter-band-slide`, `signal-bar-calibrate`, `cta-invert-snap`, `accordion-crisp-open`, `metric-tick-in`

## Complete 27-File Skill Pack Manifest

| File | Purpose |
| :--- | :--- |
| `SKILL.md` | Master agent protocol, 12 mandatory rules, task routing table, and blueprints |
| `README.md` | Pack overview, CLI/shadcn install commands, and manifest |
| `LICENSE.md` | MIT License and commercial usage policy |
| `NOTICE.md` | Independent brand-safe provenance notice |
| `CHANGELOG.md` | Commercial v2.2.0 release notes |
| `DESIGN.md` | Light/Dark WCAG contrast tables, typography scale, Hero Telemetry Card craft |
| `MOTION.md` | Timing tokens, 5 keyframes, offscreen pause, and reduced-motion rules |
| `APP_PATTERNS.md` | 11 carrier screen blueprints (Landing, Plans, Network, SLA, Settings, Docs, etc.) |
| `ASSETS.md` | `@phosphor-icons/react` catalog, anti-clipart rules, studio photo prompt templates |
| `ACCESSIBILITY.md` | WCAG 2.2 AA contrast audit, capture-phase Escape hierarchy, forced-colors |
| `CONTENT.md` | Billboard voice guidelines, tabular carrier formatting, empty/error copy |
| `DATA_VIZ.md` | 5-series `--chart-1..5` telemetry palette, dual encoding, sparkline rules |
| `EVALS.md` | 6 automated and visual verification assertions |
| `CHECKLIST.md` | Pre-flight verification checklist before shipping |
| `tokens.css` | Light + Dark CSS variables, semantic bridge, 5 motion keyframes, utility classes |
| `tokens/tokens.json` | W3C DTCG JSON design tokens (60+ leaf `$value` tokens) |
| `tokens/tailwind.css` | Tailwind CSS v4 `@theme` bridge |
| `tokens/figma-variables.json` | Schema v1.0.0 Light/Dark variable collection (20 variables) |
| `lint.json` | Anti-vibecode CLI linter configuration (`geometry: "sharp"`) |
| `meta.json` | Registry metadata, supports list, and 27-file index |
| `templates/CarrierFlagshipShell.tsx` | Responsive 0px charcoal header, navigation, theme toggle, skip link, footer |
| `templates/PlanTierConfigurator.tsx` | Interactive 5G + Fiber bundle configurator with live bill ledger |
| `templates/CoverageStatusMatrix.tsx` | Searchable regional 5G tower & SLA matrix with expandable detail panel |
| `templates/CommandPalette.tsx` | Global `Cmd/Ctrl+K` modal palette with nested capture-phase Escape |
| `templates/StatusBadge.tsx` | 0px SLA status badge (`optimal`, `degraded`, `maintenance`, `outage`, `provisioning`) |
| `templates/ScrollReveal.tsx` | Compositor-only progressive reveal with above-fold check and reduced-motion safety |
| `templates/Sparkline.tsx` | 5-series SVG carrier telemetry sparkline with accessible `sr-only` table |

## Verification

```bash
npx uikits-md check telecom --dir .
```
