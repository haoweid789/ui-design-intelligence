# EVALS.md — Searchly Search API Acceptance Suite (v2.2.0)

Use this 100-point rubric and 6 executable assertions to verify any UI generated or reviewed under `uikit-searchly` v2.2.0.
**Pass Threshold:** `>= 90 / 100` with **`0` accessibility errors, `0` CLI anti-vibecode errors, `0` brand-safety hits, and `0` TypeScript errors**.

---

## 1. Scoring Matrix

| Category | Weight | Verification Criteria |
| :--- | :---: | :--- |
| **1. Midnight-Navy & Electric-Blue Fidelity** | `20 pts` | `#0a1026` dark canvas, `#131c3d` panels, `#f1f5ff` ink, single `#2563eb` electric-blue CTA (`5.17:1 AA` w/ white), `#38bdf8` cyan latency telemetry, `Space Grotesk` tightly tracked headings + `Inter` body + `JetBrains Mono` tabular numbers, `0.5rem` button/panel radii + pill `.sr-search-pill`. |
| **2. Dual-Mode Semantic Token Parity** | `15 pts` | Zero hardcoded `#hex` literals in component TSX; toggling `[data-theme="light"]`/`.light` and `[data-theme="dark"]`/`.dark` switches seamlessly between `#0a1026`/`#2563eb` and `#f7f9fc`/`#1d4ed8` with `>= 4.5:1` WCAG 2.2 AA contrast. |
| **3. Interactive Search & Ranking Craft** | `20 pts` | `<InstantSearchPlayground />` filters synchronously with live `.sr-latency-snap` gauge updates, removable `.sr-facet-pop` chips, match marks, JSON copy, and Loading/Empty/Error states; `<RelevanceRankingPanel />` reorders criteria by keyboard and recalculates composite scores live. |
| **4. Motion, Offscreen Pause & Zero Stuck Reveals** | `15 pts` | All 5 motion profiles (`hit-row-cascade`, `latency-bar-snap`, `facet-chip-pop`, `stage-band-fade`, `score-meter-fill`) + `.sr-skeleton` driven via compositor-only keyframes; `[data-offscreen="true"]` pauses repeating animations; `<ScrollReveal />` has `0` stuck `opacity: 0` nodes; `prefers-reduced-motion` honored. |
| **5. Accessibility & Data-Viz Rigor** | `15 pts` | Universal `<a href="#main-content">` skip link, `CommandPalette` nested `Escape` & focus restore, `2px solid var(--focus-ring)` outlines, `@media (forced-colors: active)`, `<Sparkline />` `role="img"` + `<table className="sr-only">`, `<LatencyGaugeCard />` `role="progressbar"`. |
| **6. Brand-Safety, Media & Static Build Gates** | `15 pts` | `@phosphor-icons/react` exclusively, zero third-party vendor names or external stock placeholder URLs, `0px` horizontal overflow at `390×844` and `1440×900`, `npx uikits-md check searchly --dir .` returns `0` errors, `tsc --noEmit` exits `0`. |

---

## 2. Six Automated & Visual Agent Assertions

1. **Assertion 1 — Dual-Mode Token Resolution**: Verify computed CSS custom properties on `document.documentElement` equal `#0a1026` (`--background`), `#131c3d` (`--surface`), `#2563eb` (`--primary`), and `#38bdf8` (`--highlight`) in Dark mode, and flip cleanly to `#f7f9fc`, `#ffffff`, `#1d4ed8`, and `#0369a1` when `data-theme="light"` is set.
2. **Assertion 2 — Instant Search & Latency Gauge Reactivity**: Type `"vector"` into `<InstantSearchPlayground />`, toggle a facet chip, and assert: (a) hit count updates synchronously, (b) matched `<mark class="sr-mark">` highlights render, (c) a removable `.sr-facet-pop` chip mounts, and (d) the `.sr-latency-snap` gauge bar updates its percentage width while reporting `< 10.0 ms`.
3. **Assertion 3 — Live Relevance Ranking Recalculation**: In `<RelevanceRankingPanel />`, click `Move up` on `Semantic Vector Similarity` and toggle `Enable hybrid neural vector reranking` off/on; assert the `#1` ranked item and `.sr-score-fill` meter width update live inside the `aria-live="polite"` preview column.
4. **Assertion 4 — Nested `Escape` & Focus Restoration**: Open `<CommandPalette />` from the header trigger, type `"ranking"`, press `Escape` once (assert query clears while dialog stays open), then press `Escape` a second time (assert dialog unmounts and keyboard focus returns to the header trigger button).
5. **Assertion 5 — Zero Stuck Reveals, Zero Overflow & Offscreen Pause**: Scroll from top to bottom at both `390×844` mobile and `1440×900` desktop; assert `document.documentElement.scrollWidth <= window.innerWidth`, zero `.sr-reveal` elements remain below `opacity: 0.99`, and offscreen playgrounds carry `data-offscreen="true"` with paused animation play-state.
6. **Assertion 6 — CLI Lint, Brand Hygiene & Strict TypeScript**: Execute `npx uikits-md check searchly --dir .` (`summary.errors === 0`), run strict `tsc --noEmit` (`exit 0`), and verify zero banned brand names, zero hardcoded hex colors in TSX, and zero broken `<img>` elements (`complete && naturalWidth > 0`).
