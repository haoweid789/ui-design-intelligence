# EVALS.md — Coffeehouse — Craft Retail (v2.2.0)

Six automated and visual verification assertions every generated `coffeehouse` application MUST pass before release:

1. **Token & Geometry Gate (`uikits-md check`)**: Running `npx uikits-md check coffeehouse --dir .` returns `0` errors and `0` warnings—confirming `--background`, `--foreground`, `--primary`, `--cf-house-green`, `--cf-gold`, `@media (prefers-reduced-motion: reduce)`, zero banned classes (`rounded-3xl`, `bg-black`, vibecode gradients), and `@phosphor-icons/react` usage.
2. **Zero Hardcoded Colors in Reusable Templates**: Static scan across `templates/*.tsx` confirms zero `#hex` literals in component styling; switching `[data-theme="light"]` ↔ `[data-theme="dark"]` shifts the entire surface cleanly with WCAG 2.2 AA contrast (`>= 4.5:1`).
3. **Anti-Cartoon-SVG Photography Gate**: Visual audit of the Hero and menu banners confirms `/images/hero-pour.webp` (or verified local studio `.webp` media) renders with `fetchPriority="high"`, locked `aspect-ratio`, `CLS === 0`, warm contrast scrim, and ZERO cartoon SVG cups or pastries.
4. **Interactive Customizer & Live Settings Propagation**: Selecting cup sizes (`Tall`/`Grande`/`Venti`), milk base, and espresso shots recalculates tabular price, calories, and Stars immediately; toggling `Show Calorie Badges` or `Default Milk` in `Settings` visibly updates `Order` and `Rewards`.
5. **Keyboard & Nested Escape Gate**: Pressing `Cmd/Ctrl+K` opens the command palette (`aria-modal="true"`); opening a custom `Select` listbox and pressing `Escape` closes ONLY the listbox first without dismissing the parent drawer or modal.
6. **Zero-Overlap Multi-Width Responsive Gate**: Header and content maintain `0px` horizontal overflow and `0` overlapping/clipped navigation buttons across `390px` (mobile), `720px–1080px` (50% preview drawer), and `1280px–1440px` (desktop).

---

## 100-Point Grading Rubric (Coffeehouse — Craft Retail)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#f7f5f0` / `#ffffff` / `#1e3932` / `#00754a`) & Dark (`#111c19` / `#182924` / `#f4f1ea` / `#34d399`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.75rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`star-meter-fill`, `menu-card-rise`, `pill-toggle-spring`, `bag-badge-pop`, `warm-fade-in`); `ScrollReveal` (`.cf-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check coffeehouse --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`, `from-fuchsia-500`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Coffeehouse — Craft Retail** visual hierarchy (`Plus Jakarta Sans` display, `Plus Jakarta Sans` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
