# EVALS.md — Microfeed — Social Stream Automated & Visual Assertions (v2.2.0)

Run these 6 evaluation suites whenever verifying a new application or live preview built with `uikit-microfeed`.

---

## Eval 1 — Token Integrity & Dual-Mode Parity
- **Assertion**: `tokens.css` defines both Light (`:root`, `[data-theme="light"]`, `.light`) and Dark (`[data-theme="dark"]`, `.dark`) scopes, `tokens/tokens.json` contains `>= 55` W3C DTCG leaf `$value` tokens, and `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`) exposes `18–22` variables across `["Light", "Dark"]`.
- **Pass Criteria**: Switching `data-theme="dark"` flips canvas `#ffffff -> #101010`, composer `#fafafa -> #181818`, hairline `#e5e5e5 -> #262626`, and primary CTA `#0a0a0a -> #f5f5f5` with zero hardcoded `#hex` leaks in `templates/*.tsx`.

## Eval 2 — Hairline Layout & Responsive Drawer Clearance
- **Assertion**: Centered reading rail stays `<= 640px` on desktop with `1px` post row dividers (`border-top`) and zero individual post drop shadows; sticky header adapts cleanly at `1160px`, `768px`, and `390px` container widths.
- **Pass Criteria**: `scrollWidth <= clientWidth` (`0px` horizontal overflow) at `390px`, `768px`, `960px`, and `1440px`, with zero overlapping header controls.

## Eval 3 — End-to-End Composer & Stream Interaction Loop
- **Assertion**: Typing a note into the Home composer and clicking `Publish` prepends a new hairline post row immediately and increments telemetry counters; toggling `Heart` and `Repost` updates counts and `aria-pressed`; submitting an inline reply appends to the post's reply list.
- **Pass Criteria**: Zero console errors, live DOM updates reflect exact formatted numbers, and empty submissions trigger a visible `role="alert"` message.

## Eval 4 — Keyboard, Select & Nested Escape Hygiene
- **Assertion**: `Cmd/Ctrl+K` opens `[role="dialog"][aria-modal="true"]`; custom `<MicrofeedSelect />` supports `ArrowDown`/`ArrowUp`/`Home`/`End`/`Enter`; pressing `Escape` while the Select menu is open closes ONLY the Select menu and leaves parent panels open.
- **Pass Criteria**: Capture-phase `Escape` stops propagation cleanly and restores focus to the triggering button.

## Eval 5 — Live Settings Propagation Across Target Screens
- **Assertion**: Changing `Compact hairline density`, `Timestamp format (relative/exact)`, or `Dark mode` on `Settings` and clicking `Save preferences` visibly updates `Stream` and `Mentions`.
- **Pass Criteria**: Post padding switches immediately (`10px` vs `14px`), timestamps flip between relative (`14m`) and exact (`14:22 UTC`), and theme tokens switch instantaneously.

## Eval 6 — CLI Check, TypeScript & Brand-Safety Cleanliness
- **Assertion**: `npx uikits-md check microfeed --dir .`, `tsc --noEmit`, ESLint, and brand-safety regex scans run cleanly across the skill pack and application code.
- **Pass Criteria**: `0` CLI errors, `0` TypeScript errors, `0` ESLint errors/warnings, `0` banned brand mentions, and `0` placeholder media URLs.

---

## 100-Point Grading Rubric (Microfeed — Social Stream)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#ffffff` / `#fafafa` / `#0a0a0a` / `#0a0a0a`) & Dark (`#101010` / `#181818` / `#f5f5f5` / `#f5f5f5`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.75rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`like-heart-pop`, `post-row-insert`, `repost-spin-snap`, `composer-sheet-rise`, `tab-underline-glide`); `ScrollReveal` (`.mf-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check microfeed --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`, `bg-gradient-to-br from-violet-600`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Microfeed — Social Stream** visual hierarchy (`Inter` display, `Inter` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
