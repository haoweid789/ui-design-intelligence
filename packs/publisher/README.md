# Publisher — Independent Press (v2.2.0)

Independent newsletter and membership publishing UI Skill Pack built for creator-owned media platforms, paid subscription studios, audience analytics dashboards, and transparent pricing portals.

## Aesthetic Summary

- **Alternating Editorial Bands**: Pure white (`#ffffff`), cool editorial slate (`#f3f5f8`), and deep obsidian (`#15171a`) chapters separated cleanly by surface contrast.
- **Typography**: Bold, tight-tracked **Inter** display and clean editorial body copy paired with **JetBrains Mono** tabular telemetry and Georgia pull quotes.
- **Actions & Accents**: Compact **6px (`0.375rem`) black primary buttons** (`#15171a` light / `#f4f6f8` dark) with accessible **growth-green telemetry** (`#15803d` on light, `#30cf43` with `#15171a` ink on dark bands).
- **Accessibility**: Full WCAG 2.2 AA/AAA contrast compliance, dual Light/Dark modes, `forced-colors` overrides, and `prefers-reduced-motion` support.

## Quick Install

```bash
# Install the full 27-file UI Skill Pack via CLI
npx uikits-md add publisher --platform all --out .

# Or install via registry URL
npx shadcn@latest add https://uikits.tech/r/publisher.json
```

Peer dependencies:

```bash
npm install @phosphor-icons/react
```

## Pack Contents (27 UTF-8 Files)

| File | Purpose |
| :--- | :--- |
| `SKILL.md` | Master agent execution protocol, 12 rules, and task routing |
| `README.md` | Overview, installation commands, and pack inventory |
| `LICENSE.md` | MIT License (`uikits.tech`) |
| `NOTICE.md` | Brand-safety and independent authorship notice |
| `CHANGELOG.md` | Release history (`2.2.0`) |
| `DESIGN.md` | Dual-mode palette matrix, typography, elevation, and hero card craft |
| `MOTION.md` | Curves, durations, stagger matrix, offscreen pause, and reduced motion |
| `APP_PATTERNS.md` | 11 complete editorial and studio screen blueprints |
| `ASSETS.md` | Icon discipline, anti-clipart SVG rules, and studio photography prompts |
| `ACCESSIBILITY.md` | WCAG 2.2 AA contrast audit, keyboard maps, and high-contrast mode |
| `CONTENT.md` | Independent press editorial voice, microcopy, and state messaging |
| `DATA_VIZ.md` | 5-series revenue/audience chart palette, grids, and sparkline rules |
| `EVALS.md` | 6 automated and visual verification assertions |
| `CHECKLIST.md` | Pre-flight release verification gate |
| `tokens.css` | Light & Dark `--pb-*` variables, semantic bridge, and keyframes |
| `tokens/tokens.json` | W3C DTCG JSON design tokens (82 leaf `$value` entries) |
| `tokens/tailwind.css` | CSS v4 `@theme` semantic token bridge |
| `tokens/figma-variables.json` | Design-tool variables schema (`1.0.0`, 21 variables, Light/Dark modes) |
| `lint.json` | Automated geometry, token, and anti-pattern lint rules |
| `meta.json` | Pack manifest, palette metadata, and 27-file index |
| `templates/PublisherStudioShell.tsx` | Sticky studio navigation shell with mobile menu and skip link |
| `templates/NewsletterIssueEditor.tsx` | Interactive issue composer with Free/Paid paywall and MRR estimate |
| `templates/MemberRevenueCards.tsx` | 3-column MRR, paid members, and open-rate telemetry strip |
| `templates/CommandPalette.tsx` | `Cmd/Ctrl+K` modal palette with nested `Escape` handling |
| `templates/StatusBadge.tsx` | Accessible issue and subscriber tier status chips |
| `templates/ScrollReveal.tsx` | Mount-safe `IntersectionObserver` scroll reveal primitive |
| `templates/Sparkline.tsx` | Tabular-ready SVG trend sparkline driven by `--chart-*` tokens |
