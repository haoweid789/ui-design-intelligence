# EVALS.md — Aperture Generative Cinema Acceptance Suite (v2.2.0)

Evaluate any interface built or audited with `uikit-aperture` v2.2.0 against this 100-point commercial rubric.
**Release Gate:** `>= 90 / 100` with **`0` accessibility errors, `0` CLI anti-vibecode errors, `0` brand-safety violations, and `0` TypeScript errors**.

---

## 1. Scoring Matrix

| Category | Weight | Verification Criteria |
| :--- | :---: | :--- |
| **1. Midnight-Indigo Cinema Identity** | `20 pts` | `#0a0c14` screening canvas, `#131726` control decks, `#818cf8` primary (`#0a0c14` ink), `#f472b6` rose highlights, `Space Grotesk` tight display titles, `JetBrains Mono` parameter decks, `.ap-pill` translucent glass capsules, `8px` (`0.5rem`) tile radii. |
| **2. Dual-Mode Semantic Token Parity** | `15 pts` | Zero hardcoded `#hex` colors inside template TSX; toggling `[data-theme="light"]`/`.light` and `[data-theme="dark"]`/`.dark` cleanly switches between `#0a0c14`/`#818cf8` and `#fafafa`/`#4f46e5` while maintaining WCAG 2.2 AA contrast. |
| **3. Interactive Studio & Timeline Craft** | `20 pts` | `<PromptParameterDeck />` updates prompt/aspect/CFG/seed/camera motion live; `<StoryboardTimelineRail />` supports play/pause (`Space`) and clip/frame scrubbing (`ArrowLeft`/`ArrowRight`); `<CommandPalette />` filters synchronously with nested `Escape`. |
| **4. Cinema Motion & Zero Stuck Reveals** | `15 pts` | All 5 motion profiles (`frame-shutter-reveal`, `timeline-scrub-glide`, `glass-pill-glow`, `aspect-tile-lift`, `render-progress-sweep`) implemented via compositor `@keyframes`; ambient sweeps pause on `[data-offscreen="true"]`; `<ScrollReveal />` yields `0` stuck `opacity: 0` blocks; reduced-motion honored. |
| **5. Accessibility & Telemetry Rigor** | `15 pts` | Universal `<a href="#main-content">` skip link, semantic dialog/listbox/slider ARIA roles, `:focus-visible` `var(--focus-ring)`, `@media (forced-colors: active)`, `<Sparkline />` `aria-label` + `<table className="sr-only">`. |
| **6. Media, Brand-Safety & Static Hygiene** | `15 pts` | Verified media (`complete && naturalWidth > 0`) or crisp procedural SVG overlays, exclusive `@phosphor-icons/react` icons, zero third-party trademarks or placeholder URLs, `0px` horizontal overflow, `uikits-md check` + `tsc --noEmit` exit `0`. |

---

## 2. Six Automated & Visual Agent Assertions

1. **Assertion 1 — Dual-Mode Computed Token Check**: Toggle `document.documentElement.dataset.theme` between `"dark"` and `"light"` and assert computed `--background` transitions `#0a0c14` <-> `#fafafa`, `--surface` transitions `#131726` <-> `#ffffff`, and `--primary` transitions `#818cf8` <-> `#4f46e5` with zero unstyled/low-contrast controls.
2. **Assertion 2 — Prompt Deck -> Storyboard Workflow**: Edit prompt copy, switch aspect preset to `21:9`, adjust CFG slider, shuffle or lock seed, and click `Generate Shot` -> assert a new synthesizing clip appears on `<StoryboardTimelineRail />` with `.ap-render-sweep` active and `JetBrains Mono` seed/timecode readouts updated.
3. **Assertion 3 — Keyboard Scrubbing & Nested Escape**: Press `⌘ K` (or click search trigger) to open `<CommandPalette />`, type a filter query, navigate with `ArrowDown`, press `Escape` once to clear query (dialog stays open), press `Escape` again to close dialog and restore focus; focus timeline rail and verify `Space` toggles playback and `ArrowRight` advances active shot.
4. **Assertion 4 — Settings Cross-Screen Persistence**: Change default Aspect Ratio (`21:9` -> `16:9`), FPS (`24` -> `30`), and Theme (`Dark` -> `Light`) in Settings, save preferences, and navigate back to Studio Workspace to verify those exact defaults take effect visually.
5. **Assertion 5 — Zero Stuck Reveals, Offscreen Pause & Zero Overflow**: Scroll full document top-to-bottom at `390×844` and `1440×900`, asserting `0` `.ap-reveal` nodes stuck at `opacity < 0.99`, `0` broken `<img>` tags, `documentElement.scrollWidth <= window.innerWidth`, and `[data-offscreen="true"]` pauses `.ap-render-sweep` / `.ap-pill-glow`.
6. **Assertion 6 — Static Lint, Brand-Safety & Strict TypeScript**: Confirm `runCheck({ kitId: "aperture", ... })` reports `summary.errors === 0`, brand-safety scan reports `0` forbidden brands/placeholders, and `tsc --noEmit` exits `0`.
