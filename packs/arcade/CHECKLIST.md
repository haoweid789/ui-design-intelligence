# CHECKLIST.md — Arcade Pre-Completion Anti-Vibecode Gate (v2.2.0)

Run every verification gate below before declaring any `uikit-arcade` storefront, payout console, or landing page complete.

---

## 1. Visual Tokens, Dual-Mode Semantic Variables & Neo-Brutalist Grammar (`DESIGN.md`)
- [ ] `Inter` (`--font-inter`) and `Space_Mono` (`--font-space-mono`) loaded via `next/font/google`, attached to `<html>`, and `.ar-root` (`"ss04" 1, "ss11" 1`) applied to `<body>`.
- [ ] `tokens.css` (and `tokens/tailwind.css` where used) imported immediately after `@import "tailwindcss";` with zero missing custom properties.
- [ ] Every non-canvas surface, card, text color, border, badge, and chart binds strictly to semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--highlight)`, `var(--success)`, `var(--destructive)`, `var(--border)`, `var(--ar-shadow-card)`, `var(--chart-1)`..`var(--chart-5)`) with zero hardcoded `#hex` utilities or redundant `#hex` fallbacks inside `var(...)`.
- [ ] Toggling `[data-theme="dark"]` / `.dark` switches cleanly to dark charcoal (`#141413` / `#1f1f1d` / `#f4f4f0` borders + `#ff90e8` offset shadows) and toggling `[data-theme="light"]` / `.light` restores warm paper (`#ffffff` / `#f4f4f0` / `#000000` borders + `#000000` offset shadows).
- [ ] Crisp `2px solid var(--border)` outlines and solid zero-blur offset shadows (`--ar-shadow-card` / `--ar-shadow-pill`) applied everywhere—zero blurred `shadow-lg` / `shadow-xl` / `shadow-2xl` or `backdrop-blur-xl`.
- [ ] Sharp `--radius: 0.25rem` (`4px` buttons/inputs/badges) and `--radius-card: 0.375rem` (`6px` cards/ledgers/modals) enforced—zero `rounded-xl` / `rounded-2xl` / `rounded-3xl`.
- [ ] Black `#000000` ink (`var(--primary-foreground)` / `var(--highlight-foreground)` / `var(--success-foreground)`) paired over every pink, yellow, acid, and mint fill—never white text over bright pop fills.
- [ ] Every price (`$29`), rating (`4.9`), sales count (`1,420`), fee deduction (`-$763`), and payout balance (`$6,863.00`) uses `font-mono tabular-nums`.

## 2. Automatic Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] Primary CTAs use `.ar-btn-primary` tactile hover lift (`-1px,-1px`) and active press stamp (`+1px,+1px`), and interactive catalog cards use `.ar-card-interactive`.
- [ ] Every below-the-fold heading, product grid, and ledger panel wraps in `<ScrollReveal delayMs={...}>` (`.ar-reveal`, zero `blur()`), and **zero** elements remain stuck at `opacity: 0` after scrolling top-to-bottom.
- [ ] Horizontal `overflow-x-auto` product rails wrap the **outer rail** in `<ScrollReveal>` (never individual off-screen right cards).
- [ ] Ambient `.ar-marquee-track`, `.ar-coin-float`, and `.ar-skeleton` animations pause automatically when marked `[data-offscreen="true"]`, and `.ar-marquee-track` pauses on hover and focus-within.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` keep all content immediately visible and static while preserving crisp focus rings and hover contrast inversion.

## 3. Full App UI, Storefront Interactivity & Keyboard Contract (`APP_PATTERNS.md`)
- [ ] `<BrutalistProductCard />` filters across `All`/`Icons`/`Templates`/`Audio`, shows a dashed empty state with working `"Reset Filters"`, and syncs `Buy Now` → `In Bag` with the yellow bag counter.
- [ ] `<CreatorPayoutLedger />` switches `7d`/`30d`/`All` ranges, dynamically updates gross/10% platform fee/90% net math, and confirms `Request Payout`.
- [ ] `<CommandPalette />` binds `⌘K` / `Ctrl+K`, navigates options with `ArrowUp`/`ArrowDown`/`Enter`, and closes topmost layer cleanly on `Escape`.
- [ ] `<CreatorStoreShell />` exposes `aria-current="page"`, mobile drawer `role="dialog"` + `aria-modal="true"` + `Escape` close + focus restoration, and saved Settings propagate live to target views.
- [ ] Styled **Loading Skeleton** (`.ar-skeleton`), **Empty State** (dashed border + primary CTA), **Error Banner** (`var(--destructive)` + `Retry`), and **Toast** (`role="status"`) exist for async views.

## 4. Mandatory Media, SVG Marks, Responsiveness & Core Web Vitals (`ASSETS.md`)
- [ ] Every product cover, mascot, or editorial figure renders a verified local `<img>` (`/media/arcade-*.webp` or `/generated/arcade-*.webp`) with `complete === true && naturalWidth > 0`, explicit dimensions, `fetchPriority="high"` for LCP hero art, and `loading="lazy" decoding="async"` below the fold.
- [ ] Zero OAuth/payment buttons fall back to single text letters or raw emojis; all UI icons import exclusively from `@phosphor-icons/react`.
- [ ] Tested on desktop (`1440×900`) and mobile (`390×844`) with zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).

## 5. Brand-Safety, License, Data-Viz & Accessibility Gate (`ACCESSIBILITY.md`, `DATA_VIZ.md`, `NOTICE.md`)
- [ ] Every page renders a keyboard-first `<a href="#main-content">` skip link and `<main id="main-content">`.
- [ ] Zero third-party trademarks, company names, or borrowed product copy exist in shipped UI, fixtures, or docs (`NOTICE.md`).
- [ ] `<Sparkline />` sets `role="img"` + descriptive `aria-label`; payout tables set `scope="col"` on `<th>` headers.
- [ ] `:focus-visible` outlines (`2px solid var(--focus-ring)`) and `@media (forced-colors: active)` verified.

---

## 6. Automated Playwright Verification Snippet

Run this verification assertion against your running build at both `1440×900` and `390×844`:

```python
# Assert 0 broken images, 0 stuck .ar-reveal elements, 0 horizontal overflow, and valid semantic tokens
assert page.evaluate("""() => {
  const broken = Array.from(document.querySelectorAll('img')).filter(
    (img) => !img.complete || img.naturalWidth === 0
  );
  const stuck = Array.from(document.querySelectorAll('.ar-reveal')).filter(
    (el) => parseFloat(getComputedStyle(el).opacity) === 0
  );
  const overflow = document.documentElement.scrollWidth > window.innerWidth;
  const style = getComputedStyle(document.documentElement);
  const bg = style.getPropertyValue('--background').trim();
  const accent = style.getPropertyValue('--accent').trim();
  const shadow = style.getPropertyValue('--ar-shadow-card').trim();
  return broken.length === 0 && stuck.length === 0 && !overflow && Boolean(bg) && Boolean(accent) && Boolean(shadow);
}""")
```

---

## 7. Automated Anti-Vibecode CLI & Build Gate

Run all three verification commands and resolve every error before handoff:

```bash
npx uikits-md check arcade --dir .
npx tsc --noEmit
npm run build
```
