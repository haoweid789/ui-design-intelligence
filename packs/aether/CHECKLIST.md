# CHECKLIST.md — Pre-Completion Anti-Vibecode Gate (v2.2.0)

Run every verification gate below before declaring any `uikit-aether` implementation complete.

---

## 1. Visual Tokens, Dual-Mode Semantic Variables & Pill-and-24 Grammar (`DESIGN.md`)
- [ ] `Plus_Jakarta_Sans` (`--font-jakarta`, weights `400`, `500`, `600`) and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded via `next/font/google` and attached to `<html>`.
- [ ] `tokens.css` (and `tokens/tailwind.css` where used) imported cleanly after `@import "tailwindcss";` with zero missing CSS custom properties.
- [ ] Every UI surface, card, badge, terminal pane, input, and chart uses semantic CSS variables (`var(--background)`, `var(--app-bg)`, `var(--card)`, `var(--secondary)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--accent)`, `var(--highlight)`, `var(--border)`, `var(--destructive)`, `var(--chart-1)`..`var(--chart-5)`) with zero hardcoded `#hex` utilities in non-canvas React UI.
- [ ] Toggling `[data-theme="dark"]` / `.dark` switches cleanly to Obsidian Dark (`#121317` / `#18191d` / `#212226` / `#f8f9fc` / `#8ab4f8`) and toggling `[data-theme="light"]` / `.light` restores Optical Light (`#ffffff` / `#f8f9fc` / `#eff2f7` / `#121317` / `#3279f9`).
- [ ] Geometry strictly adheres to `pill-and-24`: `rounded-full` (`9999px`) on action buttons, search capsules, and filter tags; `rounded-[24px]` on bento cards, pricing tiers, filter sidebars, and modals; `rounded-[16px]` on embedded panes; zero `rounded-3xl`, `font-extrabold`, or `font-black`.
- [ ] Hero and section display headings use calm `font-normal` / `font-medium` (`400–500`) with tight optical negative tracking (`-0.025em` / `-0.02em`), and all durations, pricing figures, quota windows, and facet counts use `ae-mono` (`tabular-nums`).

## 2. Automatic Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] Hero and auth brand panels render procedural `<OrbitalParticleCanvas />` (`radial`, `arch`, or `spectrum`), pausing `requestAnimationFrame` automatically when offscreen (`IntersectionObserver`) or backgrounded (`visibilitychange`) and drawing a single static frame under `prefers-reduced-motion: reduce`.
- [ ] Every below-the-fold heading, card grid, and showcase panel wraps in `<ScrollReveal delayMs={...}>` with `45ms`–`80ms` sibling stagger, and **zero** `.ae-reveal` elements remain stuck at `opacity: 0` after scrolling top-to-bottom.
- [ ] Horizontal `overflow-x-auto` rails wrap the outer track in `<ScrollReveal>` (never individual off-screen right cards).
- [ ] `AgentSurfaceSwitcher` animates its active bottom accent bar via `.ae-surface-bar` (`aeSurfaceGlide`) and cross-fades panels via `.ae-chip-in` (`aeChipIn`); ambient `.ae-orbital-pulse` halos and `.ae-skeleton` shimmers pause under `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` keep all content immediately visible and static.

## 3. Full App UI, Keyboard & Interactive States (`APP_PATTERNS.md`)
- [ ] All console surfaces (AppShell sidebar, frosted topbar, `⌘K` palette, KPI strip, `AgentSurfaceSwitcher`, `UseCaseFilterGrid`, `PlanTierGrid`, forms, modals, detail drawers, auth screens, settings) follow Weightless Frontier grammar.
- [ ] Interactive controls are wired to observable state: `AgentSurfaceSwitcher` 4-surface tablist (`ArrowLeft`/`ArrowRight`/`Home`/`End`) + SDK clipboard copy feedback, `UseCaseFilterGrid` live search + topic checkboxes + reset, `PlanTierGrid` Monthly/Annual toggle (`aria-pressed`) + `onSelectPlan`, form validation (`var(--destructive)` inline errors), and Settings saves that update target screens.
- [ ] Keyboard overlays verified: `⌘K` / `Ctrl+K` opens command palette, nested `Escape` closes only the topmost layer first, and modals/drawers trap focus and restore focus on close.
- [ ] Styled **Loading Skeleton** (`.ae-skeleton`), **Empty State** (`rounded-[24px]` frame + `Reset` pill), **Error Banner** (`var(--destructive)` + `Retry` pill), and **Toast** (`role="status"`) exist for async/data views.

## 4. Mandatory Media, Icons, Responsiveness & Core Web Vitals (`ASSETS.md`)
- [ ] Every visual slot expecting photography or illustration renders a verified local `<img>` (`/media/aether-*.webp` or `/generated/aether-*.webp`) with `complete === true && naturalWidth > 0`, explicit width/height, `fetchPriority="high"` for LCP hero media, and `loading="lazy" decoding="async"` below the fold.
- [ ] Zero generic neon-purple CSS blobs (`from-indigo-500`, `from-purple-500`), zero broken asset URLs, zero single-letter OAuth fallbacks; all UI icons import exclusively from `@phosphor-icons/react`.
- [ ] Verified on desktop (`1440×900`) and mobile (`390×844`) with zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).

## 5. Brand-Safety, License, Data-Viz & Accessibility Gate (`ACCESSIBILITY.md`, `DATA_VIZ.md`, `NOTICE.md`)
- [ ] Every page (including standalone landing pages without AppShell) renders a keyboard-first `<a href="#main-content">` skip link and `<main id="main-content">`.
- [ ] Zero third-party trademarks, company names, or borrowed product copy appear in shipped UI, fixtures, or docs (`NOTICE.md`).
- [ ] `<Sparkline />` and benchmark charts bind to `--chart-1`..`--chart-5`, carry `role="img"` + descriptive `aria-label`, and include a `<table className="sr-only">` data summary.
- [ ] `:focus-visible` cobalt rings (`2px solid var(--focus-ring)`) and `@media (forced-colors: active)` verified.

---

## 6. Automated Playwright Verification Snippet

Run this verification assertion against your running build at both `1440×900` and `390×844`:

```python
# Assert 0 broken images, 0 stuck scroll-reveal elements, 0 horizontal overflow, and valid semantic tokens
assert page.evaluate("""() => {
  const broken = Array.from(document.querySelectorAll('img')).filter(
    (img) => !img.complete || img.naturalWidth === 0
  );
  const stuck = Array.from(document.querySelectorAll('.ae-reveal')).filter(
    (el) => parseFloat(getComputedStyle(el).opacity) === 0
  );
  const overflow = document.documentElement.scrollWidth > window.innerWidth;
  const rootBg = getComputedStyle(document.documentElement).getPropertyValue('--background').trim();
  const rootAccent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
  return broken.length === 0 && stuck.length === 0 && !overflow && Boolean(rootBg) && Boolean(rootAccent);
}""")
```

---

## 7. Automated Anti-Vibecode CLI & Build Gate

Run all three verification commands and resolve every error before handoff:

```bash
npx uikits-md check aether --dir .
npx tsc --noEmit
npm run build
```
