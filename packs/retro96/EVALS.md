# Retro96 — Automated & Visual Evaluation Suite (v2.2.0)

Run all 6 evaluation assertions whenever generating, updating, or auditing an application using **Retro96 — 1996 Web Catalog**.

---

## Eval 1 — Strict `0px` Sharp Geometry Gate

- **Check**: Scan all `.tsx`, `.ts`, and `.css` files for banned radius utilities (`rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`) and blur shadows (`shadow-lg`, `shadow-xl`, `shadow-2xl`).
- **Command**: `npx uikits-md check retro96 --dir .`
- **Pass Criteria**: `0` errors and `0` warnings; `lint.json` enforces `"geometry": "sharp"` and `"maxCornerRadiusRem": 0.125`.

## Eval 2 — Dual-Mode Token & Contrast Integrity

- **Check**: Verify `tokens.css` defines both Light (`:root`, `[data-theme="light"]`, `.light`) and CRT Dark (`[data-theme="dark"]`, `.dark`) modes, all 7 TSX templates contain `0` hardcoded `#hex` strings, and WCAG contrast meets `>= 4.5:1` everywhere (`>= 9.3:1` AAA on all four pastel ribbons in Light mode; `7.6:1` AAA on `#f87171` / `#141414` in Dark mode).
- **Pass Criteria**: Instant Light ↔ CRT Dark switch with zero unreadable controls or stuck white panels.

## Eval 3 — Brand-Safety & Anti-Clipart Hygiene

- **Check**: Run trademark/brand scan across all pack and preview files; inspect all `<svg>` elements to confirm zero cartoon hardware clipart polygons and zero SVG text overlaps.
- **Pass Criteria**: `0` third-party brand hits, `0` stock placeholder URLs, `0` colliding SVG text labels.

## Eval 4 — Responsive Container & Drawer Reflow

- **Check**: Inspect the rendered layout at `390px` (mobile), `720px` (narrow drawer), `960px` (wide drawer), and `1280px` (desktop).
- **Pass Criteria**: Zero horizontal page overflow (`scrollWidth <= clientWidth`), zero overlapping header buttons or navigation links, and readable ribbon cards across every width.

## Eval 5 — Keyboard, Nested Escape & Live Settings Propagation

- **Check**: Open custom `<Retro96Select>`, navigate with `ArrowDown`/`ArrowUp`/`Home`/`End`, press `Escape` while inside a drawer/page; open `⌘K` palette and dismiss with `Escape`; toggle Settings (`Show NEW burst seals`, `Show black page frame`, `Default line`, `CRT Dark mode`) and verify visible updates on Home, Configure, and Catalog.
- **Pass Criteria**: Capture-phase `Escape` closes only the dropdown first; every saved setting produces an observable change on its target screen.

## Eval 6 — Reduced-Motion, No-JS & TypeScript Build Gate

- **Check**: Enable `prefers-reduced-motion: reduce` and verify all animations halt while content remains at `opacity: 1`; run `tsc --noEmit` and ESLint against all templates and preview components.
- **Pass Criteria**: `0` TypeScript errors, `0` ESLint errors/warnings, `100%` above-fold and below-fold content visibility with motion disabled.

---

## 100-Point Grading Rubric (Retro96 — 1996 Web Catalog)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#ffffff` / `#e8ebd5` / `#000000` / `#d61f2c`) & Dark (`#141414` / `#1f211c` / `#f4f4f0` / `#f87171`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0px` (`sharp`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`sticker-badge-pop`, `ribbon-row-snap`, `frame-border-flash`, `link-underline-toggle`, `catalog-tab-shift`); `ScrollReveal` (`.r9-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check retro96 --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Retro96 — 1996 Web Catalog** visual hierarchy (`Space Grotesk` display, `Inter` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
