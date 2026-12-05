# EVALS.md — Console Internal Ops Acceptance Suite (v2.2.0)

Evaluate every internal-tools workbench, query console, CI matrix, or landing page built with `uikit-console` against these 6 weighted automated and visual assertions. A build ships only at **>= 90 / 100** with **0** TypeScript, CLI linter, accessibility, or brand-safety errors.

---

## 1. Weighted Acceptance Matrix (6 Assertions)

| # | Assertion | Weight | Automated & Visual Verification Criteria |
| :--- | :--- | :--- | :--- |
| **1** | **Warm Bone/Charcoal Dual-Mode Palette & WCAG Contrast** | `20 pts` | Default Light renders `#f5f4f0` warm bone canvas, `#ffffff` pure white inspector panes, `#1c1b19` warm charcoal top chrome & ink (`15.64:1 AAA`), `#d8d5ce` hairlines, and `#2563eb` decisive blue CTA with `#ffffff` ink (`5.17:1 AA`). Toggling `.dark` / `[data-theme="dark"]` shifts cleanly to `#141413` canvas, `#1e1d1b` panes, `#f3f2ee` ink, and `#60a5fa` accent with `#141413` ink (`7.25:1 AAA`) and zero hardcoded `#hex` overrides. |
| **2** | **Interactive SQL / API Query Workbench** | `20 pts` | `<QueryBuilderPanel />` switches between SQL/API query presets, allows live editing inside `var(--cn-code-bg)`, executes via `Run Query` or `Cmd/Ctrl+Enter` with `.cn-query-pulse`, switches `Results` / `JSON` / `Explain Plan` tabs (`role="tablist"`), snaps `.cn-row-snap` on selected rows, and renders styled Loading, Empty, and Error states. |
| **3** | **CI Build Job Matrix & Slide-Open Log Drawer** | `15 pts` | `<BuildPipelineMatrix />` filters jobs by status pills and search text, triggers new runs (`Trigger Build`), re-runs selected jobs live, renders 4-stage progression cells with `tabular-nums` durations, and opens the `.cn-drawer-open` Job Log Drawer with `Escape` dismissal. |
| **4** | **Motion Profile, Offscreen Pause & No-JS Safety** | `15 pts` | All 5 registered motion profiles (`grid-panel-settle`, `query-run-pulse`, `row-select-snap`, `drawer-crisp-open`, `status-dot-fade`) operate via `tokens.css`; scrolling `0 → bottom → 0` leaves `0` stuck `.cn-reveal` nodes at `opacity: 0`; `[data-offscreen="true"]` pauses repeating animations; `prefers-reduced-motion: reduce` disables all motion. |
| **5** | **WCAG 2.2 AA, Keyboard Flows & Responsive Fit** | `15 pts` | Skip-to-content link works on every route; `<CommandPalette />` supports `Cmd/Ctrl+K`, `ArrowUp`/`ArrowDown`, `Enter`, and nested `Escape` (clears query before closing + restores focus); mobile rail drawer enforces `role="dialog"`, `aria-modal="true"`, `Esc`, and focus restore; `0px` horizontal overflow at `1440×900` and `390×844`. |
| **6** | **CLI Check, Strict TypeScript & Brand Hygiene** | `15 pts` | `npx uikits-md check console --dir .` returns `0` errors; `tsc --noEmit` exits `0` under `strict: true`; all icons import from `@phosphor-icons/react`; zero third-party brand mentions and zero external stock placeholder URLs. |

---

## 2. Hard Failure Disqualifiers

- White text placed on dark-mode `#60a5fa` fills (`2.54:1` contrast violation).
- Any hardcoded `#hex` fill/text literal inside reusable TSX templates breaking Light ↔ Dark mode parity.
- Any stuck `opacity: 0` `.cn-reveal` element or absent `@media (prefers-reduced-motion: reduce)` rule.
- Broken nested `Escape` or focus trap inside `<CommandPalette />`, job log drawer, or mobile navigation drawer.
- Any third-party brand trademark or external stock placeholder URL anywhere in code, mock datasets, or documentation.
