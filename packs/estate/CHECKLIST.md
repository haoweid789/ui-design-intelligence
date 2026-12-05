# CHECKLIST.md — Estate Pre-Completion Anti-Vibecode Gate (v2.2.0)

Run every verification gate below before declaring any `uikit-estate` property portal, listing grid, or mortgage tool complete.

---

## 1. Visual Tokens, Dual-Mode Semantic Variables & Geometry (`DESIGN.md`)
- [ ] `Inter` (`--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded via `next/font/google`, attached to `<html>`, with `.es-root` applied on `<body>`.
- [ ] `tokens.css` and `tokens/tailwind.css` imported immediately after `@import "tailwindcss";` in `src/app/globals.css` with zero missing custom properties.
- [ ] Every layout surface, listing card, pill bar, modal, badge, and chart uses semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--primary-foreground)`, `var(--es-navy-hero)`, `var(--es-coral)`, `var(--border)`, `var(--destructive)`, `var(--chart-1)`..`var(--chart-5)`) with zero hardcoded `#hex` utilities inside reusable TSX templates.
- [ ] Toggling `[data-theme="dark"]` / `.dark` switches cleanly to Twilight Dark (`#0f1219` / `#181d29` / `#f8fafc` / `#00deb6`), and `[data-theme="light"]` / `.light` restores crisp Light mode (`#ffffff` / `#f7f7f7` / `#222222` / `#00deb6`).
- [ ] Dark ink (`#1e2340` / `#0f1219`) renders over every `#00deb6` mint CTA button (`>= 10.6:1` AAA)—zero white text over mint.
- [ ] Rounded geometry (`0.75rem` / `12px` cards, `8px` buttons, `20px` hero containers, `9999px` search pills) enforced cleanly with zero banned classes (`rounded-3xl`, `shadow-2xl`, `bg-zinc-950`, indigo/purple/fuchsia gradients).
- [ ] All property prices, monthly leases, sq-ft specs, bed/bath counts, APRs, and mortgage outputs render in `font-mono tabular-nums`.

## 2. Automatic Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] Below-the-fold listing sections and cards wrap in `<ScrollReveal delayMs={...}>` with `50ms`–`65ms` column stagger, immediate mount viewport check, passive scroll fallback, and **zero** elements stuck at `opacity: 0` after scrolling top-to-bottom.
- [ ] Horizontal `overflow-x-auto` neighborhood carousels wrap the outer track in `<ScrollReveal>` (never individual off-screen right cards).
- [ ] Property cards use compositor-only `.es-listing-card` `-2px` hover lift, heart toggles trigger `.es-heart-pop` on save, and mortgage breakdown bars transition smoothly via `.es-bar-settle`.
- [ ] Ambient `.es-shimmer-track` skeletons pause automatically under `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` keep all listings immediately visible and static with zero `filter: blur()` scroll lag.

## 3. Full App UI, Keyboard & Interactive States (`APP_PATTERNS.md`)
- [ ] `<PropertyPortalShell>`, `<PropertyListingFilterGrid>`, `<MortgageCalculatorCard>`, and `<CommandPalette>` implement authentic Estate patterns with observable interactive behavior.
- [ ] Discovery filters work end-to-end: neighborhood search query, `All`/`Buy`/`Rent` mode switcher (`aria-pressed`), `1+`–`4+ Beds` select, coral `#ff385c` heart bookmarking (`aria-pressed`), safe clipboard copy with fallback feedback, and empty-state `"Clear Search Filters"`.
- [ ] Mortgage estimator recalculates live P&I + Tax+HOA totals and stacked breakdown shares across Home Price slider, `10%`/`20%`/`25%` down-payment presets, `15 yr`/`30 yr` terms, and APR buttons.
- [ ] Keyboard contract verified: `Cmd/Ctrl+K` opens `<CommandPalette>`, `↑`/`↓`/`Enter` navigates items, nested `Escape` closes only the topmost overlay, and mobile drawer (`role="dialog" aria-modal="true"`) restores focus to the menu button on close.
- [ ] Styled **Loading Skeleton** (`.es-shimmer-track`), **Empty State** (clear CTA), **Error Banner** (`var(--destructive)` + `Retry`), and **Toast** (`role="status"`) ship for async/data views; saved settings propagate to target views.

## 4. Mandatory Media, Icons, Responsiveness & Core Web Vitals (`ASSETS.md`)
- [ ] Every photographic or illustrated slot renders a verified local `<img>` (`/media/estate-*.webp` or `/generated/estate-*.webp`) with `complete === true && naturalWidth > 0`, explicit width/height, `fetchPriority="high"` on hero LCP media, and `loading="lazy" decoding="async"` below the fold.
- [ ] All UI icons import exclusively from `@phosphor-icons/react` (`aria-hidden="true"` on decorative icons); zero third-party stock placeholder URLs or HTTP 404 requests.
- [ ] Tested on desktop (`1440×900`) and mobile (`390×844`) with zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).

## 5. Brand-Safety, Data-Viz & Accessibility Gate (`ACCESSIBILITY.md`, `DATA_VIZ.md`, `NOTICE.md`)
- [ ] Every page renders a keyboard-first `<a href="#main-content">Skip to content</a>` link paired with `<main id="main-content">`, and active nav items set `aria-current="page"`.
- [ ] Zero third-party real-estate, hospitality, or SaaS trademarks exist in shipped UI, fixtures, or docs (`NOTICE.md`); sample entities use `Estate`, `Northstar Homes`, `North Hill District`, `Harbor Quays`, `Meadowbrook Lane`, and `example.com`.
- [ ] `<Sparkline>` exposes `role="img"` + descriptive `aria-label`, and complex valuation charts include a visually hidden `<table className="sr-only">` summary.
- [ ] `:focus-visible` (`2px solid var(--focus-ring)`) and `@media (forced-colors: active)` verified cleanly.

---

## 6. Automated Playwright Verification Snippet

Run this verification assertion against your running build at both `1440×900` and `390×844`:

```python
# Assert 0 broken images, 0 stuck .es-reveal elements, 0 horizontal overflow, and valid Estate tokens
assert page.evaluate("""() => {
  const broken = Array.from(document.querySelectorAll('img')).filter(
    (img) => !img.complete || img.naturalWidth === 0
  );
  const stuck = Array.from(document.querySelectorAll('.es-reveal')).filter(
    (el) => parseFloat(getComputedStyle(el).opacity) === 0
  );
  const overflow = document.documentElement.scrollWidth > window.innerWidth;
  const rootBg = getComputedStyle(document.documentElement).getPropertyValue('--background').trim();
  const rootPrimary = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
  const rootNavy = getComputedStyle(document.documentElement).getPropertyValue('--es-navy-hero').trim();
  return broken.length === 0 && stuck.length === 0 && !overflow && Boolean(rootBg) && Boolean(rootPrimary) && Boolean(rootNavy);
}""")
```

---

## 7. Automated Anti-Vibecode CLI & Build Gate

Run all three verification commands and resolve every error before handoff:

```bash
npx uikits-md check estate --dir .
npx tsc --noEmit
npm run build
```
