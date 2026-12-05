# CHECKLIST.md — Ledger Fintech Studio Pre-Completion Gate (v2.2.0)

Run every binary verification gate below before declaring any `uikit-ledger` page, dashboard, or template ready for production.

---

## 1. Visual Tokens, Palette & Architectural Grid (`DESIGN.md`)
- [ ] `Inter` (`300`–`700`, `--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded via `next/font/google` and bound to `.ld-root`.
- [ ] Zero pure `#000000` ink (`text-black`, `bg-black`) or generic dark-gray (`bg-zinc-950`) backgrounds; headings/copy use `var(--foreground)` (`#061b31` / `#f6f9fc`) and `var(--muted-foreground)` (`#50617a` / `#b4c2d4`).
- [ ] Marketing sections align cleanly inside `max-w-[1180px]` `.ld-grid-frame` with `1px dashed var(--ld-border-dashed)` rails and strictly ONE single-voltage primary CTA (`var(--primary)`) per section.
- [ ] Zero `rounded-3xl` or generic rainbow Tailwind gradients (`bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`).
- [ ] Every monetary value, rate (`2.9% + 30¢`), percentage delta, invoice ID, and charge ID applies `.ld-tabular` (`tabular-nums`) and right-aligns in financial tables.

## 2. Automatic Motion & Canvas Discipline (`MOTION.md`)
- [ ] `<MeshHeroBackdrop />` renders sweeping diagonal silk ribbons on `<canvas>` with `dpr <= 2`, bottom feather mask, readable contrast (`>= 4.5:1`) under foreground copy, and automatic pause via `IntersectionObserver` + `visibilitychange`.
- [ ] All 3 compositor-only `@keyframes` (`ldDashFlow`, `ldCardReveal`, `ldPulseRing`) are active where applicable (`.ld-dash-flow` payout rails, `.ld-pulse-ring` radar circles, `.ld-reveal` / `.ld-card-enter` card settles).
- [ ] Every below-the-fold section/card uses `<ScrollReveal>` with immediate mount viewport check (`rect.top < window.innerHeight - 24`), `IntersectionObserver` fallback, and outer-track wrapping on `overflow-x-auto` carousels—**zero** elements remain stuck at `opacity: 0`.
- [ ] Offscreen ambient animations pause via `[data-offscreen="true"]` (`BentoFlowCard.tsx`) and all animations/transitions honor `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)`.

## 3. Full App UI & Interactive States (`APP_PATTERNS.md`)
- [ ] `<LedgerAppShell />`, `<BentoFlowCard />`, `<SplitPricingCards />`, `<SdkCodeTabs />`, and `<Sparkline />` use 100% semantic CSS variables (zero hardcoded hexes in non-canvas TSX) and switch seamlessly under `[data-theme="dark"]` / `.dark` and `[data-theme="light"]` / `.light`.
- [ ] Interactive controls verified: `Node` / `Python` / `cURL` SDK tab switching, clipboard `"Copied"` state (`2.5s`), table search + status filters, `⌘K` palette, `.ld-arrow-cta` chevron glide, modals (`Esc` + backdrop close), and inline ruby (`var(--destructive)`) form validation.
- [ ] Styled **Loading Skeleton**, **Empty State**, **Ruby Error Banner**, and **Toast** states are implemented for async financial data views.

## 4. Mandatory Media, Logos & Responsiveness (`ASSETS.md`)
- [ ] Every product/hero visual slot uses `@phosphor-icons/react`, clean multi-path `<svg>`, or verified local `<img>` (`/media/ledger-studio-kettle.webp`, `/media/ledger-silk-ribbon.webp`, `/generated/ledger-*.webp`) with `complete === true && naturalWidth > 0`, explicit dimensions, `fetchPriority="high"` above fold, and `loading="lazy" decoding="async"` below fold.
- [ ] Zero placeholder URLs (`placeholder.com`, `picsum.photos`), bare `"Image here"` blocks, or single-letter fake wallet/SSO icons.
- [ ] Verified at desktop (`1440×900`) and mobile (`390×844`) with `0px` horizontal page overflow (`document.documentElement.scrollWidth <= window.innerWidth`) and scrollable `.overflow-x-auto` tables.

## 5. Brand-Safety, License & Accessibility (`ACCESSIBILITY.md`, `NOTICE.md`)
- [ ] Zero third-party trademarks, borrowed product copy, or external brand assets anywhere in templates, docs, or rendered UI.
- [ ] Every page (including standalone landing pages) renders `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">`.
- [ ] Active navigation carries `aria-current="page"`; mobile drawers and modals implement `role="dialog"`, `aria-modal="true"`, `Esc` dismissal, and focus restore; `SdkCodeTabs` uses `role="tablist"` / `role="tab"` / `aria-selected`.
- [ ] `Sparkline` and revenue charts expose `role="img"`, descriptive `aria-label` + `<title>`, and `<table className="sr-only">` fallbacks; `:focus-visible` and `@media (forced-colors: active)` verified.

---

## 6. Automated Playwright Verification Snippet

Run this verification assertion against the built app before handoff:

```python
# Assert 0 broken images, 0 stuck scroll reveals, 0 horizontal overflow, and clean Dark Mode swap
assert page.evaluate("""() => {
  const broken = Array.from(document.querySelectorAll('img')).filter(i => !i.complete || i.naturalWidth === 0);
  const stuck = Array.from(document.querySelectorAll('.ld-reveal')).filter(el => getComputedStyle(el).opacity === '0');
  const overflow = document.documentElement.scrollWidth > window.innerWidth;
  return broken.length === 0 && stuck.length === 0 && !overflow;
}""")

# Verify semantic Dark Mode token switch
page.evaluate("document.documentElement.classList.add('dark')")
assert page.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--background').trim()") == "#061b31"
```

---

## 7. Automated Anti-Vibecode CLI & Build Gate
- [ ] Run `npx uikits-md check ledger --dir .` and confirm exit code `0` with `0` errors.
- [ ] Run `npx tsc --noEmit` and `npm run build` with zero TypeScript, ESLint, or runtime console errors.
