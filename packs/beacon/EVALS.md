# EVALS.md — Beacon Glass Launcher Acceptance Suite (v2.2.0)

Use this 100-point rubric to evaluate any implementation generated or audited against `uikit-beacon` v2.2.0.
**Pass Threshold:** `>= 90 / 100` with **`0` accessibility errors, `0` CLI anti-vibecode errors, and `0` TypeScript errors**.

---

## Scoring Matrix

| Category | Weight | Verification Criteria |
| :--- | :---: | :--- |
| **1. Obsidian & Frosted Glass Fidelity** | `20 pts` | `#07080a` obsidian canvas, `.bc-glass` (`blur(22px) saturate(135%)`), `var(--bc-specular)` top catchlights, `#ff6363` crimson focal beams, `12px`–`14px` radii, zero banned classes (`rounded-3xl`, `bg-slate-900`, purple/indigo gradients). |
| **2. Dual-Mode Semantic Token Parity** | `15 pts` | Zero hardcoded `#hex` literals in component TSX; toggling `[data-theme="light"]`/`.light` and `[data-theme="dark"]`/`.dark` switches cleanly to `#f8f8fa` / `#e11d48` or `#07080a` / `#ff6363` with >= `4.5:1` WCAG AA contrast. |
| **3. Launcher & Extension Interactivity** | `20 pts` | `<GlassLauncher />` filters synchronously, supports `ArrowUp`/`ArrowDown` + nested `Escape`, updates inspector live; `<ExtensionCard />` toggles `Install` ↔ `Installed`; `<ProPricingGlass />` toggles `$8`/`$16`; `<StatusBadge />` reflects live states. |
| **4. Motion, Keyframes & Zero Stuck Reveals** | `15 pts` | `@keyframes` (`bcLauncherPop`, `bcBeamPulse`, `bcKeycapSnap`, `bcSkeletonPulse`) wired cleanly; `<ScrollReveal />` performs immediate mount viewport check + `0` stuck `opacity: 0` elements; ambient beams pause when `[data-offscreen="true"]`; reduced-motion honored. |
| **5. Accessibility & Data-Viz Rigor** | `15 pts` | Universal `<a href="#main-content">` skip link, `role="combobox"`/`listbox`/`dialog` semantics, visible `var(--focus-ring)` outlines, `@media (forced-colors: active)`, `<Sparkline />` `aria-label` + `<table className="sr-only">`. |
| **6. Media, Brand-Safety & Build Hygiene** | `15 pts` | Verified `/media/beacon-crimson-beams.webp` (or generated `/generated/beacon-*.webp`) with `complete && naturalWidth > 0`, `@phosphor-icons/react` icons, zero third-party trademarks, `0px` mobile/desktop overflow, `npx uikits-md check beacon --dir .` + `tsc --noEmit` exit `0`. |

---

## Automated Acceptance Scenarios

1. **Obsidian Beam Landing**: Render hero with `/media/beacon-crimson-beams.webp`, floating `.bc-glass` navbar, `<GlassLauncher />`, `<ProPricingGlass />`, and `<ScrollReveal />` -> confirm `0` stuck elements and `0px` overflow at `390×844` and `1440×900`.
2. **Extension Store & Telemetry**: Filter extensions live, toggle install state, inspect `<TelemetryCard />` + `<Sparkline />`, and verify Loading (`.bc-skeleton`), Empty (`Esc` reset), and Error (`Retry`) states.
3. **Theme Toggle Parity**: Switch `document.documentElement.dataset.theme` from `"dark"` to `"light"` and back; verify computed `--background`, `--card`, `--foreground`, and `--primary` update seamlessly without contrast regressions.
4. **Keyboard-Only Walkthrough**: Tab from skip link through launcher combobox (`ArrowDown`, `ArrowUp`, `Escape`) and verify focus rings and dialog focus restoration.
5. **Static Gates**: Confirm `npx uikits-md check beacon --dir .` and `tsc --noEmit` exit `0`.
