# EVALS.md — Vectorlab Automated & Visual Agent Assertions (v2.2.0)

Run all 6 evaluation assertions after generating or modifying any interface built with `uikit-vectorlab`.

---

## Eval 1 — Dual-Mode Token & Zero-Hex Purity
- **Check**: Scan all generated component `.tsx` files for raw `#hex` colors inside Tailwind arbitrary classes or inline styles (excluding canvas pixel buffers).
- **Pass Criteria**: `0` hardcoded `#hex` colors in templates; toggling `data-theme="dark"` switches canvas (`#f5f5f7` → `#111115`), surface (`#ffffff` → `#1b1b22`), and primary glossy pill (`#121216` → `#f5f5f7`) cleanly with zero broken contrast.

## Eval 2 — WCAG 2.2 AA/AAA Amber & Ink Discipline
- **Check**: Verify contrast ratio of `--foreground` on `--background`, `--primary-foreground` on `--primary`, and `--vl-highlight-ink` on `--vl-highlight`.
- **Pass Criteria**: Body ink >= `11:1` AAA, glossy primary pill >= `17:1` AAA, diamond amber (`#f59e0b`) paired strictly with dark `#121216` / `#111115` ink (`>= 8.3:1` AAA), zero white text on `#f59e0b`.

## Eval 3 — Typography Voice Separation
- **Check**: Inspect computed `font-family` on `h1`/`h2`, navigation buttons, body copy, and coordinate telemetry pills.
- **Pass Criteria**: Display headlines use `Cormorant Garamond` with negative tracking; menus, pills, and inspector labels use `Inter`; numeric coordinates and shortcuts use `JetBrains Mono` with `tabular-nums`.

## Eval 4 — Live Inspector & Precision SVG Integrity
- **Check**: Adjust Corner Radius, Shadow Blur, Stroke Width, and Fill Swatch in `VectorInspectorStage`; inspect SVG bounding boxes at `1280px` and `720px`.
- **Pass Criteria**: Live SVG artwork morphs immediately on every change; opaque `rx="6"` coordinate pills never overlap curves, tangent handles, or each other; zero primitive clipart SVGs of real-world objects exist.

## Eval 5 — Zero-Overlap Drawer Header & Responsive Overflow
- **Check**: Measure `document.documentElement.scrollWidth - window.innerWidth` and pairwise bounding-box intersections of all visible interactive elements in `<header>` at `390px`, `720px`, `900px`, `960px`, `1080px`, and `1280px`.
- **Pass Criteria**: `0px` horizontal overflow, `0` overlapping header buttons/links, `0` clipped controls outside the viewport.

## Eval 6 — Keyboard Traps, Capture-Phase Escape & Reduced Motion
- **Check**: Press `Cmd/Ctrl+K` to open `CommandPalette`, verify `[aria-modal="true"]`, press `Escape` to close; open custom Channel Select, press `Escape` and verify only the listbox closes; emulate `prefers-reduced-motion: reduce`.
- **Pass Criteria**: All keyboard workflows complete without pointer input; reduced motion disables all keyframe animations while preserving `opacity: 1` visibility across every section.

---

## 100-Point Grading Rubric (Vectorlab — Native Craft Tool)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#f5f5f7` / `#ffffff` / `#121216` / `#121216`) & Dark (`#111115` / `#1b1b22` / `#f5f5f7` / `#f5f5f7`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.75rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`pastel-halo-bloom`, `gloss-pill-press`, `artboard-frame-snap`, `bezier-handle-glide`, `inspector-fade`); `ScrollReveal` (`.vl-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check vectorlab --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`shadow-2xl`, `bg-slate-950`, `bg-gradient-to-r from-indigo-500`, `from-purple-500`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Vectorlab — Native Craft Tool** visual hierarchy (`Cormorant Garamond` display, `Inter` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
