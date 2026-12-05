# EVALS.md — Gitforge Acceptance & Automated Agent Assertions (v2.2.0)

Every application, workspace, or template built with `uikit-gitforge` is evaluated against **6 weighted assertions (100 points total)**. Production approval requires **>= 90 / 100** with **0 accessibility, brand-safety, TypeScript, or CLI check errors**.

---

## 6 Automated & Visual Acceptance Assertions

1. **Graph-Paper Hairline Identity & Dual-Signal Hierarchy (20 pts)**
   - **Assertion**: Light canvas resolves to `#ffffff`, repository chrome to `#f6f8fa`, hairlines to `#d0d7de`, primary ink to `#1f2328`, engineering blue primary CTA to `#0969da` (`#ffffff` ink, `>= 5.1:1 AA`), and merge-ready emerald highlight to `#1a7f37`. `.gf-graph-paper` renders subtle `24px` grid lines behind showcase trays; zero `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, or rainbow gradients appear.
2. **Dark Mode & Pure-Black Showcase Parity (15 pts)**
   - **Assertion**: Toggling `document.documentElement.classList.add('dark')` or `data-theme="dark"` resolves `--background` to `#0d1117`, `--surface` / `--card` to `#161b22`, `--foreground` to `#e6edf3`, `--primary` to `#2f81f7` paired with `#0d1117` (`5.05:1 AA`), and `--gf-void` to `#000000` with **zero** hardcoded light hex literals inside any of the 7 TSX templates.
3. **Interactive Diff Cards, Pipeline Checks & `⌘K` Command Palette (20 pts)**
   - **Assertion**: `<PullRequestDiffCard />` switches live between `Unified` and `Split` modes, collapses files, opens inline line-review composers, and copies paths with `aria-live="polite"` feedback; `<PipelineChecksPanel />` filters jobs, expands step logs, reruns failed checks, and updates merge-button readiness; `<CommandPalette />` navigates via `ArrowUp`/`ArrowDown`/`Enter` and handles nested `Escape` (clears query before closing).
4. **Compositor-Only Motion, Offscreen Pause & No-JS Resilience (15 pts)**
   - **Assertion**: All 5 registered motion profiles (`diff-row-reveal`, `check-badge-pop`, `branch-pill-snap`, `panel-hairline-fade`, `merge-bar-fill`) animate strictly `transform` and `opacity`; `<ScrollReveal />` reveals above-the-fold content immediately (`0` elements stuck at `opacity: 0`), keeps `.gf-reveal` visible without JS (`html.js-ready` + `@media (scripting: none)`), pauses offscreen pulses (`[data-offscreen="true"]`), and honors `prefers-reduced-motion: reduce`.
5. **WCAG 2.2 AA Accessibility & Responsive Layout (15 pts)**
   - **Assertion**: Every page includes a skip link targeting `#main-content`, unbroken `h1 → h2 → h3` headings, `aria-current="page"` on active nav items, `role="dialog"` + `aria-modal="true"` + focus restore on drawers/palettes, `<Sparkline />` `role="img"` + `<title>`, colorblind-safe status icons + labels, and `0px` horizontal overflow at `390×844` and `1440×900`.
6. **CLI Linter, TypeScript Compilation & Brand-Safety Hygiene (15 pts)**
   - **Assertion**: `npx uikits-md check gitforge --dir .` returns `0` errors; `tsc --noEmit` exits `0` in strict mode across all 7 templates; brand-safety scan reports `0` third-party trademarks, `0` external stock placeholder URLs, and `100%` `@phosphor-icons/react` iconography.
