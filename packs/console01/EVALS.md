# EVALS.md — Console01 — Y2K Chrome Web (v2.2.0)

Six automated and visual verification gates every `console01` implementation MUST pass:

1. **CLI Anti-Vibecode & Geometry Gate (`uikits-md check`)**: Running `npx uikits-md check console01 --dir .` exits `0` with `0` errors and `0` warnings—confirming required tokens (`--background`, `--foreground`, `--primary`, `--c1-bevel-light`, `--c1-amber-led`), `@media (prefers-reduced-motion: reduce)`, zero banned classes, and exclusive `@phosphor-icons/react` usage.
2. **Amber Contrast & Dual-Mode Parity**: Verify `#f59e0b` amber buttons strictly use `#120d00` dark ink (`9.9:1 AAA`) in Dark mode and `#b45309` with `#ffffff` ink (`5.02:1 AA`) in Light mode, with zero hardcoded `#hex` literals in `templates/*.tsx`.
3. **Precision Circuit HUD Craft**: Confirm the Hero Circuit HUD renders crisp directional bevels, orthogonal PCB traces, opaque `rx="4"` hardware status pills with ZERO text collisions, offscreen animation pausing, and zero cartoon gamepad clipart SVGs.
4. **Interactive Memory Card & Live Settings Propagation**: Saving/ejecting cartridges in `Cartridges` updates the 16-block Memory Card HUD and header counter live; toggling `Show halftone dot grid`, `Amber LED glow`, or `Default genre` in `Settings` visibly changes the portal and target screens immediately.
5. **Keyboard & Nested Escape Gate**: Pressing `Cmd/Ctrl+K` opens the command palette (`aria-modal="true"`); opening a custom `Select` listbox and pressing `Escape` closes ONLY the listbox first via capture-phase `stopPropagation()`.
6. **Zero-Overlap Multi-Width Responsive Gate**: Header and content maintain `0px` horizontal overflow and `0` overlapping or clipped buttons across `390px`, `720px–1080px` (drawer), and `1280px–1440px` viewports.

---

## 100-Point Grading Rubric (Console01 — Y2K Chrome Web)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#dce1f2` / `#eef1fa` / `#151724` / `#b45309`) & Dark (`#151724` / `#23283d` / `#f2f5ff` / `#f59e0b`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.25rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`bevel-press-detent`, `amber-led-blink`, `circuit-trace-flow`, `cartridge-slot-slide`, `marquee-pixel-scroll`); `ScrollReveal` (`.c1-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check console01 --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`, `from-fuchsia-500`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Console01 — Y2K Chrome Web** visual hierarchy (`Barlow Condensed` display, `Space Grotesk` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
