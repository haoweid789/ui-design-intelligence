# Bankline — Agent Verification & Eval Gates (v2.2.0)

Run all 6 verification gates before certifying any Bankline implementation or release.

---

## Eval 1: Exact Registry & Machine Token Integrity
- Confirm all 27 UTF-8 files listed in `meta.json` exist 1:1 on disk with zero binary files referenced.
- Verify `tokens/tokens.json` parses cleanly with `>= 55` W3C DTCG leaf `$value` entries.
- Verify `tokens/figma-variables.json` specifies `"schemaVersion": "1.0.0"`, `"modes": ["Light", "Dark"]`, and `18–22` dual-mode variables.

## Eval 2: Dual-Mode WCAG 2.2 AA Contrast & Two-Color Action Separation
- Confirm Light default (`#ffffff` / `#f3f6fa` / `#0f1c2e`) and Dark companion (`#0b111c` / `#131c2e` / `#f1f5f9`) both pass `>= 4.5:1` on body text, muted text, and CTA buttons.
- Confirm dark-mode `#60a5fa` primary and `#34d399` open-green CTAs pair with `#0b111c` dark text (`>= 7.4:1 AAA`).
- Confirm Forest Green (`.bk-btn-open`) appears strictly on account-opening/commit actions, never on generic navigation links.

## Eval 3: Zero Hardcoded `#hex`, Zero Vibecode Gradients & Zero Clipart
- Run `npx uikits-md check bankline --dir <target>` and assert `errors === 0`.
- Confirm all 7 TSX templates in `templates/` contain zero hardcoded `#hex` color literals and import icons exclusively from `@phosphor-icons/react`.
- Confirm zero cartoon `<svg>` clipart of physical buildings/cards/people and zero external stock placeholder URLs.

## Eval 4: Strict TypeScript & Live Interactive Workflow
- Compile all 7 templates under strict TypeScript (`tsc --noEmit`) with `0` errors.
- Verify interactive balance masking, currency switching (`USD`/`GBP`), APY slider calculation, transfer validation + live balance debit, statement search + dropdown filter, and receipt drawer focus restoration.

## Eval 5: Keyboard, Nested Escape & Reduced-Motion Compliance
- Verify skip link (`#main-content`), custom `<BanklineSelect>` arrow/Home/End/Enter navigation, and capture-phase `Escape` closing dropdowns before modals/drawers.
- Verify `⌘K` Command Palette clears query on first `Escape` and closes on second `Escape`.
- Verify `prefers-reduced-motion: reduce` disables all animations while preserving full visibility.

## Eval 6: Responsive Container & Drawer Layout Clearance
- Verify `0px` horizontal overflow and zero header overlap at `390px`, `720px`, `900px`, `960px`, `1080px`, `1280px`, and `1440px` container widths inside both full-tab and 50% slide-over drawer viewports.

---

## 100-Point Grading Rubric (Bankline — Consumer Bank)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#ffffff` / `#f3f6fa` / `#0f1c2e` / `#0b5ed7`) & Dark (`#0b111c` / `#131c2e` / `#f1f5f9` / `#60a5fa`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.375rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`balance-count-settle`, `card-hover-elevate`, `transfer-confirm-pop`, `tab-bar-glide`, `alert-slide-in`); `ScrollReveal` (`.bk-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check bankline --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `rounded-2xl`, `shadow-2xl`, `bg-black`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Bankline — Consumer Bank** visual hierarchy (`Inter` display, `Inter` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
