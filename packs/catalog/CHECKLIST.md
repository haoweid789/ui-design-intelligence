# CHECKLIST.md — Catalog Component Workshop Quality Gate (v2.2.0)

Clear every binary check below before declaring any `uikit-catalog` build ready to ship.

---

## 1. Visual Tokens, Dual-Mode Chrome & Typography (`DESIGN.md`)
- [ ] `Space_Grotesk` (`--font-space-grotesk`), `Inter` (`--font-inter`), and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded in `src/app/layout.tsx` and attached onto `<html>`.
- [ ] `tokens.css` (and optional `tokens/tailwind.css`) imported with full `:root` / `[data-theme="dark"]` / `.dark` AND `[data-theme="light"]` / `.light` dual-mode parity.
- [ ] Zero hardcoded `#hex` color literals in reusable component TSX; every surface, text, border, and badge binds to CSS custom properties.
- [ ] Filled primary controls use `var(--primary)` (`#db2777` Dark / `#be185d` Light) with `var(--primary-foreground)` (`#ffffff`) for >= `4.5:1` WCAG AA contrast—never white ink on `#f43f8e`.
- [ ] Radii stay within `4px`–`12px` (`var(--radius)` = `0.5rem`), with `rounded-full` reserved for search pills, badges, and switches (no `rounded-3xl`, no `bg-slate-900`, no generic indigo/purple/pink gradients).
- [ ] All pixel dimensions, prop counts, visual diff deltas, shortcut chords, and telemetry values use `font-mono tabular-nums`.

## 2. Motion Choreography, Offscreen Pause & Zero Stuck Reveals (`MOTION.md`)
- [ ] All five motion profiles (`stage-resize-glide`, `prop-knob-snap`, `story-tree-reveal`, `glow-accent-pulse`, `inspector-tab-shift`) and `.ct-skeleton` bound cleanly via `tokens.css`.
- [ ] Ambient `.ct-glow-pulse` and `.ct-skeleton` layers toggle `[data-offscreen="true"]` via `IntersectionObserver` when scrolled out of view.
- [ ] Below-the-fold sections use `<ScrollReveal delayMs={...}>` with immediate mount viewport check; **zero** elements remain stuck at `opacity: 0` after scrolling top-to-bottom.
- [ ] Horizontal `overflow-x-auto` strips wrap the outer container in `<ScrollReveal>`, never individual cards.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified to keep content visible and motionless when requested.

## 3. Interactive Workshop, Simulator & Async Parity (`APP_PATTERNS.md`)
- [ ] `<WorkshopShell />` collapses sidebar horizontally on desktop, defaults closed on mobile (`role="dialog"`), filters story tree live, and preserves the active story.
- [ ] `<ComponentPropStage />` mutates live preview, logs actions, audits contrast, copies JSX with `"Copied"` feedback, and resets props cleanly.
- [ ] `<ViewportDeviceFrame />` resizes cleanly across `Mobile`, `Tablet`, `Desktop`, and `Fluid`, flips orientation, adjusts zoom, and toggles `.ct-stage-canvas`.
- [ ] `<CommandPalette />` handles `⌘K`, `ArrowUp`/`ArrowDown`/`Enter`, and two-stage nested `Escape` (clears filter before closing).
- [ ] Settings changes persist and visibly update target workshop views.
- [ ] Styled Loading Skeleton (`.ct-skeleton`), Empty State (`Clear Filters (Esc)`), Error Banner (`var(--destructive)` + `Retry`), and Toast stack exist for data views.

## 4. Icons, Media & Responsive Overflow (`ASSETS.md`)
- [ ] All icons imported exclusively from verified `@phosphor-icons/react` exports.
- [ ] Every `<img>` resolves with `complete === true && naturalWidth > 0`, explicit dimensions, and zero external stock placeholder URLs.
- [ ] Verified at `390×844` mobile and `1440×900` desktop with `0px` horizontal overflow (`scrollWidth <= innerWidth`).

## 5. Accessibility & Brand-Safety (`ACCESSIBILITY.md`, `DATA_VIZ.md`, `NOTICE.md`)
- [ ] Every route renders `<a href="#main-content">` skip link as the first focusable element and `<main id="main-content">`.
- [ ] `:focus-visible` shows `2px solid var(--focus-ring)` and `@media (forced-colors: active)` maps semantic tokens to system keywords.
- [ ] `<Sparkline />` exposes `role="img"`, `aria-label`, and `<table className="sr-only">`.
- [ ] Zero third-party trademarks, company names, or borrowed prose anywhere in templates, docs, or tokens.

---

## 6. Automated Playwright Verification Snippet

```python
# Assert 0 broken images, 0 stuck .ct-reveal elements, 0 horizontal overflow, and active Catalog CSS tokens
assert page.evaluate("""() => {
  const brokenImgs = Array.from(document.querySelectorAll('img'))
    .filter(img => !img.complete || img.naturalWidth === 0);
  const stuckReveals = Array.from(document.querySelectorAll('.ct-reveal'))
    .filter(el => parseFloat(getComputedStyle(el).opacity) < 0.99);
  const overflowX = document.documentElement.scrollWidth > window.innerWidth;
  const hasTokens = getComputedStyle(document.documentElement)
    .getPropertyValue('--ct-coral').trim().length > 0;
  return brokenImgs.length === 0 && stuckReveals.length === 0 && !overflowX && hasTokens;
}""")
```

---

## 7. Automated Anti-Vibecode & TypeScript Gate
- [ ] Run `npx uikits-md check catalog --dir .` and confirm `0` errors.
- [ ] Run `tsc --noEmit` and `npm run build` with `0` TypeScript, lint, or console errors.
