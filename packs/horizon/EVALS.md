# EVALS.md — Horizon Automated & Visual Verification Gates (v2.2.0)

Run all 6 assertions before shipping any Horizon application or preview:

| Eval ID | Gate | Pass Criteria |
| :--- | :--- | :--- |
| `HZ-01` | **CLI & Token Integrity** | `runCheck({ kitId: "horizon" })` exits `0` (`summary.errors === 0`); all 8 `requiredTokens` resolve in Light and Dark modes. |
| `HZ-02` | **Studio Photography & Zero Clipart** | Hero embeds `/images/hero-drone.webp` via `<img>` with `fetchPriority="high"`, `naturalWidth > 0`, locked `aspect-ratio` (`CLS === 0`), descriptive `alt`, and zero clipart `<svg>` hardware illustrations. |
| `HZ-03` | **WCAG 2.2 AA/AAA Contrast** | Primary `#0066cc` pill uses `#ffffff` ink (`5.57:1` AA) in Light mode; `#38bdf8` pill uses `#0b0d10` ink (`10.1:1` AAA) in Dark mode; body text clears `>= 16:1`. |
| `HZ-04` | **Keyboard & Capture-Phase Escape** | Opening `<HorizonSelect />` inside a screen or overlay closes ONLY the dropdown on `Escape` without dismissing the parent drawer or Command Palette. |
| `HZ-05` | **Live Settings Propagation** | Toggling Metric/Imperial or RAW Bitrate visibility in Settings immediately updates Specs comparator bars, Home telemetry strip, and Firmware default model filter. |
| `HZ-06` | **Drawer & Mobile Responsiveness + Brand Hygiene** | Zero horizontal overflow or header button collisions at `390px`, `768px`, `960px`, and `1440px`; zero banned third-party brands or placeholder media URLs anywhere in the codebase. |

---

## 100-Point Grading Rubric (Horizon — Optics & Drones)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#ffffff` / `#f5f6f8` / `#14171c` / `#0066cc`) & Dark (`#0b0d10` / `#151920` / `#f2f5f9` / `#38bdf8`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.5rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`horizon-level-glide`, `tile-studio-lift`, `spec-bar-calibrate`, `pill-blue-press`, `telemetry-pulse`); `ScrollReveal` (`.hz-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check horizon --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`, `bg-black`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Horizon — Optics & Drones** visual hierarchy (`Space Grotesk` display, `Inter` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
