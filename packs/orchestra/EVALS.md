# EVALS.md — Orchestra Agent Graph Acceptance Suite (v2.2.0)

Evaluate every application or preview built with `uikit-orchestra` against these 6 weighted automated and visual assertions. A release passes only at **>= 90 / 100** with **0** TypeScript, accessibility, brand-safety, or CLI linter errors.

---

## 1. Weighted Acceptance Matrix (6 Assertions)

| # | Assertion | Weight | Automated & Visual Verification Criteria |
| :--- | :--- | :--- | :--- |
| **1** | **Dual-Mode Palette & AAA Ice-Blue Contrast** | `20 pts` | Default dark renders `#090d12` canvas, `#111822` decks, `#edf2f7` ink, `#38bdf8` primary CTA paired with `#07131c` (`8.76:1 AAA`), and `#10b981` emerald active steps. Toggling `.light` / `[data-theme="light"]` switches cleanly to `#f7fafc` canvas, `#ffffff` decks, `#0f172a` ink, `#0284c7` accent, and `#0369a1` AA button text with zero hardcoded `#hex` overrides. |
| **2** | **DOM-First Execution Graph & Trace Waterfall** | `20 pts` | `<TraceWaterfallPanel />` renders DOM-first interactive `<button>` execution node cards (4→2→1 responsive grid, top stage accent bars, proportional latency share micro-bars, upstream/downstream highlighting, dedicated hop-latency `.oc-trace-edge` gutters, zero `<svg><rect><text>` boxes) synchronized with expandable parent spans, span-kind filters (`PLAN`/`LLM`/`TOOL`/`EVAL`), animated `.oc-span-bar`, `.oc-drawer-slide` payload inspector, live `.oc-log-line` append, and Loading, Empty, and Error states. |
| **3** | **Tool Connector Hub & Edge-Flow Strip** | `15 pts` | `<ToolConnectorMatrix />` filters by category tabs (`role="tablist"`) and search text, toggles connector bindings (`aria-pressed`) updating the live bound counter, displays `tabular-nums` p95 latencies, and renders the DOM-first router-to-sandbox topology header with dedicated `.oc-trace-edge` hairline gutter. |
| **4** | **Motion Profile, Offscreen Pause & No-JS Safety** | `15 pts` | All 5 motion profiles (`trace-edge-flow`, `span-bar-expand`, `node-ring-pulse`, `drawer-crisp-slide`, `log-line-append`) execute cleanly; scrolling `0 -> bottom -> 0` leaves `0` stuck `.oc-reveal` elements at `opacity: 0`; `[data-offscreen="true"]` pauses ambient animations; `prefers-reduced-motion: reduce` disables all keyframes and transitions. |
| **5** | **WCAG 2.2 AA, Keyboard Flows & Responsive Fit** | `15 pts` | Skip-to-content link works on all routes; `<CommandPalette />` supports `Cmd/Ctrl+K`, `ArrowUp`/`ArrowDown`, `Enter`, and nested `Escape` (clear query then close + restore focus); mobile nav drawer enforces `role="dialog"`, `aria-modal="true"`, `Esc`, and focus restore; `0px` horizontal overflow at `1440×900` and `390×844`. |
| **6** | **CLI Check, Strict TypeScript & Brand Hygiene** | `15 pts` | `npx uikits-md check orchestra --dir .` returns `0` errors; `tsc --noEmit` exits `0` under `strict: true`; all icons import from `@phosphor-icons/react`; zero external stock placeholder URLs and zero third-party brand leaks. |

---

## 2. Hard Failure Disqualifiers

- White text placed on dark `#38bdf8` buttons (`2.13:1` contrast violation).
- Any hardcoded `#hex` color blocking Light ↔ Dark mode parity inside reusable templates.
- Any stuck `opacity: 0` `.oc-reveal` element or missing `prefers-reduced-motion` guard.
- Any broken keyboard trap in `<CommandPalette />` or mobile navigation drawer.
- Any third-party brand mention, trademark, or external stock placeholder URL in code or copy.
