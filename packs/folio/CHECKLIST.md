# CHECKLIST.md — Folio Pre-Completion Anti-Vibecode Gate (v2.2.0)

Run every verification gate below before declaring any `uikit-folio` implementation complete.

---

## 1. Visual Tokens, Dual-Mode Semantic Variables & Radii (`DESIGN.md`)
- [ ] `Inter` (`--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded via `next/font/google`, with `.fl-root` (`"lnum" 1, "locl" 0, "ss01" 1`) attached to `<body>`.
- [ ] `tokens.css` (and `tokens/tailwind.css` where used) imported immediately after `@import "tailwindcss";` with zero missing semantic or `--fl-*` custom properties.
- [ ] Every layout surface, document card, database row, status pill, badge, and chart uses semantic CSS variables (`var(--background)`, `var(--app-bg)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--accent)`, `var(--accent-foreground)`, `var(--border)`, `var(--fl-tint-*)`, `var(--chart-1)`..`var(--chart-5)`) with zero hardcoded `#hex` utilities or `#hex` fallbacks inside `var(...)`.
- [ ] Toggling `[data-theme="dark"]` / `.dark` switches cleanly to warm charcoal Dark (`#191918` / `#20201f` / `#f4f4f2` / `#4493f8` + dark jewel tints) and toggling `[data-theme="light"]` / `.light` restores warm paper Light (`#ffffff` / `#f6f5f4` / `#191918` / `#2383e2` + pastel washes).
- [ ] Rounded editorial geometry (`--radius: 0.375rem` / `6px` controls, `12px` cards, `9999px` compact status pills) and whisper shadows (`--fl-shadow-card`, `--fl-shadow-popover`) enforced with zero `rounded-3xl`, `shadow-xl`, `shadow-2xl`, or purple/indigo gradients.
- [ ] Every point sum, page count, checklist ratio, latency metric, and timestamp uses `font-mono tabular-nums`.

## 2. Automatic Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] Hero headline and workspace preview enter smoothly via `.fl-hero-enter` (`540ms var(--ease-out)`), and primary arrow CTAs animate `+3px` chevron slide via `.fl-arrow-cta`.
- [ ] Every below-the-fold heading, feature card, and section wraps in `<ScrollReveal delayMs={...}>` with `45ms`–`65ms` stagger, and **zero** `.fl-reveal` elements remain stuck at `opacity: 0` after scrolling top-to-bottom.
- [ ] Horizontal `overflow-x-auto` rails wrap the **outer** rail in `<ScrollReveal>` (never individual off-screen right cards).
- [ ] Slash menu popovers (`BlockSlashEditor.tsx`) and `CommandPalette.tsx` use `.fl-pop-in` (`180ms var(--ease-spring)`) with strictly compositor-only transforms/opacity (zero `filter: blur()` transition paints).
- [ ] Collapsible toggle blocks use `.fl-accordion-body[data-open="true"]`; ambient `.fl-caret` and `.fl-skeleton` loops pause under `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` keep all content immediately visible and static.

## 3. Full App UI, Slash Editing, Rollups & Keyboard State (`APP_PATTERNS.md`)
- [ ] `<BlockWorkspaceShell />`, `<BlockSlashEditor />`, `<DatabaseRollupView />`, and `<CommandPalette />` are wired to observable interactive state (insert blocks via `/`, toggle checklist items with live ratio updates, switch Table ↔ Board views, filter statuses, cycle pills, add rows updating `COUNT` and `SUM POINTS`).
- [ ] Keyboard controls verified: `⌘K` / `Ctrl+K` opens `<CommandPalette />` with `ArrowUp`/`ArrowDown` + `Enter`, nested `Escape` closes only the topmost popover/modal/drawer, and mobile nav drawer restores focus to the toggle button.
- [ ] Saved Settings (workspace title, reading width, default DB view, theme mode) visibly update target workspace screens.
- [ ] Styled **Loading Skeleton** (`.fl-skeleton`), **Empty State** (dashed frame + Phosphor icon + primary CTA), **Error Banner** (`--fl-tint-pink` + `Retry Sync`), and **Toast** (`role="status"`) implemented for async/data views.

## 4. Mandatory Media, SVG Marks, Responsiveness & Core Web Vitals (`ASSETS.md`)
- [ ] Every visual slot expecting editorial artwork, cover, or avatar renders a verified local `<img>` (`/media/folio-*.webp` or `/generated/folio-*.webp`) with `complete === true && naturalWidth > 0`, explicit width/height, `fetchPriority="high"` for LCP hero media, and `loading="lazy" decoding="async"` below the fold.
- [ ] Zero OAuth/SSO buttons fall back to single text letters or emojis; all UI icons import exclusively from `@phosphor-icons/react`.
- [ ] Tested on desktop (`1440×900`) and mobile (`390×844`) with zero horizontal page overflow (`document.documentElement.scrollWidth <= window.innerWidth`) and `.overflow-x-auto` containment on database tables.

## 5. Brand-Safety, License, Data-Viz & Accessibility Gate (`ACCESSIBILITY.md`, `DATA_VIZ.md`, `NOTICE.md`)
- [ ] Every page (including standalone landing pages without `BlockWorkspaceShell`) renders `<a href="#main-content">` skip link first in focus order targeting `<main id="main-content">`.
- [ ] Active navigation tabs expose `aria-current="page"`, checklist rows expose `role="checkbox"` + `aria-checked`, and `<Sparkline />` sets `role="img"` + descriptive `aria-label`.
- [ ] `:focus-visible` (`2px solid var(--focus-ring)`) and `@media (forced-colors: active)` verified.
- [ ] Zero third-party trademarks, company names, or borrowed product copy exist anywhere in shipped UI, fixtures, or docs (`NOTICE.md`).

---

## 6. Automated Playwright Verification Snippet

Run this verification assertion against your running build at both `1440×900` and `390×844`:

```python
# Assert 0 broken images, 0 stuck scroll-reveal elements, 0 horizontal overflow, and valid Folio semantic tokens
assert page.evaluate("""() => {
  const broken = Array.from(document.querySelectorAll('img')).filter(
    (img) => !img.complete || img.naturalWidth === 0
  );
  const stuck = Array.from(document.querySelectorAll('.fl-reveal')).filter(
    (el) => parseFloat(getComputedStyle(el).opacity) === 0
  );
  const overflow = document.documentElement.scrollWidth > window.innerWidth;
  const rootBg = getComputedStyle(document.documentElement).getPropertyValue('--background').trim();
  const rootAccent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
  const tintBlue = getComputedStyle(document.documentElement).getPropertyValue('--fl-tint-blue').trim();
  return broken.length === 0 && stuck.length === 0 && !overflow && Boolean(rootBg) && Boolean(rootAccent) && Boolean(tintBlue);
}""")
```

---

## 7. Automated Anti-Vibecode CLI & Build Gate

Run all three verification commands and resolve every error before handoff:

```bash
npx uikits-md check folio --dir .
npx tsc --noEmit
npm run build
```
