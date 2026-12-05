# CHECKLIST.md — Haven Pre-Flight Verification Gate (v2.2.0)

Complete every gate below before shipping any hospitality marketplace, stay detail page, or host console built with `uikit-haven`.

---

## 1. Tokens, Geometry & Typography (`DESIGN.md`)
- [ ] `Plus_Jakarta_Sans` (`--font-plus-jakarta-sans`) and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded via `next/font/google` on `<html>`, with `.hv-root` on `<body>`.
- [ ] `tokens.css` and `tokens/tailwind.css` imported immediately after `@import "tailwindcss";` in `src/app/globals.css`.
- [ ] Every template, card, popover, badge, and chart binds strictly to semantic CSS custom properties (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--primary)`, `var(--highlight)`, `var(--border)`, `var(--chart-1..5)`) with zero hardcoded `#hex` utilities in JSX.
- [ ] Rounded hospitality geometry enforced cleanly: `14px` (`0.875rem`) stay cards and reservation rails, `8px` primary buttons and inputs, `20px` spotlight banners, `9999px` pill search bar and search orb, with zero banned classes (`rounded-3xl`, `shadow-2xl`, `bg-zinc-950`, `bg-neutral-950`, indigo/purple/fuchsia gradients).
- [ ] Star rating icons render in crisp `var(--foreground)` charcoal ink—never yellow stars.
- [ ] Every nightly rate, tax-inclusive total, guest stepper, bed count, and rating renders in `font-mono tabular-nums`.

## 2. Motion, Offscreen Pause & No-JS Safety (`MOTION.md`)
- [ ] All five signature profiles implemented where applicable: `stay-card-lift`, `pill-search-expand`, `wishlist-heart-pop`, `gallery-crossfade`, and `sheet-glide-up`.
- [ ] Below-the-fold stay grids wrap in `<ScrollReveal delayMs={(idx % 4) * 50}>` with `0` nodes stuck at `opacity: 0` after scrolling top-to-bottom.
- [ ] Horizontal `overflow-x-auto` carousels wrap the outer track rather than individual offscreen cards.
- [ ] Ambient `.hv-shimmer-track` skeletons pause cleanly when `[data-offscreen="true"]` is set.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` keep all content immediately visible and calm.

## 3. Interactive Workflow, Dark Mode & Accessibility (`APP_PATTERNS.md`, `ACCESSIBILITY.md`)
- [ ] `<StayMarketplaceShell>`, `<PillSearchBar>`, `<StayListingCard>`, and `<CommandPalette>` connect to real interactive state (`Homes`/`Retreats`/`Local Guides` tabs, category ribbon, destination/nights/guests filter, live `"Display total with taxes"` toggle, gallery dots, heart save pop, clipboard copy).
- [ ] Toggling `[data-theme="dark"]` / `.dark` transitions smoothly to `#0f1115` canvas, `#181b22` cards, `#f5f5f7` ink, and `#ff5470` coral-rose CTAs (`#0f1115` ink, `6.08:1` AA) with zero orphaned light panels.
- [ ] Keyboard map verified: first `Tab` hits `<a href="#main-content">Skip to content</a>`, `Cmd/Ctrl+K` opens `<CommandPalette>`, `↑`/`↓`/`Enter` selects items, nested `Escape` closes only the topmost overlay, and mobile nav restores focus on close.
- [ ] Saved Settings (currency, default total-with-taxes mode, guest count) visibly update stay cards and booking rails.
- [ ] Styled Loading Skeletons, Empty States (`"Reset search filters"`), Error Banners (`"Retry"`), and Toasts (`role="status"`) ship cleanly.
- [ ] Verified `0px` horizontal overflow at `390×844` and `1440×900`, plus `@media (forced-colors: active)` border and focus preservation.

## 4. Media, Icons & Brand Safety (`ASSETS.md`, `NOTICE.md`)
- [ ] All icons import exclusively from `@phosphor-icons/react` (`aria-hidden="true"` on decorative icons).
- [ ] Every photographic slot uses verified local `<img>` files (`complete === true && naturalWidth > 0`) or semantic architectural swatches (`--hv-swatch-1..4`)—zero `placeholder.com`, `picsum.photos`, or `"Image here"` blocks.
- [ ] Zero third-party hospitality, mobility, or tech trademarks appear anywhere in code, fixtures, or documentation.

---

## 5. Automated Runtime & CLI Gates

```python
# Playwright assertion at 1440x900 and 390x844
assert page.evaluate("""() => {
  const broken = Array.from(document.querySelectorAll('img')).filter(
    (img) => !img.complete || img.naturalWidth === 0
  );
  const stuck = Array.from(document.querySelectorAll('.hv-reveal')).filter(
    (el) => parseFloat(getComputedStyle(el).opacity) === 0
  );
  const overflow = document.documentElement.scrollWidth > window.innerWidth;
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--background').trim();
  const primary = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
  const coral = getComputedStyle(document.documentElement).getPropertyValue('--hv-coral').trim();
  return broken.length === 0 && stuck.length === 0 && !overflow && Boolean(bg) && Boolean(primary) && Boolean(coral);
}""")
```

```bash
npx uikits-md check haven --dir .
npx tsc --noEmit
npm run build
```
