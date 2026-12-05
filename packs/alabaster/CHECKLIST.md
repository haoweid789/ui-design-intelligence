# CHECKLIST.md — Alabaster Warm Editorial Quality Gate (v2.2.0)

Run every binary verification check below before declaring any `uikit-alabaster` build complete.

---

## 1. Visual Tokens & Warm Paper Grammar (`DESIGN.md`)
- [ ] `Newsreader` (`--font-newsreader`), `Inter` (`--font-inter`), and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded via `next/font/google` and attached to `<html>`.
- [ ] Warm paper ground uses `--background` (`#faf9f5` light / `#1a1917` dark), oat bands use `--app-bg` (`#f5f4ed` / `#1f1e1b`), parchment surfaces use `--surface` (`#f0eee6` / `#242320`), and elevated cards use `--card` (`#ffffff` / `#242320`).
- [ ] Zero stark `bg-black`, `bg-slate-950`, neon purple/indigo gradients, `rounded-3xl`, or static `shadow-2xl` cards anywhere in JSX.
- [ ] All TSX templates and app views consume semantic CSS variables (`var(--...)`) with zero hardcoded `#hex` fills breaking Dark Mode.
- [ ] Long-form prose stays within `62ch`–`68ch` (`line-height: 1.65`) and all numbers, dates, KPIs, and shortcuts use `font-mono tabular-nums`.

## 2. Automatic Compositor Motion (`MOTION.md`)
- [ ] Below-the-fold sections and sibling cards wrap in `<ScrollReveal delayMs={...}>` with `0` elements stuck at `opacity: 0` after scrolling top-to-bottom.
- [ ] Horizontal `overflow-x-auto` tracks wrap the **outer track** (never individual off-screen cards).
- [ ] `@keyframes alPaperRise`, `alDrawerSlide`, `alHaloPulse`, and `alSkeletonPulse` are imported from `tokens.css` and wired to dialogs, artifact drawers, live indicators, and loading skeletons.
- [ ] Offscreen ambient animations pause cleanly via `[data-offscreen="true"]` and honor `@media (prefers-reduced-motion: reduce)` plus `@media (scripting: none)`.

## 3. Full App UI, `⌘K` Palette & Interactive States (`APP_PATTERNS.md`)
- [ ] `ChatArtifactShell`, `PromptComposer`, `CommandPalette` (`Cmd/Ctrl+K`), `EditorialCallout`, `ResearchSplitEditorial`, and `Sparkline` are wired with live interactive state.
- [ ] Keyboard workflow verified: `Cmd/Ctrl+K` opens `CommandPalette`, `ArrowUp`/`ArrowDown` + `Enter` selects actions, `Enter` submits prompts (`Shift+Enter` newline), and `Escape` closes dialogs, mobile drawer, or artifact panel cleanly.
- [ ] Copy buttons inside Live Artifact panels and code rows confirm `"Copied"` for `1.8s`; forms show inline `var(--destructive)` validation errors.
- [ ] Styled **Loading Skeleton** (`.al-skeleton`), **Calm Empty State**, **Error Banner** (with Retry), and **Toast Notification** states are implemented for all async views.

## 4. Mandatory Media, Brand SVG & Responsiveness Gate (`ASSETS.md`)
- [ ] Every editorial hero, onboarding frame (`/media/alabaster-editorial-desk.webp`), or spot illustration renders a real `<img>` with `complete === true && naturalWidth > 0`, explicit dimensions, `fetchPriority="high"` above the fold, and `loading="lazy" decoding="async"` below the fold.
- [ ] Zero OAuth/identity buttons use single raw text characters (`"G"`, `"A"`, `"✳"`) in place of official multi-path SVG marks.
- [ ] Zero CSS gradient rectangles masquerade as missing editorial photography and zero `placeholder.com` / `picsum.photos` URLs exist.
- [ ] Verified at desktop (`1440×900`) and mobile (`390×844`) with `0px` horizontal overflow (`scrollWidth <= innerWidth`) and collapsible mobile navigation drawer.

## 5. Brand-Safety, Dual-Mode Theme & Accessibility Gate (v2.2.0)
- [ ] Toggling `[data-theme="dark"]` / `.dark` and `[data-theme="light"]` / `.light` switches every surface, callout (`info`, `verified`, `terracotta`), chart, and border while preserving WCAG 2.2 AA contrast.
- [ ] Every page (including standalone landing pages) renders a keyboard-first `<a href="#main-content">` skip link and `<main id="main-content">`.
- [ ] Modals, `CommandPalette`, and mobile drawers implement `role="dialog"`, `aria-modal="true"`, `Escape` close, and focus restoration.
- [ ] Every `<Sparkline>` exposes a descriptive `aria-label` and `<table className="sr-only">` fallback (`DATA_VIZ.md`).
- [ ] Zero third-party trademarks or brand assets appear anywhere in copy, identifiers, or media (`NOTICE.md`).
- [ ] `tsc --noEmit` and production build exit `0` with zero runtime console errors.

---

## 6. Automated Playwright Verification Snippet

Run this check against your running preview server before handoff:
```python
# Assert 0 broken images, 0 stuck .al-reveal elements, and 0px horizontal overflow
assert page.evaluate("""() => {
  const broken = Array.from(document.querySelectorAll('img')).filter(
    (img) => !img.complete || img.naturalWidth === 0
  );
  const stuck = Array.from(document.querySelectorAll('.al-reveal')).filter(
    (el) => getComputedStyle(el).opacity === '0'
  );
  const overflow = document.documentElement.scrollWidth > window.innerWidth;
  return broken.length === 0 && stuck.length === 0 && !overflow;
}""")
```

---

## 7. Automated Anti-Vibecode Gate

- [ ] Run `npx uikits-md check alabaster --dir .` and confirm it exits `0` with `0` errors before marking the task complete.
