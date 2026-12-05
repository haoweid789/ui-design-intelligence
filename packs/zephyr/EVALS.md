# EVALS.md — Zephyr — Inference Cloud Acceptance Suite (v2.2.0)

Use this deterministic 100-point rubric and 6 automated/visual agent assertions to verify any inference cloud portal, GPU cluster console, or benchmark page built with `uikit-zephyr`.

---

## 1. 100-Point Commercial Scoring Rubric

| Dimension | Weight | Verification Standard |
| :--- | :--- | :--- |
| **1. Blueprint Palette & Razor `2px` Geometry** | `20 pts` | Exact stark dark ground (`#0a0a0c`), stepped surfaces (`#141418` / `#1c1c22`), `#f4f4f6` ink (`18.01:1`), Signal Orange `#f97316` with `#0a0a0c` AAA ink (`7.06:1`), Violet `#a78bfa` secondary (`7.27:1`), `0.125rem` (`2px`) default corners (`maxCornerRadiusRem: 0.25`), and zero banned classes from `lint.json`. |
| **2. Motion, Offscreen Pause & Reduced Motion** | `20 pts` | All 5 motion primitives (`blueprint-scan-in`, `cluster-cell-snap`, `bar-calibrate-ease`, `tab-underline-draw`, `metric-tick-flash`) run compositor-only (`transform`, `opacity`), `<ScrollReveal>` leaves zero elements stranded at `opacity: 0`, `[data-offscreen="true"]` pauses ambient pulses, and `prefers-reduced-motion: reduce` disables motion cleanly. |
| **3. Inference Console Interactive Parity** | `20 pts` | Working `<InferenceCloudShell>`, `<GpuClusterMatrix>` (Arrow navigation, click inspection, drain/resume toggle), `<ThroughputBenchmarkTable>` (search, precision tabs, multi-column sort, copyable slug, filter reset), `<CommandPalette>` (`⌘K`), settings propagation, and full Loading/Empty/Error/Toast states. |
| **4. Dual-Mode & WCAG 2.2 AA/AAA Accessibility** | `20 pts` | 100% semantic CSS variable binding across Dark (`:root`/`[data-theme="dark"]`) and Light Blueprint Sheet (`[data-theme="light"]`), zero hardcoded `#hex` in TSX, skip link (`#main-content`), `aria-current="page"`, `aria-sort`, nested `Escape`, drawer focus trap/restoration, and `@media (forced-colors: active)`. |
| **5. Data-Viz, Iconography & Brand Hygiene** | `10 pts` | Dual-mode `--chart-1..5`, `<Sparkline>` with `role="img"`, `<GpuClusterMatrix>` with `sr-only` table, exclusive `@phosphor-icons/react` exports, zero external stock placeholder URLs, and zero third-party trademarks. |
| **6. Automated CLI & TypeScript Build Gate** | `10 pts` | Zero horizontal overflow at `390×844` and `1440×900`, `npx uikits-md check zephyr --dir .` returns `0` errors, and `tsc --noEmit` exits `0`. |

---

## 2. Six Automated & Visual Agent Assertions

1. **Assertion 1 — Sharp Blueprint Lint & Token Integrity**:
   Run `npx uikits-md check zephyr --dir .` and assert `summary.errors === 0`, confirming zero `rounded-md`/`rounded-lg`/`rounded-xl`/`rounded-2xl`/`rounded-3xl`/`rounded-full`, zero `shadow-xl`/`shadow-2xl`/`blur-3xl`, zero generic indigo/purple/pink gradients, and active `tokens.css` variables (`--zp-orange`, `--zp-violet`, `--background`, `--surface`, `--border`).
2. **Assertion 2 — Dual Dark/Light Polarity & AAA Orange Ink Check**:
   Confirm default `:root` resolves `--background: #0a0a0c`, `--surface: #141418`, `--primary: #f97316`, `--primary-foreground: #0a0a0c` (`7.06:1` AAA); toggle `data-theme="light"` and confirm `--background: #f7f7f9`, `--surface: #ffffff`, `--foreground: #0e0e11`, `--primary: #c2410c`, `--primary-foreground: #ffffff` (`5.18:1` AA) with zero orphaned dark/white cards.
3. **Assertion 3 — GPU Cluster Matrix Inspection & Keyboard Navigation**:
   Focus `<GpuClusterMatrix>`, press `ArrowRight` and `ArrowDown` across node cells, assert `aria-pressed="true"` updates and the right inspector bay snaps via `.zp-cell-snap` with updated VRAM/thermal metrics, click `Drain Node` to confirm state flips to `DRAINING`, and verify the `sr-only` table stays synchronized.
4. **Assertion 4 — API Benchmark Filter, Sort, Copy & Empty Recovery**:
   Click the `FP8` precision tab in `<ThroughputBenchmarkTable>` (verifying `.zp-tab[data-active="true"]` underline draw), click `OUTPUT TOK/S` sort button (`aria-sort` toggles), click `Copy` on a model slug (confirming `"COPIED"` feedback), type a non-matching query to verify the styled Empty State, and click `RESET FILTERS` to restore all rows.
5. **Assertion 5 — Skip Link, Command Palette & Nested Escape**:
   Press `Tab` on fresh load and assert `<a href="#main-content">Skip to content</a>` receives focus; trigger `Cmd/Ctrl+K` to open `<CommandPalette>`, traverse actions with `ArrowDown`/`ArrowUp`, execute with `Enter`, and verify `Escape` dismisses only the topmost overlay while restoring focus when closing the mobile drawer at `390×844`.
6. **Assertion 6 — Motion Visibility, Offscreen Pause & Reduced Motion**:
   Scroll full page at `1440×900` and `390×844` and assert `0` `.zp-reveal` nodes remain at `opacity: 0` and `document.documentElement.scrollWidth <= window.innerWidth`; emulate `prefers-reduced-motion: reduce` and assert `animationName === "none"` and immediate `opacity: 1`; verify `[data-offscreen="true"]` sets `animationPlayState === "paused"` on ambient pulse beacons.

---

## 3. Pass Threshold & Zero-Tolerance Fail Triggers

- **Minimum Passing Score**: **>= 90 / 100**.
- **Automatic Fail (0 tolerance)**: White text over dark `#f97316` orange, any corner radius > `4px`, any hardcoded `#hex` color inside TSX templates, any `.zp-reveal` stranded at `opacity: 0`, any third-party trademark leak, any TypeScript error, or any error from `npx uikits-md check zephyr --dir .`.
