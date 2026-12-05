# EVALS.md — Catalog Component Workshop Acceptance Suite (v2.2.0)

Evaluate every application or preview built with `uikit-catalog` v2.2.0 against this 100-point rubric and 6 automated & visual agent assertions.
**Pass Threshold:** `>= 90 / 100` with **`0` accessibility errors, `0` anti-vibecode lint errors, and `0` TypeScript errors**.

---

## 1. Scoring Matrix (100 Points)

| Category | Weight | Verification Criteria |
| :--- | :---: | :--- |
| **1. Midnight Chrome & Dual-Mode Fidelity** | `20 pts` | `#0f1422` navy canvas, `#171e30` toolbars, `#db2777` AA primary fills (`#ffffff` ink `4.60:1`), `#f43f8e` pins, `#38bdf8` active story cyan; Light mode switches cleanly to `#ffffff` stage / `#f5f7fb` sidebar / `#111827` ink / `#be185d` accent with zero hardcoded `#hex` in TSX. |
| **2. Live Prop Controls & Device Simulator** | `20 pts` | `<ComponentPropStage />` mutates preview component, action log, and live JSX snippet synchronously; `<ViewportDeviceFrame />` resizes cleanly across `Mobile`/`Tablet`/`Desktop`/`Fluid`, flips orientation, zooms, and toggles grid. |
| **3. Explorer Navigation & `⌘K` Ergonomics** | `15 pts` | `<WorkshopShell />` collapses sidebar horizontally on desktop, defaults closed on mobile (`role="dialog"`), filters story tree live; `<CommandPalette />` opens on `⌘K`, supports `ArrowUp`/`ArrowDown`/`Enter` and two-stage nested `Escape`. |
| **4. Five Motion Profiles & Zero Stuck Reveals** | `15 pts` | `ctStageResizeGlide`, `ctPropKnobSnap`, `ctStoryTreeReveal`, `ctGlowAccentPulse`, `ctInspectorTabShift`, and `ctSkeletonPulse` bound cleanly; ambient pulses pause when `[data-offscreen="true"]`; `<ScrollReveal />` leaves `0` stuck `opacity: 0` nodes; reduced-motion honored. |
| **5. Accessibility & Telemetry Rigor** | `15 pts` | Universal `<a href="#main-content">` skip link, >= `4.5:1` AA contrast in both themes, `:focus-visible` cyan ring, `@media (forced-colors: active)`, `<Sparkline />` `aria-label` + `<table className="sr-only">`, and persisted settings affecting target views. |
| **6. Brand-Safety, Media & Static Hygiene** | `15 pts` | Zero third-party trademarks or external stock placeholder URLs, verified `@phosphor-icons/react` exports, `0px` overflow at `390×844` and `1440×900`, `npx uikits-md check catalog --dir .` returns `0` errors, `tsc --noEmit` exits `0`. |

---

## 2. Six Automated & Visual Agent Assertions

1. **Dual-Mode Token & Contrast Assertion**: Toggle `document.documentElement.dataset.theme` between `"dark"` and `"light"`; assert `--background` transitions `#0f1422` <-> `#ffffff`, `--primary` transitions `#db2777` <-> `#be185d`, and primary button contrast remains >= `4.5:1` in both modes.
2. **Live Prop Mutation Assertion**: Inside `<ComponentPropStage />`, edit the `label` text input, switch `variant` to `cyan`, flip `disabled` switch, and switch to the `Code` tab; assert the preview button DOM updates immediately and the live JSX code reflects all three mutated prop values.
3. **Viewport Device Simulator Assertion**: Inside `<ViewportDeviceFrame />`, click `Mobile`, then `Landscape`, then `Tablet`, then `Fluid`; assert the dimension badge updates (`390 × 540px` -> landscape dimensions -> `768 × 520px` -> `100% Fluid`) with zero horizontal page overflow at `390×844` and `1440×900`.
4. **Command Palette & Nested Escape Assertion**: Press `⌘K` (or `Ctrl+K`), type `"mobile"`, press `Escape` once and assert the query clears while the dialog stays open; press `Escape` a second time and assert the dialog closes and restores focus to the triggering button.
5. **Motion, Reduced-Motion & Zero-Stuck-Reveal Assertion**: Scroll top-to-bottom across landing and workspace views and assert `0` `.ct-reveal` elements remain below `opacity: 0.99`; toggle `prefers-reduced-motion: reduce` and assert `.ct-glow-pulse` resolves to `animation-name: none`; verify `[data-offscreen="true"]` pauses ambient animations.
6. **Brand-Safety, CLI & TypeScript Gate Assertion**: Run brand-safety scan (`0` hits), `npx uikits-md check catalog --dir .` (`0` errors), and `tsc --noEmit` (`0` errors) with `0` broken images (`complete && naturalWidth > 0`).
