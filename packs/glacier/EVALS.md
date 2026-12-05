# EVALS.md — Glacier Data Cloud Acceptance Suite (v2.2.0)

Evaluate every enterprise data warehouse console, SQL worksheet workbench, compute governance table, or marketing site built with `uikit-glacier` against these 6 weighted automated and visual assertions. A build ships only at **>= 90 / 100** with **0** TypeScript, CLI linter, accessibility, or brand-safety errors.

---

## 1. Weighted Acceptance Matrix (6 Assertions)

| # | Assertion | Weight | Automated & Visual Verification Criteria |
| :--- | :--- | :--- | :--- |
| **1** | **Cool-White / Ice-Grey Dual-Mode Palette & WCAG Contrast** | `20 pts` | Default Light alternates `#ffffff` canvas and `#f2f6fa` cool ice-grey bands with `#0f1d2e` deep slate ink (`17.00:1 AAA`), `#071828` arctic navy footer/SQL well, `#0284c7` sky-blue primary pills, and `#0369a1` small blue links (`5.93:1 AA`). Toggling `.dark` / `[data-theme="dark"]` shifts cleanly to `#09111a` canvas, `#111d2c` panes, `#edf4fb` ink (`17.11:1 AAA`), and `#38bdf8` accent with `#09111a` ink (`8.86:1 AAA`) with zero hardcoded `#hex` overrides. |
| **2** | **Warehouse Fleet & Credit Meter Governance** | `20 pts` | `<WarehouseCostTable />` filters virtual warehouses by status and search text, animates `.gl-meter-fill` credit budget bars with `role="progressbar"` and threshold color shifts (`>= 80%` amber, `>= 95%` crimson), toggles `Resume` / `Suspend` and `Scale Up` live with `tabular-nums` recalculation, opens `.gl-row-fade` row details, and supports Loading/Empty/Error states. |
| **3** | **Multi-Tab SQL Analytics Workbench** | `15 pts` | `<SqlQueryWorkbench />` switches SQL worksheets with `.gl-tab-snap` indicators, edits SQL inside `var(--gl-code-bg)`, executes via `Run SQL` or `Cmd/Ctrl+Enter`, switches `Results` / `Query Profile` / `JSON` tabs (`role="tablist"`), displays right-aligned `tabular-nums` results, copies SQL with live-region confirmation, and supports Loading/Empty/Error states. |
| **4** | **Motion Profile, Offscreen Pause & No-JS Safety** | `15 pts` | All 5 registered motion profiles (`credit-meter-fill`, `band-cool-rise`, `query-tab-snap`, `schema-row-fade`, `pill-hover-lift`) operate via `tokens.css`; scrolling `0 → bottom → 0` leaves `0` stuck `.gl-reveal` nodes at `opacity: 0`; `[data-offscreen="true"]` pauses repeating animations; `prefers-reduced-motion: reduce` disables all motion. |
| **5** | **WCAG 2.2 AA, Keyboard Flows & Responsive Fit** | `15 pts` | Skip-to-content link works on every route; `<CommandPalette />` supports `Cmd/Ctrl+K`, `ArrowUp`/`ArrowDown`, `Enter`, and nested `Escape` (clears filter before closing + restores trigger focus); mobile rail drawer enforces `role="dialog"`, `aria-modal="true"`, `Esc`, and focus restore; `0px` horizontal overflow at `1440×900` and `390×844`. |
| **6** | **CLI Check, Strict TypeScript & Brand Hygiene** | `15 pts` | `npx uikits-md check glacier --dir .` returns `0` errors; `tsc --noEmit` exits `0` under `strict: true`; all icons import exclusively from `@phosphor-icons/react`; zero third-party brand mentions and zero external stock placeholder URLs. |

---

## 2. Hard Failure Disqualifiers

- White text placed on dark-mode `#38bdf8` fills (`2.14:1` WCAG violation).
- Any hardcoded `#hex` color literal inside reusable TSX templates breaking Light ↔ Dark semantic parity.
- Any stuck `opacity: 0` `.gl-reveal` element or missing `@media (prefers-reduced-motion: reduce)` rule.
- Broken nested `Escape` or missing focus restoration inside `<CommandPalette />` or mobile navigation drawer.
- Any third-party brand trademark or external stock placeholder URL anywhere in code, SQL samples, or docs.
