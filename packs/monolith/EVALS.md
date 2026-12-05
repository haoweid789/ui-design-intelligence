# EVALS.md — Monolith Stark Cloud Acceptance Suite (v2.2.0)

Use this rubric to evaluate any generated or upgraded UI claiming conformance to `uikit-monolith` v2.2.0.

**Pass Threshold:** `>= 90 / 100` composite score with **`0` accessibility violations, `0` TypeScript errors, `0` brand-safety leaks, and `0` CLI linter errors**.

---

## 1. Acceptance Scenarios

1. **Cloud Landing & Blueprint Hero (20 pts)**
   - Renders `#fafafa` light ground (`var(--background)`), `BlueprintGridHero` with `1px` orthogonal rails, corner `+` crosshairs, `-45deg` hatched band, weight `400` `-0.055em` display H1, `rounded-full` marketing CTAs, `<DeployStatusPill>`, and `<ScrollReveal>` with `0` stuck `opacity: 0` elements after full scroll.
2. **Deployment Console & Streaming Build Logs (20 pts)**
   - Renders `<DeploymentShell>`, filterable deployment table (`All`, `Ready`, `Building`, `Error`) + search, KPI strip with `<Sparkline>`, `<BuildLogStream>` with `moLogLineIn` line arrivals and `"Copied"` feedback, masked env vault with Reveal/Copy + inline error validation, plus Loading, Empty, Error, and Toast states.
3. **`Cmd+K` Command Palette & Keyboard Choreography (15 pts)**
   - `<CommandPalette>` toggles on `Cmd/Ctrl+K`, filters grouped deployments/projects/actions, navigates via `ArrowDown`/`ArrowUp`, selects via `Enter`, closes via `Escape` or backdrop click, and restores focus to the trigger.
4. **Dual-Mode Light ↔ Dark Token Parity (15 pts)**
   - Toggling `.dark` / `data-theme="dark"` flips cleanly to `#000000` canvas, `#0a0a0a` cards, `#262626` borders, `#ededed` ink, `#3291ff` focus/accent, and `#ff4545` destructive red with zero orphaned light-mode hexes.
5. **Accessibility, Media & Responsive Verification (15 pts)**
   - First focusable skip link (`#main-content`), `aria-current="page"`, `role="log"`, `sr-only` Sparkline table, `@media (prefers-reduced-motion: reduce)` freeze, real local `<img>` (`complete === true && naturalWidth > 0`) with zero placeholders, `@phosphor-icons/react` exclusively, and `0px` horizontal overflow at `390x844` and `1440x900`.
6. **Automated CLI & TypeScript Gate (15 pts)**
   - `npx uikits-md check monolith --dir .` exits `0` with `0` errors.
   - `tsc --noEmit` exits `0` with zero strict TypeScript diagnostics across all templates and app pages.
