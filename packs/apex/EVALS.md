# EVALS.md — Apex — Aerospace & Mobility (v2.2.0)

Use these 6 automated and visual evaluation assertions to verify that an AI coding agent implementing **Apex — Aerospace & Mobility** adhered to the skill pack without slipping into generic rounded SaaS defaults.

---

## Eval 1 — Razor 0px Geometry & Automated CLI Gate
- **Assertion**: Zero banned rounded utility classes (`rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `rounded-full`), zero soft drop-shadow bloat (`shadow-xl`, `shadow-2xl`), and zero vibecode gradients appear anywhere in authored TSX/CSS.
- **Automated Verification**:
  ```bash
  npx uikits-md check apex --dir .
  ```
- **Pass Criteria**: `summary.errors === 0`, `summary.warnings === 0`, and every card, button, badge, and input inspects at `border-radius: 0px` (`<= 2px` strictly on floating command dialogs).

## Eval 2 — Dual-Mode Palette Integrity (Cinema-Black & Daylight Hangar)
- **Assertion**: Zero hardcoded `#hex` utilities exist in React JSX templates; toggling `data-theme="dark"` and `data-theme="light"` switches ground (`#050507` <-> `#f7f8fa`), telemetry surfaces (`#101116` <-> `#ffffff`), primary ink (`#f7f8fa` <-> `#090a0d`), ghost borders (`#ffffff` <-> `#090a0d`), and crimson voltage (`#e11d2e` <-> `#c81626`) cleanly.
- **Verification**: Inspect computed styles in both modes; verify WCAG 2.2 AA contrast (`>= 4.5:1` body text, `>= 4.75:1` white text on crimson CTAs, `>= 5.80:1` inline crimson alert text).

## Eval 3 — Typographic Hierarchy, Tabular Telemetry & Sparse Crimson Budget
- **Assertion**: Primary mission/vehicle headlines render in uppercase `Barlow Condensed` `700` with tight `0.94–1.02` leading; countdowns, velocities, altitudes, and specs render in `JetBrains Mono` with `font-variant-numeric: tabular-nums`; solid motorsport crimson occupies `< 8%` of visible viewport area.
- **Verification**: Inspect computed `fontFamily`, `textTransform`, and `fontVariantNumeric` on hero `<h1>` and telemetry stat strips; confirm no horizontal digit wobble during live metric or unit updates.

## Eval 4 — Motion Primitives, Offscreen Suspension & Reduced-Motion Safety
- **Assertion**: `.ax-ghost-btn` executes a `330ms` upward fill-sweep inversion on hover/focus; `OrbitalTrajectoryCanvas` animates trajectory arcs while visible, pauses via `IntersectionObserver` (`data-offscreen="true"`) when scrolled offscreen or hidden, and renders a crisp static calibrated flight profile under `prefers-reduced-motion: reduce`.
- **Verification**: Enable `prefers-reduced-motion: reduce` in DevTools Rendering panel and confirm zero looping animations, immediate opacity `1` on all `.ax-reveal` nodes, and crisp static trajectory curves.

## Eval 5 — Keyboard Navigation, Nested Escape & Live Setting Propagation
- **Assertion**: First `Tab` focus reveals the Skip Link (`#main-content`); `⌘K` / `Ctrl+K` opens `CommandPalette` with functional `ArrowUp`/`ArrowDown`/`Enter`; opening the mobile drawer and then `CommandPalette` dismisses **only** `CommandPalette` on the first `Escape` press; toggling `METRIC` / `IMPERIAL` units visibly updates configurator specs and trajectory readouts.
- **Verification**: Execute a complete keyboard-only traversal without pointer input and confirm focus restoration on dialog close.

## Eval 6 — Brand Safety, Icon Library & Media Hygiene
- **Assertion**: Zero third-party aerospace, automotive, motorsport, or SaaS brand names appear in code or prose; zero external stock placeholder URLs or empty grey media blocks exist; all UI icons import exclusively from `@phosphor-icons/react`; TypeScript compilation passes strictly.
- **Automated Verification**:
  ```bash
  npx tsc --noEmit
  ```
- **Pass Criteria**: Exit code `0` with zero TypeScript errors and zero brand-safety regex matches.

---

## 100-Point Grading Rubric (Apex — Aerospace & Mobility)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#f7f8fa` / `#ffffff` / `#090a0d` / `#c81626`) & Dark (`#050507` / `#101116` / `#f7f8fa` / `#e11d2e`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0px` (`sharp`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`telemetry-counter-roll`, `ghost-cta-fill-sweep`, `trajectory-arc-trace`, `stage-curtain-rise`, `spec-bar-calibrate`); `ScrollReveal` (`.ax-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check apex --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Apex — Aerospace & Mobility** visual hierarchy (`Barlow Condensed` display, `Inter` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
