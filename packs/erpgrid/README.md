# Erpgrid — Enterprise Suite (`uikit-erpgrid` v2.2.0)

Enterprise cloud ERP, multi-entity general ledger, procurement governance, and compliance audit design system pairing a warm neutral surface ladder (`#f8f7f5` / `#ffffff`), crisp `0.25rem` (`4px`) application-frame geometry, charcoal-only primary actions (`#1a1918`), flat enterprise cobalt bands (`#0a6ed1`), and sparse crimson exception markers (`#c73828`) — with full Light and Dark Charcoal parity.

## Quick Installation

```bash
# Install the full 27-file UI Skill Pack via uikits-md CLI
npx uikits-md@latest add erpgrid --platform all --out .

# Or add directly via the shadcn-compatible registry URL
npx shadcn@latest add https://uikits.tech/r/erpgrid.json

# Install required icon library
npm install @phosphor-icons/react
```

## Verify Compliance

```bash
npx uikits-md check erpgrid --dir .
```

## Pack Contents (27 UTF-8 Files)

| File | Purpose |
| :--- | :--- |
| `SKILL.md` | Master agent protocol, 12 mandatory rules, task routing, and blueprints |
| `README.md` | Overview, CLI & registry installation commands, and file inventory |
| `LICENSE.md` | MIT License for `uikits.tech` |
| `NOTICE.md` | Independent brand-safe design system attribution notice |
| `CHANGELOG.md` | Version `2.2.0` commercial release notes |
| `DESIGN.md` | Light/Dark WCAG matrix, warm-neutral ladder, typography, Hero Frame architecture |
| `MOTION.md` | 5 registered application-frame motion profiles, timings, offscreen pause, reduced motion |
| `APP_PATTERNS.md` | Complete blueprints across 11 ERP finance, procurement & audit screens |
| `ASSETS.md` | `@phosphor-icons/react` rules, anti-clipart-SVG mandate, precision SVG telemetry & prompts |
| `ACCESSIBILITY.md` | WCAG 2.2 AA/AAA contrast audit, keyboard map, focus rings, forced colors |
| `CONTENT.md` | Controller voice, accounting microcopy, GL code formatting, error states |
| `DATA_VIZ.md` | 5-series `--chart-1..5` finance/supply palette, gauges, sparklines, ledger tables |
| `EVALS.md` | 6 automated & visual agent quality assertions |
| `CHECKLIST.md` | Pre-flight release verification gate |
| `tokens.css` | Light + Dark semantic CSS variables, frame helpers, keyframes, reduced motion |
| `tokens/tokens.json` | W3C DTCG token source (69 leaf `$value` tokens) |
| `tokens/tailwind.css` | Tailwind CSS v4 `@theme` semantic bridge |
| `tokens/figma-variables.json` | Multi-mode Light/Dark Figma variable export (21 variables) |
| `lint.json` | Enterprise `0.25rem` anti-vibecode geometry and token enforcement rules |
| `meta.json` | Registry metadata, palette, typography, accessibility, and 27-file manifest |
| `templates/EnterpriseFrameShell.tsx` | Quiet application-frame shell with entity badge, skip link & mobile drawer |
| `templates/ProcurementLedgerGrid.tsx` | Interactive PO approval table with live committed spend & density switch |
| `templates/OrgHierarchyInspector.tsx` | Multi-entity subsidiary & cost-center hierarchy tree with budget utilization |
| `templates/CommandPalette.tsx` | Global `⌘K` enterprise command dialog with wrap navigation & nested Escape |
| `templates/StatusBadge.tsx` | `0.25rem` semantic ledger, approval, and exception badges |
| `templates/ScrollReveal.tsx` | Progressive-enhancement frame reveal with reduced-motion safety |
| `templates/Sparkline.tsx` | 5-series enterprise finance SVG sparkline with `sr-only` data summary table |
