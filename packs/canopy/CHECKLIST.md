# CHECKLIST.md — Pre-Completion Anti-Vibecode Gate (v2.2.0)

Run every verification gate below before declaring any `uikit-canopy` implementation complete.

---

## 1. Visual Tokens, Dual-Mode Semantic Variables & Structural Grammar (`DESIGN.md`)
- [ ] `Geist` (`--font-geist-sans`), `Geist_Mono` (`--font-geist-mono`), and `Bricolage_Grotesque` (`--font-bricolage`) loaded via `next/font/google` and attached to `<html>`.
- [ ] `tokens.css` (and `tokens/tailwind.css` where used) imported cleanly after `@import "tailwindcss";` with zero missing custom properties.
- [ ] Every layout surface, card, text color, border, badge, and chart uses semantic CSS variables (`var(--background)`, `var(--app-bg)`, `var(--card)`, `var(--surface)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--accent)`, `var(--border)`, `var(--destructive)`, `var(--chart-1)`..`var(--chart-5)`) with zero hardcoded `#hex` utilities in non-canvas React UI.
- [ ] Toggling `[data-theme="dark"]` / `.dark` switches cleanly to Forest Technical Dark (`#062314` / `#0a311d` / `#f0fdf4` / `#4dea9c`) and toggling `[data-theme="light"]` / `.light` restores crisp Light mode (`#ffffff` / `#f6fbf8` / `#062314` / `#118d4f`).
- [ ] Sharp `0px`–`2px` geometry (`--radius: 0.125rem`) enforced on cards, buttons, inputs, tables, and badges (zero `rounded-lg` / `rounded-xl` / `rounded-2xl` / `rounded-3xl`).
- [ ] Dashed grid borders (`.dashed-box`, `.dashed-border-t`) and L-shaped corner brackets (`.corner-brackets-green`, `.corner-brackets-ink`) communicate hierarchy instead of heavy static drop shadows.
- [ ] Every KPI figure, repository ID, count, timestamp, and eyebrow chip uses `font-mono tabular-nums`.

## 2. Automatic Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] Hero stacked `.hero-line` spans animate in via `.hero-line-enter` and subtle `requestAnimationFrame` scroll parallax runs smoothly without layout thrash.
- [ ] Every below-the-fold heading chip, card, and panel wraps in `<ScrollReveal delayMs={...}>` with `45ms`–`80ms` stagger, and **zero** elements remain stuck at `opacity: 0` after scrolling top-to-bottom.
- [ ] Horizontal `overflow-x-auto` rails wrap the outer track in `<ScrollReveal>` (never individual off-screen right cards).
- [ ] Major section `<h2>` headings use zero-CLS `<TypewriterHeading>` with `var(--accent)` cursor and `.h2-glitch` completion snap.
- [ ] Expandable sections and FAQs animate via CSS `.accordion-body[data-open="true"]`.
- [ ] Ambient `.cta-rule` / `.skeleton-shimmer` animations pause under `[data-offscreen="true"]`, and `<WireframeCanvas />` pauses `requestAnimationFrame` offscreen and on hidden tabs.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` keep all content immediately visible and static.

## 3. Full App UI, Keyboard & Interactive States (`APP_PATTERNS.md`)
- [ ] All console views (AppShell sidebar, frosted topbar, `⌘K` palette, KPI strip, data table, forms, modals, detail drawers, auth screens, settings) adhere to Forest Technical grammar.
- [ ] Interactive controls are wired to observable state: table filters, search, sorting, pagination, copy buttons (`"Copied"` for `1.8s`), form validation (`var(--destructive)` inline messages), and settings persistence that updates target views.
- [ ] Keyboard navigation verified: `⌘K` / `Ctrl+K` opens command palette, nested `Escape` closes only the topmost overlay, and mobile drawers/modals trap focus and restore focus on close.
- [ ] Styled **Loading Skeleton** (`.skeleton-shimmer`), **Empty State** (dashed wireframe + CTA), **Error Banner** (witness red + `Retry`), and **Toast** (`role="status"`) exist for async/data views.

## 4. Mandatory Media, SVG Marks, Responsiveness & Core Web Vitals (`ASSETS.md`)
- [ ] Every visual slot expecting photography or illustration renders a verified local `<img>` (`/media/canopy-*.webp` or `/generated/canopy-*.webp`) with `complete === true && naturalWidth > 0`, explicit width/height, `fetchPriority="high"` for LCP hero media, and `loading="lazy" decoding="async"` below the fold.
- [ ] Zero OAuth/SSO buttons fall back to single text letters (`"G"`, `"A"`) or raw emojis; all UI icons import exclusively from `@phosphor-icons/react`.
- [ ] Zero CSS gradient rectangles masquerade as missing artwork, and zero HTTP 404 asset requests appear in network logs.
- [ ] Tested on desktop (`1440×900`) and mobile (`390×844`) with zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).

## 5. Brand-Safety, License, Data-Viz & Accessibility Gate (`ACCESSIBILITY.md`, `DATA_VIZ.md`, `NOTICE.md`)
- [ ] Every page (including standalone landing pages without `AppShell`) renders a keyboard-first `<a href="#main-content">` skip link and `<main id="main-content">`.
- [ ] Zero third-party trademarks, company names, or borrowed product copy exist in shipped UI, fixtures, or docs (`NOTICE.md`).
- [ ] `TypewriterHeading` provides `<span className="sr-only">` full text (never `aria-label` on a bare `<span>`).
- [ ] `NodeGraph` supports keyboard `Tab` + arrow keys + `Enter`/`Space` selection and renders a `<table className="sr-only">` summary; `Sparkline` carries `role="img"` and descriptive `aria-label`.
- [ ] `:focus-visible` outlines (`2px solid var(--focus-ring)`) and `@media (forced-colors: active)` verified.

---

## 6. Automated Playwright Verification Snippet

Run this verification assertion against your running build at both `1440×900` and `390×844`:

```python
# Assert 0 broken images, 0 stuck scroll-reveal elements, 0 horizontal overflow, and valid semantic tokens
assert page.evaluate("""() => {
  const broken = Array.from(document.querySelectorAll('img')).filter(
    (img) => !img.complete || img.naturalWidth === 0
  );
  const stuck = Array.from(document.querySelectorAll('.scroll-reveal')).filter(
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
npx uikits-md check canopy --dir .
npx tsc --noEmit
npm run build
```
