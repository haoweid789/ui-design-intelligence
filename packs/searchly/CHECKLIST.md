# CHECKLIST.md — Searchly Pre-Flight Verification Gate (v2.2.0)

Clear every binary gate below before shipping any application built with `uikit-searchly`.

---

## 1. Visual Tokens, Dual-Mode Polarity & Typography (`DESIGN.md`)
- [ ] `Space_Grotesk` (`--font-space-grotesk`), `Inter` (`--font-inter`), and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded in `src/app/layout.tsx` and attached to `<html>`.
- [ ] `tokens.css` (and `tokens/tailwind.css` when using `@theme`) imported directly below the root stylesheet import, activating Dark default (`:root, [data-theme="dark"], .dark`) and Light companion (`[data-theme="light"], .light`).
- [ ] Zero hardcoded `#hex` literals, `bg-black`, `bg-slate-900`, or `bg-zinc-950` in reusable TSX templates—all colors bind to semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--foreground)`, `var(--primary)`, `var(--accent)`, `var(--highlight)`, `var(--border)`).
- [ ] Electric-blue primary CTAs (`#2563eb` dark / `#1d4ed8` light with `#ffffff` ink) appear at most ONCE per band or toolbar, paired with `.sr-btn-outline` or `.sr-btn-contrast`.
- [ ] Buttons and cards adhere to `0.5rem` (`8px`) radii; full-pill geometry (`rounded-full`) is restricted to `.sr-search-pill`, latency bars, range tracks, and status dots (zero `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, or neon purple/pink gradients).
- [ ] All millisecond latencies, relevance scores, QPS counts, facet totals, and prices render in `.sr-mono` (`tabular-nums`).

## 2. Motion Choreography, Offscreen Pause & No-JS Safety (`MOTION.md`)
- [ ] All 5 registered motion profiles (`hit-row-cascade`, `latency-bar-snap`, `facet-chip-pop`, `stage-band-fade`, `score-meter-fill`) plus `.sr-skeleton` load from `tokens.css` using compositor-only `transform` and `opacity`.
- [ ] Repeating indicators (`.sr-skeleton`, `.sr-telemetry-dot`) pause automatically when their enclosing stage carries `[data-offscreen="true"]`.
- [ ] Below-the-fold sections use `<ScrollReveal delayMs={...}>` with immediate mount viewport checking (`getBoundingClientRect().top < window.innerHeight - 24`), `html.js-ready` progressive enhancement, and `@media (scripting: none)` fallback—zero stuck `opacity: 0` elements.
- [ ] Horizontal `overflow-x-auto` rails wrap the outer track in `<ScrollReveal>`, never individual off-screen items.
- [ ] `@media (prefers-reduced-motion: reduce)` and `matchMedia` disable transitions and keyframes cleanly.

## 3. Interactive Workflows & State Completeness (`APP_PATTERNS.md`)
- [ ] `<InstantSearchPlayground />` filters synchronously on keystroke, switches `Hybrid AI` / `Keyword` / `Vector`, toggles removable facet chips, copies formatted JSON, and ships styled Loading, Empty, and Error states.
- [ ] `<RelevanceRankingPanel />` reorders criteria via keyboard buttons, recalculates composite scores live, and deploys formula changes cleanly.
- [ ] `<CommandPalette />` supports `Cmd/Ctrl+K`, `ArrowUp`/`ArrowDown` wrap navigation, `Enter` activation, nested `Escape` (clears query first, closes second), and restores trigger focus on close.
- [ ] Settings controls (Retrieval Mode, Latency SLA Budget, Region, Theme) visibly update their target console screens when saved.

## 4. Accessibility, Media & Responsive Integrity (`ACCESSIBILITY.md`, `ASSETS.md`, `DATA_VIZ.md`)
- [ ] First focusable control on every route is `<a href="#main-content">` skip link targeting `<main id="main-content">`.
- [ ] Both Dark (`#0a1026`) and Light (`#f7f9fc`) themes maintain `>= 4.5:1` WCAG 2.2 AA text contrast and crisp `2px solid var(--focus-ring)` outlines.
- [ ] `@media (forced-colors: active)` preserves structural borders and focus highlights.
- [ ] `<Sparkline />` exposes `role="img"`, descriptive `aria-label`, and `<table className="sr-only">`; `<LatencyGaugeCard />` exposes `role="progressbar"`.
- [ ] Icons come exclusively from `@phosphor-icons/react`; all rendered `<img>` assets pass `complete === true && naturalWidth > 0` with `alt` attributes; zero external stock placeholder URLs or third-party vendor names anywhere.
- [ ] Verified at `390×844` mobile and `1440×900` desktop with `0px` horizontal overflow (`scrollWidth <= innerWidth`) and mobile drawer defaulting closed.

---

## 5. Automated Browser Verification Snippet

```js
// Run in headless browser console or Playwright page.evaluate()
(() => {
  const brokenImgs = Array.from(document.querySelectorAll("img"))
    .filter((img) => !img.complete || img.naturalWidth === 0);
  const stuckReveals = Array.from(document.querySelectorAll(".sr-reveal"))
    .filter((el) => parseFloat(getComputedStyle(el).opacity) < 0.99);
  const overflowX = document.documentElement.scrollWidth > window.innerWidth;
  const hasToken = getComputedStyle(document.documentElement)
    .getPropertyValue("--sr-bg")
    .trim().length > 0;
  return {
    ok: brokenImgs.length === 0 && stuckReveals.length === 0 && !overflowX && hasToken,
    brokenImgs: brokenImgs.length,
    stuckReveals: stuckReveals.length,
    overflowX,
    hasToken,
  };
})();
```

---

## 6. CLI Lint & TypeScript Verification
- [ ] `npx uikits-md check searchly --dir .` exits `0` with `0` errors.
- [ ] `./node_modules/.bin/tsc --noEmit` exits `0` with `0` TypeScript diagnostics.
