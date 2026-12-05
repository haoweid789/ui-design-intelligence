# EVALS.md — Newswire Automated & Visual Verification Suite (v2.2.0)

Run these 6 assertions on every build using `uikit-newswire` before release.

---

## Eval 1 — Token & Manifest Integrity
- **Check**: `meta.json` lists all 27 UTF-8 files 1:1 with disk, `version === "2.2.0"`, `radius === "0.25rem"`, `tokens/tokens.json` contains `>= 55` leaf `$value` tokens, and `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`) defines `>= 18` Light/Dark variables.
- **Pass Criteria**: Zero missing files, zero binary files listed in `meta.json`, valid JSON parsing across all 4 JSON files.

## Eval 2 — Anti-Vibecode & Geometry Lint (`uikits-md check`)
- **Check**: Run `runCheck({ kitId: "newswire", targetDir, registryDir })`.
- **Pass Criteria**: `0 errors`, `0 warnings`, zero banned classes (`rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `backdrop-blur-xl`), zero generic purple/indigo gradients, zero placeholder media patterns.

## Eval 3 — Dual-Mode & Zero-Hex Template Discipline
- **Check**: Inspect `templates/*.tsx` for raw `#hex` literals and verify `[data-theme="dark"]` / `.dark` switch flips surface, ink, live crimson (`#ef4444` + `#101010` ink), and amber (`#f59e0b` + `#101010` ink) cleanly.
- **Pass Criteria**: `0` hardcoded `#hex` colors in `templates/*.tsx`; every foreground/background pair maintains `>= 4.5:1` WCAG 2.2 AA contrast in both themes.

## Eval 4 — Editorial Header & Container Responsiveness
- **Check**: Inspect preview and shell at `390px` (mobile), `768px` (tablet / 50% drawer), `1024px`, and `1440px` (desktop).
- **Pass Criteria**: Zero horizontal page overflow (`scrollWidth <= clientWidth`), zero overlapping nav/utility buttons, 2-row drawer header activates cleanly under `1160px`, and tight mobile layout under `520px`.

## Eval 5 — Interactive Workflow & Keyboard Escape Order
- **Check**: Open custom desk Select inside Editions, press `Escape` -> Select closes without closing parent drawer/modal. Open `Cmd+K` palette -> search filters dispatches -> `Escape` closes palette. Update Settings (Headline size, Breaking ticker, Default desk) -> Save -> verify target screens update immediately.
- **Pass Criteria**: Every state mutation is observable, reversible via Reset, and keyboard-accessible.

## Eval 6 — Motion, Offscreen Pause & Brand Safety
- **Check**: Toggle `prefers-reduced-motion: reduce` -> all animations halt while content stays `opacity: 1`. Scroll telemetry hero offscreen -> `[data-offscreen="true"]` pauses ambient animations. Run brand-safety scan across all pack and preview files.
- **Pass Criteria**: `0` brand leaks, `0` clipart SVGs of real-world subjects, `0` SVG text collisions, `0` TypeScript or ESLint errors.

---

## 100-Point Grading Rubric (Newswire — Global News)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#ffffff` / `#f6f6f6` / `#111111` / `#c81e1e`) & Dark (`#101010` / `#1a1a1a` / `#f2f2f2` / `#ef4444`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.25rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`live-dot-beacon`, `headline-row-fade`, `ticker-smooth-glide`, `section-rule-draw`, `reader-drawer-slide`); `ScrollReveal` (`.nw-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check newswire --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-2xl`, `rounded-3xl`, `bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Newswire — Global News** visual hierarchy (`Instrument Serif` display, `Inter` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
