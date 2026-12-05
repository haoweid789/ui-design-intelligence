# CHECKLIST.md — Kiosk Pre-Completion Anti-Vibecode Gate (v2.2.0)

Run every verification gate below before declaring any `uikit-kiosk` storefront, express checkout, or merchant console implementation complete.

---

## 1. Visual Tokens, Dual-Mode Polarity & Geometry (`DESIGN.md`)
- [ ] `Inter` (`weight: ["300", "400", "500", "600"]`, `--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded via `next/font/google` with `.kk-root` attached to `<body>`.
- [ ] `tokens.css` and `tokens/tailwind.css` imported cleanly after `@import "tailwindcss";` with zero undefined custom properties.
- [ ] Every layout surface, card, input, button, badge, border, and sparkline binds strictly to semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--primary-foreground)`, `var(--accent)`, `var(--border)`, `var(--destructive)`, `var(--chart-1)`..`var(--chart-5)`) with zero hardcoded `#hex` colors or redundant fallbacks in React JSX.
- [ ] Toggling `[data-theme="dark"]` / `.dark` renders Obsidian-Teal Editorial (`#02090a` / `#061a1c` / `#ffffff` / `#5fd5b6` / `#95bf47`) and toggling `[data-theme="light"]` / `.light` switches cleanly to Light Express Checkout (`#ffffff` / `#f4f4f5` / `#02090a` / `#008060`).
- [ ] Mint & emerald CTA contrast verified: `#02090a` ink on `#5fd5b6` buttons (`11.2:1` AAA) in dark surfaces, `#ffffff` ink on `#008060` buttons (`4.9:1` AA) in light surfaces—never white text over mint.
- [ ] Rounded precision hierarchy (`--radius: 0.5rem`, `12px` cards, `9999px` pill CTAs) enforced with zero `rounded-2xl` / `rounded-3xl` or banned gradient classes from `lint.json`.
- [ ] Hero H1 renders in `300`-weight tight-tracked display (`-1.92px` / `-0.02em`), and all currency totals, order IDs (`#KSK-4092`), SKUs, and latencies use `font-mono tabular-nums`.

## 2. Motion, Offscreen Pause & Reduced-Motion Safety (`MOTION.md`)
- [ ] Hero entry uses `.kk-fade-rise`, primary pills use `.kk-btn-primary` (`--ease-spring`), and arrow links use `.kk-arrow-cta` (`--ease-slide`).
- [ ] Below-the-fold sections and bento cards wrap in `<ScrollReveal delayMs={...}>` using `.kk-reveal` (zero `filter: blur()`) and **zero** elements remain stuck at `opacity: 0` after scrolling top-to-bottom.
- [ ] Horizontal `overflow-x-auto` product or capability tracks wrap the **outer track** in `<ScrollReveal>` (never individual off-screen right cards).
- [ ] Ambient `.kk-marquee`, `.kk-sweep`, and `.kk-skeleton` animations pause automatically inside `[data-offscreen="true"]` containers.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` keep all content immediately visible and static.

## 3. Interactive Commerce Workflows & Keyboard Discipline (`APP_PATTERNS.md`)
- [ ] Express Checkout (`<StorefrontConversionCard />`) wires working `-`/`+` quantity steppers, `KIOSK20` (`-20%`) promo discount math, instant total updates, and `aria-live="polite"` order confirmation (`Order #KSK-4092 Confirmed`).
- [ ] Merchant Fulfillment Queue (`<MerchantOrderFulfillment />`) wires `aria-pressed` status filters (`All`, `Unfulfilled`, `Ready`, `Shipped`), labeled per-row checkboxes, and working batch `Dispatch Labels` state transition.
- [ ] `Cmd+K` / `Ctrl+K` opens `<CommandPalette />`; nested `Escape` closes inner popovers/modals before outer drawers; mobile nav drawer implements `role="dialog"`, `aria-modal="true"`, focus trapping, scroll lock, and focus restoration.
- [ ] Saved Settings (checkout theme mode, currency formatting, default express promo) visibly propagate to target screens.
- [ ] Styled **Loading Skeleton** (`.kk-skeleton`), **Empty Queue** (`"All orders fulfilled"` + reset CTA), **Gateway Error Banner** (`var(--destructive)` + `Retry`), and **Toast Notifications** (`role="status"`) exist for async flows.

## 4. Mandatory Media, Icons, Responsiveness & Core Web Vitals (`ASSETS.md`)
- [ ] Every photographic product, hardware POS, or editorial slot renders a verified local `<img>` (`/media/kiosk-*.webp` or `/generated/kiosk-*.webp`) with `complete === true && naturalWidth > 0`, explicit dimensions, `fetchPriority="high"` for LCP hero media, and `loading="lazy" decoding="async"` below the fold.
- [ ] All UI icons (`14px`–`24px`) import exclusively from `@phosphor-icons/react` (`Storefront`, `Package`, `Truck`, `CreditCard`, `Tag`, `ShieldCheck`), with zero ASCII placeholders or stock placeholder URLs.
- [ ] Tested on desktop (`1440×900`) and mobile (`390×844`) with zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).

## 5. Brand-Safety, Data-Viz & WCAG 2.2 AA Accessibility (`ACCESSIBILITY.md`, `DATA_VIZ.md`, `NOTICE.md`)
- [ ] Every route renders a keyboard-first `<a href="#main-content">` skip link targeting `<main id="main-content">`, and active nav items expose `aria-current="page"`.
- [ ] Zero clickable `<div>` elements replace native `<button type="button">` or `<input type="checkbox">` controls.
- [ ] `<Sparkline />` carries `role="img"` + descriptive `aria-label` and uses `var(--chart-1)` without hardcoded hex fallbacks.
- [ ] `:focus-visible` (`2px solid var(--focus-ring)`) and `@media (forced-colors: active)` verified.
- [ ] Brand-safe fixtures only (`Kiosk`, `Northstar Apparel`, `Meridian Goods`, `#KSK-4092`, `KIOSK20`, `example.com`)—zero third-party trademarks or brand assets.

---

## 6. Automated Playwright Verification Snippet

Run this assertion against your running application at both `1440×900` and `390×844`:

```python
# Assert 0 broken images, 0 stuck .kk-reveal nodes, 0 horizontal overflow, and valid semantic CSS tokens
assert page.evaluate("""() => {
  const broken = Array.from(document.querySelectorAll('img')).filter(
    (img) => !img.complete || img.naturalWidth === 0
  );
  const stuck = Array.from(document.querySelectorAll('.kk-reveal')).filter(
    (el) => parseFloat(getComputedStyle(el).opacity) === 0
  );
  const overflow = document.documentElement.scrollWidth > window.innerWidth;
  const style = getComputedStyle(document.documentElement);
  const bg = style.getPropertyValue('--background').trim();
  const primary = style.getPropertyValue('--primary').trim();
  const accent = style.getPropertyValue('--accent').trim();
  return broken.length === 0 && stuck.length === 0 && !overflow && Boolean(bg) && Boolean(primary) && Boolean(accent);
}""")
```

---

## 7. Automated Anti-Vibecode CLI & Build Gate

Run all three verification commands and resolve every error before shipping:

```bash
npx uikits-md check kiosk --dir .
npx tsc --noEmit
npm run build
```
