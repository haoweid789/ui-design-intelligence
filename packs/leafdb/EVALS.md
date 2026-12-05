# EVALS.md — Leafdb Document Database Acceptance Suite (v2.2.0)

Evaluate every document database studio, aggregation workbench, cluster monitor, or marketing landing page built with `uikit-leafdb` against these 6 weighted automated and visual assertions. Ship only at **>= 90 / 100** with **0** TypeScript, CLI check, WCAG, or brand-safety errors.

---

## 1. Weighted Acceptance Matrix (6 Assertions)

| # | Assertion | Weight | Automated & Visual Verification Criteria |
| :--- | :--- | :--- | :--- |
| **1** | **Evergreen-Slate Dual-Mode Palette & Spring-Leaf AAA Contrast** | `20 pts` | Default Dark renders `#001e2b` ground, `#062a3a` cards, `#f2f8f5` ink (`15.99:1 AAA`), `#00684a` deep forest badges, and `#00ed64` spring-leaf primary pills strictly paired with `#001e2b` dark ink (`10.89:1 AAA`). Switching to Light renders `#ffffff` canvas, `#f5f9f7` cards, `#001e2b` ink (`17.20:1 AAA`), and `#00684a` primary CTA (`#ffffff` ink, `6.82:1 AA`) with zero hardcoded `#hex` colors in templates. |
| **2** | **Interactive JSON Aggregation Pipeline Builder** | `20 pts` | `<AggregationPipelineCard />` switches between presets (`$vectorSearch`, `$group`, `$lookup`), adds/toggles stages, edits live JSON inside `var(--lf-code-bg)`, executes via `Run Pipeline` or `Cmd/Ctrl+Enter` with `.lf-pipe-flow`, expands/collapses nested JSON nodes via `.lf-doc-expand`, switches `Documents` / `Raw JSON` / `Explain Stats` tabs (`role="tablist"`), and supports Loading, Empty, and Error states. |
| **3** | **Cluster Topology Grid & Node Inspector Drawer** | `15 pts` | `<ClusterTopologyGrid />` filters shards by status pills and search text, animates storage/memory meters with `.lf-shard-bar`, triggers `Rebalance Shards` and `Step Down Primary`, displays `.lf-leaf-pulse` primary indicators, and opens the `.lf-drawer-slide` Node Inspector Drawer with `Escape` focus restoration. |
| **4** | **Motion Profile, Offscreen Pause & No-JS Visibility** | `15 pts` | All 5 registered motion profiles (`stage-pipe-flow`, `leaf-pulse-glow`, `doc-tree-expand`, `shard-bar-calibrate`, `drawer-smooth-slide`) function through `tokens.css`; scrolling `0 → bottom → 0` leaves `0` stuck `.lf-reveal` blocks at `opacity: 0`; `[data-offscreen="true"]` pauses repeating animations; `prefers-reduced-motion: reduce` disables all motion. |
| **5** | **WCAG 2.2 AA, Keyboard Flows & Responsive Integrity** | `15 pts` | Skip-to-content link works on every route; `<CommandPalette />` supports `Cmd/Ctrl+K`, `ArrowUp`/`ArrowDown`, `Enter`, and nested `Escape` (clears filter query before closing + restores focus); mobile rail drawer sets `role="dialog"`, `aria-modal="true"`, `Esc`, and focus restore; `0px` horizontal overflow at `1440×900` and `390×844`. |
| **6** | **CLI Lint, Strict TypeScript & Brand-Safety Hygiene** | `15 pts` | `npx uikits-md check leafdb --dir .` exits with `0` errors; `tsc --noEmit` exits `0` under `strict: true`; all icons import exclusively from `@phosphor-icons/react`; zero third-party brand mentions and zero external stock placeholder URLs. |

---

## 2. Hard Failure Disqualifiers

- Placing white text (`#ffffff` or `#f2f8f5`) on `#00ed64` spring-leaf (`1.58:1` WCAG violation).
- Hardcoding `#001e2b`, `#062a3a`, `#00ed64`, or `#ffffff` inside reusable TSX templates instead of semantic CSS variables.
- Leaving any `.lf-reveal` element stuck at `opacity: 0` or omitting `@media (prefers-reduced-motion: reduce)`.
- Broken nested `Escape` or missing focus restoration on `<CommandPalette />`, Node Inspector Drawer, or mobile navigation drawer.
- Any third-party brand name, trademark, or external stock placeholder URL anywhere in code, mock JSON collections, or documentation.
