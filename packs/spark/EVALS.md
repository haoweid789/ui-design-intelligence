# EVALS.md — Spark Build Framework Acceptance Suite (v2.2.0)

Evaluate every application or portal built with `uikit-spark` against this 100-point commercial rubric. A build passes only at **>= 90 / 100** with **0** CLI lint errors, **0** TypeScript errors, and **0** brand-safety violations.

---

## 1. Six Weighted Automated & Visual Acceptance Assertions

| # | Assertion Scenario | Weight | Pass Criteria |
| :--- | :--- | :--- | :--- |
| **1** | **Ruled-Grid Showcase, CLI Tabs & Serif Doc Band** | `20 pts` | Dark `#101116` canvas with `#181a22` `.sp-ruled-cell.sp-tick-frame` grid, `Plus Jakarta Sans` `-0.035em` H1, `#071c14` ink on `#34d399` Mint primary CTA (`9.22:1` AAA), working package-manager install tabs with `.sp-code-tab` glide underline + copy confirmation, and `.sp-serif-band` `Georgia` reading section. |
| **2** | **Interactive HMR Benchmark Arena & Module Graph** | `20 pts` | `<HmrBenchmarkPanel />` switches scenarios (`Cold Start`, `HMR Update`, `Prod Build`) and replays `.sp-hmr-bar` races with `tabular-nums` speedup tags; `<ModuleGraphGrid />` filters by category/search, copies CLI install snippets, and opens/closes module details with `Escape`. |
| **3** | **Dark ↔ Editorial Paper Light Mode Parity** | `15 pts` | Toggling `[data-theme="light"]` / `.light` flips every shell, cell, code window, badge, command palette, and SVG sparkline cleanly to `#fafaf8` paper / `#ffffff` surface / `#16181d` ink / `#047857`–`#059669` emerald / `#6d28d9` violet with zero hardcoded hexes and >= 4.5:1 body contrast. |
| **4** | **Motion Choreography, Offscreen Pause & Reduced Motion** | `15 pts` | All 5 signature motions (`cell-hairline-glow`, `hmr-bar-race`, `code-tab-glide`, `pill-spring-snap`, `hero-halo-breathe`) run compositor-only; full scroll sweep leaves `0` stuck `.sp-reveal:not(.is-in)` nodes; offscreen ambient animations pause via `[data-offscreen="true"]`; `prefers-reduced-motion: reduce` disables all motion. |
| **5** | **WCAG 2.2 AA, Keyboard Flow & Responsive Layout** | `15 pts` | Skip-to-content link focuses `#main-content`; `Cmd/Ctrl+K` opens `<CommandPalette />` with `ArrowUp`/`ArrowDown`/`Enter` + nested `Escape` focus restore; collapsible docs sidebar defaults closed on mobile (`390×844`) with `0px` horizontal overflow across `390px` and `1440px`; saved Settings affect target screens visibly. |
| **6** | **CLI Anti-Vibecode Gate, Typecheck & Brand Hygiene** | `15 pts` | `npx uikits-md check spark --dir .` returns `0` errors; `tsc --noEmit` and production build exit `0`; `0` console/page errors; `0` third-party brand leaks or placeholder stock URLs; icons imported exclusively from `@phosphor-icons/react`. |

---

## 2. Automatic Disqualifiers (Immediate Fail)

- White text placed on dark-mode `#34d399` Mint buttons or badges.
- Any hardcoded `#hex` color literal blocking Dark ↔ Editorial Paper Light inversion in reusable TSX templates.
- Any stuck `opacity: 0` scroll-reveal container or broken keyboard trap in `<CommandPalette />` or mobile docs drawer.
- Any third-party framework/company trademark or external stock placeholder image URL in code, fixtures, or documentation.
