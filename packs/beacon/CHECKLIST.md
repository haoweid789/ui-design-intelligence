# CHECKLIST.md — Beacon Glass Launcher Quality Gate (v2.2.0)

Run every binary gate below before declaring any `uikit-beacon` build complete.

---

## 1. Visual Tokens, Dual-Mode Surfaces & Glass Craft (`DESIGN.md`)
- [ ] `Inter` (`--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded via `next/font/google` and attached to `<html>`.
- [ ] `tokens.css` (and `tokens/tailwind.css` if using `@theme`) imported after `@import "tailwindcss";` with full `:root` / `[data-theme="dark"]` / `.dark` AND `[data-theme="light"]` / `.light` parity.
- [ ] All layouts, cards, inputs, modals, and buttons bind to semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--border)`, `var(--accent)`, `var(--primary)`, `var(--chart-1..5)`) with zero hardcoded `#hex` literals in component TSX.
- [ ] Obsidian default `#07080a` canvas, `.bc-glass` frosted blur (`blur(22px) saturate(135%)`), specular top rim catchlights (`var(--bc-specular)`), and `12px`–`14px` radii preserved (no `rounded-3xl`, no `bg-slate-900`, no indigo/purple CSS gradients).
- [ ] Every hotkey chord, install counter, latency KPI, timestamp, and price uses `font-mono tabular-nums`.

## 2. Automatic Motion, Keyframes & Zero Stuck Reveals (`MOTION.md`)
- [ ] `tokens.css` `@keyframes` (`bcLauncherPop`, `bcBeamPulse`, `bcKeycapSnap`, `bcSkeletonPulse`) wired to launcher overlays, hero beam backdrop, live keycaps, and loading states.
- [ ] Ambient `.bc-beam-pulse` and `.bc-skeleton` layers toggle `[data-offscreen="true"]` via `IntersectionObserver` when scrolled out of view.
- [ ] Below-the-fold sections use `<ScrollReveal delayMs={...}>` with mount viewport inspection (`getBoundingClientRect().top < window.innerHeight - 24`), and **zero** elements remain stuck at `opacity: 0` after scrolling top-to-bottom.
- [ ] Horizontal `overflow-x-auto` tracks wrap the outer track in `<ScrollReveal>`, never individual off-screen cards.
- [ ] `@media (prefers-reduced-motion: reduce)` and `matchMedia` verified to disable transforms/animations cleanly.

## 3. Full App UI, Launcher & Interactive States (`APP_PATTERNS.md`)
- [ ] `<GlassLauncher />` filters synchronously on keystroke, navigates with `ArrowUp` / `ArrowDown`, updates the live inspector pane, and clears filters on first `Escape` before closing any outer dialog on second `Escape`.
- [ ] `<ExtensionCard />` `Install` ↔ `Installed` toggle updates cleanly with zero layout shift; `<ProPricingGlass />` AI toggle updates pricing accurately; `<StatusBadge />` and `<HotkeyChord />` render crisp states across Dark & Light modes.
- [ ] Styled **Loading Skeleton** (`.bc-skeleton`), **Empty State** (with `Esc` Clear CTA), **Error Banner** (`var(--destructive)` + Retry), and **Toast Notifications** exist for async/data views.

## 4. Mandatory Media, SVG Marks & Responsive Overflow Gate (`ASSETS.md`)
- [ ] Hero beam artwork uses verified `/media/beacon-crimson-beams.webp` (or `/generated/beacon-*.webp`) with `fetchPriority="high"` and zero legacy/third-party media paths.
- [ ] Every `<img>` renders with `complete === true && naturalWidth > 0`, explicit dimensions/aspect ratio, and `loading="lazy" decoding="async"` below the fold.
- [ ] All icons come from `@phosphor-icons/react`; OAuth/platform buttons use crisp multi-path SVGs (zero `"G"` / `"A"` text glyphs).
- [ ] Verified at `390×844` mobile and `1440×900` desktop with `0px` horizontal overflow (`scrollWidth <= innerWidth`), stacking split launcher panes vertically on mobile.

## 5. Brand-Safety, License & Accessibility Gate (`ACCESSIBILITY.md`, `DATA_VIZ.md`)
- [ ] Every page (including standalone landing pages) renders `<a href="#main-content">` skip link as the first focusable element and `<main id="main-content">`.
- [ ] Toggling `.light` / `data-theme="light"` and `.dark` / `data-theme="dark"` maintains >= `4.5:1` WCAG 2.2 AA text contrast on all surfaces and glass panels.
- [ ] Mobile drawer and modals implement `role="dialog"`, `aria-modal="true"`, `Esc` dismissal, focus trap, and focus restore; `:focus-visible` shows `2px solid var(--focus-ring)`.
- [ ] `<Sparkline />` and charts expose descriptive `aria-label` attributes plus `<table className="sr-only">` data summaries.
- [ ] Zero third-party trademarks, company names, or borrowed product copy anywhere in templates, assets, or docs (`NOTICE.md`).

---

## 6. Automated Playwright Verification Snippet

Run this check against your running production build before handoff:

```python
# Assert 0 broken images, 0 stuck .bc-reveal elements, 0 horizontal overflow, and active Beacon CSS tokens
assert page.evaluate("""() => {
  const brokenImgs = Array.from(document.querySelectorAll('img'))
    .filter(img => !img.complete || img.naturalWidth === 0);
  const stuckReveals = Array.from(document.querySelectorAll('.bc-reveal'))
    .filter(el => parseFloat(getComputedStyle(el).opacity) < 0.99);
  const overflowX = document.documentElement.scrollWidth > window.innerWidth;
  const hasTokens = getComputedStyle(document.documentElement)
    .getPropertyValue('--bc-crimson').trim().length > 0;
  return brokenImgs.length === 0 && stuckReveals.length === 0 && !overflowX && hasTokens;
}""")
```

---

## 7. Automated Anti-Vibecode & TypeScript Gate
- [ ] Run `npx uikits-md check beacon --dir .` and confirm `0` errors.
- [ ] Run `tsc --noEmit` and `npm run build` with `0` TypeScript, ESLint, or console errors.
