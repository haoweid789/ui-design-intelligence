# Showcase — Masonry Gallery — Evaluation Assertions (v2.2.0)

Automated and visual checks an agent or reviewer MUST verify before shipping any Showcase surface:

1. **Pure White Chrome & Glossy Black Primary Pills**:
   - Default Light canvas renders `#ffffff`, filter rail `#f8f7f4`, primary action pills `#0d0c22` with `#ffffff` ink (`19.5:1`), and rose-crimson `#d92b6b` restricted to search submit, active hearts/saves, and focal accents.
2. **Dark Exhibition Mode Contrast Parity**:
   - Toggling `[data-theme="dark"]` shifts canvas to `#0d0d12`, surfaces to `#171720`, ink to `#f5f5f9` (`17.8:1`), and dark rose `#f472b6` paired with `#0d0d12` dark ink (`7.89:1 AAA`).
3. **Hero Studio Media & Zero Clipart SVGs**:
   - Hero centerpiece embeds verified local `.webp` studio artwork (`fetchPriority="high"`, locked `4:3` aspect ratio, `CLS === 0`, contrast-safe author capsule). Zero primitive cartoon `<svg>` polygons representing physical objects.
4. **Interactive Shot Inspector & 5-Swatch Copy**:
   - Clicking any shot opens `role="dialog" aria-modal="true"` showing full media, working Like bounce + Save state, and 5 clickable hex swatches announcing clipboard copy (or clean fallback notice).
5. **Keyboard & Nested Escape Fidelity**:
   - `Cmd/Ctrl+K` opens Command Palette; custom `ShowcaseSelect` navigates via `ArrowUp`/`ArrowDown`/`Home`/`End`/`Enter`; pressing `Escape` while a dropdown is open closes ONLY the dropdown without dismissing parent modals/drawers.
6. **Zero Overflow & Drawer Header Integrity**:
   - Verified `0px` horizontal overflow and `0` overlapping or clipped header buttons across `390px`, `720px`, `900px`, `960px`, `1080px`, and `1280px` container widths, plus `npx uikits-md check showcase` passing with `0` errors.

---

## 100-Point Grading Rubric (Showcase — Masonry Gallery)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#ffffff` / `#f8f7f4` / `#0d0c22` / `#0d0c22`) & Dark (`#0d0d12` / `#171720` / `#f5f5f9` / `#f5f5f9`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.75rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`shot-card-lift`, `like-heart-bounce`, `filter-pill-slide`, `overlay-scrim-fade`, `modal-scale-settle`); `ScrollReveal` (`.sh-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check showcase --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`, `bg-gradient-to-br from-fuchsia-500`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Showcase — Masonry Gallery** visual hierarchy (`Instrument Serif` display, `Plus Jakarta Sans` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
