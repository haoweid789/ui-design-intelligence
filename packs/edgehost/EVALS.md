# EVALS.md — Edgehost — Web Edge Cloud Acceptance Suite (v2.2.0)

Use this deterministic 100-point rubric and 6 automated/visual assertions to verify any landing page, deployment console, or edge function workbench built with `uikit-edgehost`.

---

## 1. 100-Point Commercial Scoring Rubric

| Dimension | Weight | Verification Criteria |
| :--- | :--- | :--- |
| **1. Palette, Contrast Cards & 1rem Geometry** | `20 pts` | Cool mist `#f3f7f8` ground, pure white `#ffffff` `16px` (`1rem`) stages, deep teal-slate `#0f2228` contrast cards, `#0e7490` primary pills (`#ffffff` ink `5.36:1 AA`), electric cyan `#22d3ee` contrast/dark pills (`#071317` ink `10.43:1 AAA`), `Plus Jakarta Sans` + `JetBrains Mono` `tabular-nums`, zero banned classes. |
| **2. Motion Profiles & Offscreen Safety** | `20 pts` | All 5 profiles (`stage-card-glide`, `cyan-pill-spring`, `deploy-progress-sweep`, `region-dot-pulse`, `tab-rail-shift`) compositor-only; `<ScrollReveal>` immediate mount check + passive scroll fallback + horizontal rail outer-wrapper rule (`0` stuck `opacity: 0` nodes); `[data-offscreen="true"]` pause; full `prefers-reduced-motion: reduce`. |
| **3. Interactive Deployment & Edge Parity** | `20 pts` | Working `<EdgeDeployShell>`, `<AtomicPreviewList>` (env tabs, search, live deploy progress sweep trigger, safe clipboard URL copy, promote/rollback, empty reset), `<EdgeFunctionInspector>` (route & PoP switchers, sparkline, live invoke response log), `<CommandPalette>` (`⌘K`), settings propagation, and 4-state views. |
| **4. Dual-Mode & WCAG 2.2 AA Accessibility** | `20 pts` | 100% semantic CSS variables across Light (`[data-theme="light"]`) & Dark (`[data-theme="dark"]`) with zero hardcoded `#hex` utilities in templates, skip link (`#main-content`), `aria-current="page"`, `aria-pressed`, nested `Escape` dismissal, focus restoration, `@media (forced-colors: active)`, and `>= 4.5:1` contrast. |
| **5. Data-Viz, Media & Brand Safety** | `10 pts` | Dual-mode `--chart-1..5`, `<Sparkline>` with `role="img"` + `aria-label`, `@phosphor-icons/react` exclusively, verified local `<img>` assets (`naturalWidth > 0`) or dot-grid SVGs, and zero third-party trademarks or placeholder URLs. |
| **6. Automated CLI & TypeScript Gates** | `10 pts` | `0px` horizontal overflow at `390×844` and `1440×900`, `npx uikits-md check edgehost --dir .` returns `0` errors, `tsc --noEmit` exits `0`, and production build succeeds. |

---

## 2. Six Automated & Visual Agent Assertions

1. **Assertion 1 — Atomic Deploy & Preview URL Workflow (`AtomicPreviewList`)**:
   Click `"Trigger Atomic Deploy"`, verify a new row appears in `building` state with an animated `.eh-deploy-sweep` progress track, wait for transition to `ready` with a fresh `edge.example.com` URL, click `"Copy URL"` and confirm `"Copied"` feedback, switch environment tabs (`Production` → `Preview` → `Failed` → `All`), enter a non-matching query, and verify `"Reset Filters"` restores all rows cleanly.
2. **Assertion 2 — Deep Teal-Slate Edge Function Invocation (`EdgeFunctionInspector`)**:
   Switch edge routes (`/api/geo-route` → `/edge/auth-gate`), change PoP region (`iad1` → `sin1`), verify P95 latency, cache-hit bar, and `<Sparkline>` update immediately in `tabular-nums`, then click `"Invoke Edge Route"` electric-cyan pill and assert a new timestamped invocation log entry renders inside the contrast card with `x-edge-region: sin1`.
3. **Assertion 3 — Keyboard Command Palette (`⌘K`) & Nested Escape**:
   Tab from top of document to focus `<a href="#main-content">Skip to content</a>`; press `Cmd/Ctrl+K` to open `<CommandPalette>`, step through items with `ArrowDown`/`ArrowUp`, execute with `Enter`, and confirm pressing `Escape` closes only the topmost overlay (palette or `390×844` mobile nav drawer) and restores focus to the trigger control.
4. **Assertion 4 — Dual Light ↔ Dark Semantic Parity**:
   Switch `document.documentElement.dataset.theme` from `"light"` to `"dark"` and assert `--background` resolves to `#071317`, `--surface` to `#0f2127`, `--foreground` to `#edf7f9`, `--primary` to `#22d3ee`, and `--primary-foreground` to `#071317` with zero hardcoded white cards or unreadable contrast pills remaining.
5. **Assertion 5 — Motion Safety & Zero Stuck Reveals**:
   Scroll from top (`0px`) to document bottom at `1440×900` and `390×844` and assert `0` `.eh-reveal` nodes remain at `opacity: 0`; emulate `prefers-reduced-motion: reduce` and assert animations resolve to `none`; set `data-offscreen="true"` on a container holding `.eh-deploy-sweep` / `.eh-region-dot` and assert computed `animationPlayState === "paused"`.
6. **Assertion 6 — Brand-Safety, CLI Check & Strict Typecheck**:
   Confirm zero matches for banned third-party brand names or placeholder media patterns across the codebase, zero errors from `npx uikits-md check edgehost --dir .`, and exit code `0` from `tsc --noEmit`.

---

## 3. Pass Threshold & Automatic Fail Conditions

- **Minimum Passing Score**: **>= 90 / 100**.
- **Automatic Fail (Zero Tolerance)**: White text on `#22d3ee` or `#14b8a6` fills, hardcoded `#hex` utilities in reusable templates, any stuck `opacity: 0` `.eh-reveal` element, any broken `<img>` (`naturalWidth === 0`), any third-party brand leak, any `tsc` error, or any error from `uikits-md check edgehost`.
