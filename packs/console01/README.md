# Console01 — Y2K Chrome Web (`uikit-console01` v2.2.0)

Y2K 2001 console-chrome gaming portal built on deep carbon-indigo halftone surfaces (`#151724`), brushed-periwinkle beveled metal faceplates (`#23283d`), glowing amber LED primary switches (`#f59e0b` paired with `#120d00` ink at `9.9:1 AAA`), luminous periwinkle PCB accents (`#818cf8`), and a full Brushed-Chrome Light mode companion (`#dce1f2`).

## Quick Install

```bash
# Install via uikits-md CLI (tokens, specs, lint rules, and 7 React templates)
npx uikits-md@latest add console01 --platform all --out .

# Or install via shadcn-compatible registry JSON
npx shadcn@latest add https://uikits.tech/r/console01.json

# Verify compliance against anti-vibecode & geometry rules
npx uikits-md check console01 --dir .
```

## Core Visual DNA

| Attribute | Carbon Chrome Dark (Default) | Brushed Chrome Light Companion |
| :--- | :--- | :--- |
| **Canvas (`--background`)** | `#151724` (Halftone Carbon-Indigo) | `#dce1f2` (Brushed Periwinkle Chrome) |
| **Bevel Plate (`--surface`)** | `#23283d` (Embossed Indigo Metal) | `#eef1fa` (Daylight Brushed Plate) |
| **Primary Ink (`--foreground`)** | `#f2f5ff` (Ice Chrome · 15.8:1 AAA) | `#151724` (Carbon Ink · 13.6:1 AAA) |
| **Primary CTA (`--primary`)** | `#f59e0b` + `#120d00` ink (9.9:1 AAA) | `#b45309` + `#ffffff` ink (5.02:1 AA) |
| **Circuit Accent (`--highlight`)** | `#818cf8` (Periwinkle Trace) | `#4338ca` (Chrome Indigo) |
| **Typography** | `Barlow Condensed` + `Space Grotesk` + `JetBrains Mono` | Same 3-voice stack |
| **Geometry** | `0.25rem` (4px) mechanical bevels | `0.25rem` (4px) mechanical bevels |

## Included Pack Files (27 UTF-8 Files)

| File | Role |
| :--- | :--- |
| `SKILL.md` | Agent execution protocol, Task Routing Table, 12 mandatory rules, banned patterns |
| `README.md` | Package overview, install commands, and 27-file inventory |
| `LICENSE.md` | MIT License (`uikits.tech`) |
| `NOTICE.md` | Independent brand-safe design system attribution notice |
| `CHANGELOG.md` | Semantic release history (`v2.2.0`) |
| `DESIGN.md` | Color contrast matrix, directional bevel math, typography scale, Hero HUD & card archetypes |
| `MOTION.md` | Mechanical detent press, 5 registered Y2K motion primitives, offscreen pause, reduced-motion rules |
| `APP_PATTERNS.md` | 11 production screen blueprints (Home, Cartridges, Guides, Detail, Settings, Docs, Club Pass, Auth, Forms, States, Footer) |
| `ASSETS.md` | `@phosphor-icons/react` catalog, anti-cartoon-SVG rules, precision PCB HUD rules, and 6 studio visual prompts |
| `ACCESSIBILITY.md` | WCAG 2.2 AA/AAA audit table, keyboard map, focus rings, and forced-colors mode |
| `CONTENT.md` | 2001 gaming portal voice guidelines, tabular score/block rules, empty/error microcopy |
| `DATA_VIZ.md` | 5-series console HUD palette (`--chart-1..5`), accessible sparklines, sr-only data tables |
| `EVALS.md` | 6 automated and visual verification assertions for AI coding agents |
| `CHECKLIST.md` | Pre-flight release verification gate |
| `tokens.css` | Dark + Light semantic CSS variables, embossed bevel shadows, keyframes, reduced-motion & forced-colors |
| `tokens/tokens.json` | W3C DTCG JSON design tokens (67 leaf `$value` definitions) |
| `tokens/tailwind.css` | Tailwind CSS v4 `@theme inline` semantic bridge |
| `tokens/figma-variables.json` | Design-tool variable collection (`schemaVersion: "1.0.0"`, Light + Dark modes, 20 variables) |
| `lint.json` | Machine-readable `uikits-md check` geometry, gradient, icon, and required-token rules |
| `meta.json` | Registry metadata, capabilities, palette, and 27-file manifest |
| `templates/ChromePortalShell.tsx` | Halftone carbon top bar, amber LED status readout, beveled nav rail, and faceplate footer |
| `templates/BevelCartridgeGrid.tsx` | Interactive cartridge shelf with genre tabs, memory-card slot toggles, and tabular ratings |
| `templates/CircuitStatusHud.tsx` | Precision SVG circuit-board telemetry HUD with opaque `rx="4"` pills and offscreen pause |
| `templates/CommandPalette.tsx` | Keyboard `⌘K` cartridge & strategy guide modal with nested `Escape` handling |
| `templates/StatusBadge.tsx` | Hardware LED pill badges (`Online`, `Saved`, `New Code`, `Club`, `Alert`) |
| `templates/ScrollReveal.tsx` | Mount-safe, reduced-motion-aware progressive scroll reveal wrapper |
| `templates/Sparkline.tsx` | Accessible tabular frame-rate & score sparkline with `sr-only` data summary |
