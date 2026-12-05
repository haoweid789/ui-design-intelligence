# EVALS.md — Aether Weightless Frontier Acceptance Suite (v2.2.0)

Use this deterministic acceptance rubric to grade any generated page, preview, or full-stack application built with `uikit-aether`.

---

## 1. 100-Point Commercial Scoring Rubric

| Dimension | Weight | Grading Criteria |
| :--- | :--- | :--- |
| **1. Tokens, Palette & Pill-and-24 Geometry** | `20 pts` | Exact Light (`#ffffff`/`#f8f9fc`/`#eff2f7`/`#121317`/`#3279f9`/`#0ebc5f`) and Dark (`#121317`/`#0e0f12`/`#18191d`/`#212226`/`#f8f9fc`/`#8ab4f8`) tokens via semantic CSS variables; `rounded-full` pills + `rounded-[24px]` bento cards + `rounded-[16px]` panes; calm `400–500` `Plus Jakarta Sans` headings + `JetBrains Mono` `tabular-nums`; zero banned classes from `lint.json`. |
| **2. Orbital Canvas, Motion & Reduced Motion** | `20 pts` | Procedural `<OrbitalParticleCanvas />` with `IntersectionObserver` + `visibilitychange` pause; `<ScrollReveal>` with mount viewport check, horizontal-track outer-wrapper rule, and `0` stuck `opacity: 0` elements; `aeChipIn`, `aeSurfaceGlide`, and `aeOrbitalPulse` animations with `[data-offscreen="true"]` pause and full `prefers-reduced-motion: reduce` support. |
| **3. Multi-Surface & Full-Stack App Parity** | `20 pts` | Keyboard-accessible `<AgentSurfaceSwitcher />` (`App`, `CLI`, `IDEs`, `SDK`), live-filtering `<UseCaseFilterGrid />`, 4-tier `<PlanTierGrid />` with Monthly/Annual toggle, AppShell + `⌘K` palette + forms + modals/drawers with nested `Esc`, Settings propagation, and Loading/Empty/Error/Toast states. |
| **4. Dual-Mode & WCAG 2.2 AA Accessibility** | `20 pts` | 100% semantic CSS variable parity across Light (`[data-theme="light"]`) & Dark (`[data-theme="dark"]`) with zero hardcoded `#hex` UI regressions; universal `#main-content` skip link; WAI-ARIA tablist + dialog focus traps; `@media (forced-colors: active)`; verified `>= 4.5:1` body contrast. |
| **5. Data-Viz, Real Media & Brand Safety** | `10 pts` | Colorblind-safe `--chart-1..5` + `<Sparkline />` with `role="img"` and `<table className="sr-only">`; `@phosphor-icons/react` exclusively; verified local `/media/aether-*.webp` or `/generated/aether-*.webp` assets (`naturalWidth > 0`); zero third-party trademarks. |
| **6. Automated Build & CLI Gates** | `10 pts` | Zero horizontal overflow at `390×844` and `1440×900`, `npx uikits-md check aether --dir .` exits `0`, `tsc --noEmit` exits `0`, and `npm run build` succeeds cleanly. |

---

## 2. End-to-End Acceptance Scenarios

1. **Scenario A — Orbital Frontier Landing Flow**: Load the hero backed by `<OrbitalParticleCanvas />` with `font-medium` negative-tracked H1 and `9999px` pill CTAs. Scroll top-to-bottom across `<AgentSurfaceSwitcher />`, `<EditorialBentoCard />`, `<UseCaseFilterGrid />`, `<PlanTierGrid />`, and footer; assert `0` stuck `.ae-reveal` nodes, `0` broken images, and `0px` horizontal overflow.
2. **Scenario B — 4-Surface Switcher Keyboard & Copy Flow**: Focus the `Aether App` tab, press `ArrowRight` three times to cycle through `Aether CLI`, `For IDEs`, and `Aether SDK`, verify `.ae-surface-bar` and `.ae-chip-in` animate cleanly, and click `Copy snippet` to confirm `aria-live` state feedback.
3. **Scenario C — Directory Filtering & Pricing Toggle**: Filter `<UseCaseFilterGrid />` by topic checkbox and search text, verify live `Showing X of Y workflows` count, trigger empty state with a non-matching query, click `Reset all filters`, and toggle Monthly ↔ Annual inside `<PlanTierGrid />` confirming `aria-pressed` updates and `onSelectPlan` fires.
4. **Scenario D — Dual-Mode Light ↔ Dark Parity**: Toggle `data-theme="dark"` (or `.dark`) and confirm `#121317` canvas, `#18191d` cards, `#f8f9fc` ink, `#8ab4f8` focus rings, `#0e0f12` terminal panes, and `.ae-badge-bg` / `.ae-badge-fg` pills all switch seamlessly with zero leftover light boxes.
5. **Scenario E — Reduced Motion & Mobile Drawer Audit**: Emulate `prefers-reduced-motion: reduce` and verify `<OrbitalParticleCanvas />` renders a static orbital frame and all `.ae-reveal` nodes appear immediately at `opacity: 1`. At `390×844`, verify skip link focus, drawer `Escape` dismissal, and `0px` horizontal scroll.

---

## 3. Pass Threshold & Hard Fail Conditions

- **Minimum Passing Score**: **>= 90 / 100**.
- **Automatic Fail (0 tolerance)**: Any accessibility violation on contrast, landmarks, or keyboard traps; any broken `<img>` (`naturalWidth === 0`); any stuck `opacity: 0` scroll reveal; any third-party trademark leak; any TypeScript error; or any error from `npx uikits-md check aether --dir .`.
