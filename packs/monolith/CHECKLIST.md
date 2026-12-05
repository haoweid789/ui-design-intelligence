# CHECKLIST.md — Monolith Stark Cloud Pre-Completion Quality Gate (v2.2.0)

Verify every item below before declaring any `uikit-monolith` build complete.

---

## 1. Visual Tokens & Structural Grammar (`DESIGN.md`)
- [ ] `Geist` (`--font-geist-sans`) and `Geist_Mono` (`--font-geist-mono`) loaded via `next/font/google` and attached to `<html>`.
- [ ] Zero off-brand colors or hardcoded light-only hexes in components: surfaces bind to `var(--background)`, `var(--card)`, `var(--surface-subtle)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--border)`, and semantic accents (`var(--accent)`, `var(--chart-3)`, `var(--chart-4)`, `var(--destructive)`).
- [ ] Hero display `<h1>` uses architectural weight `400` with tight `-0.055em` tracking (never `font-bold` / `font-extrabold`).
- [ ] Pill vs square discipline enforced: marketing CTAs use `rounded-full` while console cards, buttons, inputs, tables, log blocks, and modals stay strictly within `6px` (`0.375rem`)–`8px` (`0.5rem`) radii (zero `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `shadow-xl`).
- [ ] All commit SHAs, timestamps, build durations, edge region codes (`iad1`, `fra1`), and KPI telemetry numbers use `font-mono tabular-nums`.

## 2. Automatic Motion (`MOTION.md`)
- [ ] Below-the-fold sections and bento grids wrap in `<ScrollReveal>` with `55ms` sibling stagger and immediate mount viewport check (`getBoundingClientRect`), resulting in **zero** elements stuck at `opacity: 0` after scrolling top-to-bottom.
- [ ] Horizontal `overflow-x-auto` tracks wrap the outer container rather than individual off-screen right cards.
- [ ] Live `Building` status dots pulse via `moPulseDot` (`.mo-dot-building`), streaming log lines enter via `moLogLineIn` (`.mo-log-line`), and `CommandPalette` / modals enter via `moHairlineLift` (`.mo-hairline-lift`).
- [ ] Offscreen ambient loops pause when `[data-offscreen="true"]` is set, and `@media (prefers-reduced-motion: reduce)` disables all motion cleanly in both CSS and React hooks.

## 3. Full App UI & Interactive States (`APP_PATTERNS.md`)
- [ ] Console views (`DeploymentShell`, `CommandPalette`, KPI strip, deployment table, env vault, modals, settings) follow the stark monochrome grammar.
- [ ] Keyboard & interactive flows verified: `Cmd/Ctrl+K` opens `CommandPalette` (`ArrowUp`/`ArrowDown`/`Enter`/`Esc`), status filters and search filter deployments, `BuildLogStream` copy button displays `"Copied"`, masked env secrets toggle Reveal/Hide + Copy, and invalid form fields render inline `var(--destructive)` errors.
- [ ] Styled **Loading Skeleton** (`.mo-skeleton`), **Empty State** (`npx monolith deploy`), **Error Banner** (with Retry), and **Toast** states are implemented for async views.

## 4. Mandatory Media, Icons & Responsiveness Gate (`ASSETS.md`)
- [ ] Every visual slot expecting a 3D prism, editorial cover, or avatar renders a verified local `<img>` (`complete === true && naturalWidth > 0`, e.g., `/media/monolith-prism-grid.webp` or `/generated/monolith-*.webp`) with explicit dimensions, `fetchPriority="high"` for above-the-fold heroes, and `loading="lazy" decoding="async"` below the fold.
- [ ] Zero third-party media paths, placeholder URLs (`placeholder.com`, `picsum.photos`), raw text-letter logos (`"G"`), or blank CSS boxes masquerading as imagery.
- [ ] All UI icons come exclusively from `@phosphor-icons/react` (`weight="regular"`).
- [ ] Verified at desktop (`1440x900`) and mobile (`390x844`) with `0px` horizontal overflow (`scrollWidth <= innerWidth`).

## 5. Brand-Safety, Dual Theme & Accessibility Gate (`ACCESSIBILITY.md`, `NOTICE.md`)
- [ ] Both Light (`:root` / `.light`) and Dark (`[data-theme="dark"]` / `.dark`) modes render with full WCAG 2.2 AA contrast (`#fafafa`/`#ffffff` light and `#000000`/`#0a0a0a` dark).
- [ ] Every page (including standalone landing pages) renders `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element and `<main id="main-content">`.
- [ ] Zero third-party trademarks, company names, or borrowed product copy appear anywhere in templates, docs, or rendered screens (`NOTICE.md`).
- [ ] `DeployStatusPill` pairs dot color with readable labels, `BuildLogStream` sets `role="log"`, `Sparkline` includes an `sr-only` data table, and `CommandPalette` / modals enforce `role="dialog"`, `aria-modal="true"`, `Escape` dismissal, and focus restoration.
- [ ] `tsc --noEmit` and production build exit `0` with zero runtime console errors.

---

## 6. Automated Playwright Verification Snippet

Run this verification against the running production preview before handoff:

```python
# Assert 0 broken images, 0 stuck ScrollReveal nodes, and 0px horizontal overflow
assert page.evaluate("""() => {
  const broken = Array.from(document.querySelectorAll('img')).filter(
    (img) => !img.complete || img.naturalWidth === 0
  );
  const stuck = Array.from(document.querySelectorAll('.mo-reveal, .mo-reveal')).filter(
    (el) => parseFloat(getComputedStyle(el).opacity) < 0.99
  );
  const overflow = document.documentElement.scrollWidth > window.innerWidth;
  return broken.length === 0 && stuck.length === 0 && !overflow;
}""")
```

---

## 7. Automated Anti-Vibecode Gate

- [ ] Run `npx uikits-md check monolith --dir .` and resolve every reported error before marking the task complete.
