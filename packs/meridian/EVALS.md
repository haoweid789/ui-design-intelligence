# EVALS.md — Meridian — Enterprise Ops Acceptance Suite (v2.2.0)

Use this deterministic 100-point rubric and 6 automated/visual assertions to verify any operations console, ontology explorer, OLAP dashboard, or landing page authored with `uikit-meridian`.

---

## 1. 100-Point Commercial Scoring Rubric

| Dimension | Weight | Verification Standard |
| :--- | :--- | :--- |
| **1. Carbon Palette & `2px` Sharp Geometry** | `20 pts` | Exact dark-first carbon tokens (`#0b0d10` / `#13171d` / `#1a2029` / `#eef2f6` / `#f5b700` / `#4da6ff` / `#ef4444`), `0.125rem` (`2px`) default corners (`maxCornerRadiusRem: 0.25`), `IBM Plex Mono` decimal eyebrows + `tabular-nums`, `#0b0d10` ink over `#f5b700` amber (`10.80:1` AAA), and zero banned classes from `lint.json`. |
| **2. Motion & Offscreen Discipline** | `20 pts` | Compositor-only `.mr-scan-stage`, `.mr-node-pulse`, `.mr-panel-snap`, `.mr-beacon-blink`, `.mr-drawer-slide`, and `<ScrollReveal>` (mount viewport check + passive fallback + horizontal-track outer wrapper with `0` stuck `opacity: 0` elements), `[data-offscreen="true"]` ambient pause, and complete `prefers-reduced-motion: reduce` support. |
| **3. Operations Console Interactive Parity** | `20 pts` | Working `<OperationsShell>`, `<OntologyGraphPanel>` (node selection, zoom/reset, Arrow keys), `<TelemetryIncidentTable>` (search, severity filter pills, sort, expandable trace row, acknowledge/resolve, filter reset), `<CommandPalette>` (`⌘K`), settings propagation, and 4-state views (Loading/Empty/Error/Toast). |
| **4. Dual-Mode & WCAG 2.2 AA Accessibility** | `20 pts` | 100% semantic CSS variable binding across Dark (`[data-theme="dark"]`) and Light (`[data-theme="light"]`) with zero hardcoded `#hex` colors in TSX templates, skip link (`#main-content`), `aria-current="page"`, nested `Escape` handling, focus trap/restoration, `@media (forced-colors: active)`, and verified AA/AAA contrast. |
| **5. Data-Viz, Media & Brand Hygiene** | `10 pts` | Dual-mode `--chart-1..5`, `<Sparkline>` with `role="img"`, `<OntologyGraphPanel>` with `sr-only` table, `@phosphor-icons/react` exclusively, zero placeholder URLs, and zero third-party trademarks. |
| **6. Automated CLI & Build Verification** | `10 pts` | Zero horizontal overflow at `390×844` and `1440×900`, `npx uikits-md check meridian --dir .` returns `0` errors, `tsc --noEmit` exits `0`, and production build succeeds cleanly. |

---

## 2. Six Automated & Visual Evaluation Assertions

1. **Assertion 1 — Sharp Geometry & Anti-Vibecode Lint**:
   Run `npx uikits-md check meridian --dir .` and assert `summary.errors === 0`, confirming zero `rounded-lg`/`rounded-xl`/`rounded-2xl`/`rounded-3xl`, zero `shadow-xl`/`shadow-2xl`, zero `bg-slate-900`/`bg-zinc-950`, zero indigo/purple/pink gradients, and active `tokens.css` variables.
2. **Assertion 2 — Dual Dark/Light Polarity & Signal Amber Contrast**:
   Verify default `:root` computes `--background: #0b0d10`, `--surface: #13171d`, `--primary: #f5b700`, `--primary-foreground: #0b0d10` (`10.80:1` AAA); switch root to `data-theme="light"` and assert `--background: #f4f6f8`, `--surface: #ffffff`, `--foreground: #0f1419`, `--primary: #b45309`, `--primary-foreground: #ffffff` (`5.02:1` AA) with zero orphaned dark or white boxes.
3. **Assertion 3 — Ontology Topology & Keyboard Traversal**:
   Focus `<OntologyGraphPanel>`, press `ArrowRight` / `ArrowLeft` to move across supply-chain/service nodes, verify `aria-pressed="true"` shifts and connected edges highlight in `var(--highlight)`, test zoom in/out/reset buttons, and confirm the `sr-only` table reflects every node.
4. **Assertion 4 — Incident Queue Filtering, Trace Expansion & Reset**:
   Type `"kestrel"` in `<TelemetryIncidentTable>`, toggle `SEV-1` filter (`aria-pressed`), expand an incident row to inspect the OLAP trace and copy its ID (`"Copied"` feedback), toggle `Acknowledge`, enter a non-matching query, and click `"Reset Incident Filters"` to restore the full queue.
5. **Assertion 5 — Nested Escape & Command Palette Control**:
   Press `Tab` on fresh load to verify `<a href="#main-content">Skip to content</a>`; press `Cmd/Ctrl+K` to open `<CommandPalette>`, traverse commands with `ArrowDown`/`ArrowUp`, execute with `Enter`, and confirm `Escape` closes only the topmost overlay while restoring focus on mobile drawer dismissal at `390×844`.
6. **Assertion 6 — Motion, Offscreen Pause & Reduced-Motion Integrity**:
   Scroll top-to-bottom at `1440×900` and `390×844` and assert `0` `.mr-reveal` elements remain at `opacity: 0` and `scrollWidth <= innerWidth`; emulate `prefers-reduced-motion: reduce` and assert immediate opacity `1` with `animationName === "none"` on ambient beacons and scan lines; verify `[data-offscreen="true"]` pauses ambient animations.

---

## 3. Pass Threshold & Automatic Fail Triggers

- **Minimum Passing Score**: **>= 90 / 100**.
- **Automatic Fail (0 tolerance)**: White text over `#f5b700` amber, any corner radius > `4px` on panels/buttons/inputs, any broken `<img>` (`naturalWidth === 0`), any `.mr-reveal` stranded at `opacity: 0`, any third-party brand leak, any TypeScript error, or any error from `npx uikits-md check meridian --dir .`.
