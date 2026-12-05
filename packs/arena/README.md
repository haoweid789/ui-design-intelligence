# Arena — Console Store (`uikit-arena` v2.2.0)

**Arena — Console Store** is a brand-safe, three-surface gaming console storefront and hardware showcase design system built for React 18+/19+, Next.js App Router, and Tailwind CSS v4.

It pairs midnight-navy theater bands (`#0a0f1c`), elevated dark panels (`#131c31`), accessible console cobalt CTA pills (`#0070d1`), electric cyan hover-scale tile rings (`#38bdf8` with `#0a0f1c` dark ink when filled), and crisp light showcase bands (`#f4f7fc` / `#ffffff`) with full WCAG 2.2 AA compliance.

## Install via CLI

```bash
npx uikits-md add arena --platform all --out .
```

Verify compliance after installing:

```bash
npx uikits-md check arena --dir .
```

## Install via Registry JSON

```bash
npx shadcn@latest add https://uikits.tech/r/arena.json
```

## Design Signature

- **Three-Surface Channel Cadence**: Midnight theater hero (`#0a0f1c`) → elevated contrast hardware band (`#131c31` / `#ffffff`) → full-bleed cobalt pass spotlight & footer (`#0070d1` / `#005bb5`).
- **Typography**: `Space Grotesk` (airy weight 300–600 display headlines), `Plus Jakarta Sans` (readable storefront UI), and `JetBrains Mono` (`tabular-nums` frame rates, latency, and regional pricing).
- **Motion**: `tile-cyan-ring-scale`, `channel-band-glide`, `hero-backdrop-fade`, `badge-live-pulse`, and `tab-pill-shift`, all compositor-only with offscreen pause and `prefers-reduced-motion` support.
- **Icons**: `@phosphor-icons/react` exclusively.

## Included Files (27 UTF-8 Artifacts)

| Path | Role |
| :--- | :--- |
| `SKILL.md` | Master agent protocol, task routing, 12-point contract & hero craft mandate |
| `README.md` | Package overview and CLI / registry installation instructions |
| `LICENSE.md` | MIT License and commercial usage terms |
| `NOTICE.md` | Independent brand-safety provenance notice |
| `CHANGELOG.md` | Release history (`v2.2.0`) |
| `DESIGN.md` | Dual-mode WCAG color matrix, typography scale, surfaces, hero & card archetypes |
| `MOTION.md` | Curves, durations, stagger choreography, keyframes & offscreen/reduced-motion rules |
| `APP_PATTERNS.md` | 11 complete console storefront screen blueprints |
| `ASSETS.md` | Iconography, anti-clipart studio media mandate & 6 palette-locked image prompts |
| `ACCESSIBILITY.md` | WCAG 2.2 AA contrast audit, keyboard map, focus rings & forced-colors support |
| `CONTENT.md` | Storefront voice, microcopy, regional pricing & state messaging |
| `DATA_VIZ.md` | 5-series telemetry palette, frame-pacing sparklines & accessible tables |
| `EVALS.md` | 6 automated and visual verification assertions |
| `CHECKLIST.md` | Pre-flight acceptance gate |
| `tokens.css` | Dark + Light CSS custom properties, semantic bridge & `@keyframes` |
| `tokens/tokens.json` | W3C DTCG design token dictionary (60+ leaf tokens) |
| `tokens/tailwind.css` | Tailwind CSS v4 `@theme` bridge |
| `tokens/figma-variables.json` | Design-tool variable collection (`schemaVersion: "1.0.0"`, Light & Dark modes) |
| `lint.json` | CLI `uikits-md check` geometry, gradient & token rules |
| `meta.json` | Machine-readable pack manifest and metadata |
| `templates/ConsoleHubShell.tsx` | Sticky storefront shell, skip link, channel nav & cobalt footer |
| `templates/GameTileCarouselRail.tsx` | Filterable horizontal game tile carousel with cyan hover rings |
| `templates/ControllerSpecPanel.tsx` | Interactive tactile controller preset switcher & frame sparkline |
| `templates/CommandPalette.tsx` | `⌘K` storefront quick-jump dialog with nested `Escape` |
| `templates/StatusBadge.tsx` | Semantic `StatusBadge` & `ConsoleMetricCard` telemetry tiles |
| `templates/ScrollReveal.tsx` | Mount-safe progressive scroll reveal with `IntersectionObserver` |
| `templates/Sparkline.tsx` | Semantic SVG telemetry sparkline with `sr-only` data summary table |
