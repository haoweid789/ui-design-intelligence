# CHECKLIST.md — Chrono Pre-Completion Anti-Vibecode Gate (v2.2.0)

Run every binary verification gate below before declaring any `uikit-chrono` page, preview, or scheduling application complete.

---

## 1. Visual Tokens, Dual-Mode Semantic Variables & Radii (`DESIGN.md`)
- [ ] `Inter` (`400`–`700`, `--font-inter`) and `JetBrains_Mono` (`400`–`700`, `--font-jetbrains-mono`) loaded and wired to `<html>`, with `.cr-root` attached to `<body>`.
- [ ] `tokens.css` and `tokens/tailwind.css` imported immediately after `@import "tailwindcss";` with zero missing custom properties.
- [ ] Every layout canvas, card, text color, border, badge, switch, and sparkline binds strictly to semantic CSS variables (`var(--background)`, `var(--app-bg)`, `var(--surface)`, `var(--card)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--primary-foreground)`, `var(--highlight)`, `var(--destructive)`, `var(--border)`, `var(--chart-1)`..`var(--chart-5)`) with zero hardcoded `#hex` utilities or redundant `#hex` fallbacks inside `var(...)`.
- [ ] Toggling `[data-theme="dark"]` / `.dark` switches cleanly to Dark Charcoal (`#111111` / `#0d0d0f` / `#18181b` / `#f5f5f5` / `#22c55e`) and toggling `[data-theme="light"]` / `.light` restores Crisp Paper Light (`#ffffff` / `#fbfaf7` / `#f3f4f6` / `#242424` / `#18181b`).
- [ ] Disciplined rounded geometry enforced (`--radius: 0.5rem` on buttons/inputs/slots, `14px` on `.cr-card`, `22px` on showcase frames; zero `rounded-3xl`, zero generic purple/indigo gradients, zero banned classes from `lint.json`).
- [ ] Primary buttons use `shadow-[var(--cr-inset-bevel)]` top bevels (`inset 0 1px 0 0 rgba(255, 255, 255, 0.16)`).
- [ ] Every clock digit, time slot (`09:30 AM` / `14:00`), duration (`30 min`), notice buffer (`15m`), and KPI counter uses `font-mono tabular-nums`.

## 2. Compositor-Only Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] Below-the-fold sections and cards wrap in `<ScrollReveal delayMs={...}>` using `.cr-reveal` (`cubic-bezier(0.16, 1, 0.3, 1)`, zero `filter: blur()`), and **zero** elements remain stuck at `opacity: 0` after scrolling top-to-bottom.
- [ ] Any horizontal `overflow-x-auto` rail wraps the **outer container** in `<ScrollReveal>` rather than individual offscreen right cards.
- [ ] Booking confirmations trigger `.cr-slot-pop`, primary arrow CTAs shift `+3px` via `.cr-arrow-cta`, and collapsible sections use `.cr-accordion-body[data-open="true"]`.
- [ ] Ambient `.cr-sweep`, `.cr-skeleton`, and `.cr-sync-line` loops pause cleanly under `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` keep all content immediately visible and static.

## 3. Interactive Scheduling Flows, Keyboard & 4-State Parity (`APP_PATTERNS.md`)
- [ ] `<BookingSlotPicker />` supports clickable dates, `12h`/`24h` time format switching (preserving selected slot index), timezone `<select>`, and live `role="status"` confirmation (`Confirmed for ...`).
- [ ] `<AvailabilityScheduleEditor />` wires weekday `role="switch"` toggles, accessible start/end `<select>` time bounds, timezone picker, `"Copy Mon to M–F"` shortcut with `aria-live="polite"`, and `0m`/`15m`/`30m` buffer buttons.
- [ ] `<CommandPalette />` opens via `⌘K` / `Ctrl+K`, supports `ArrowUp`/`ArrowDown`/`Enter`, dismisses on `Escape`, and restores focus to the trigger control.
- [ ] `<BookingCalendarShell />` mobile drawer exposes `role="dialog" aria-modal="true"`, traps `Tab` focus, locks body scroll, closes on `Escape` / backdrop click, and restores focus on close; active links expose `aria-current="page"`.
- [ ] Saved Settings (clock format, timezone, display name, notice buffer) visibly propagate to target scheduling views.
- [ ] Async scheduling views ship styled **Loading Skeleton** (`.cr-skeleton`), **Empty State** (`"No open slots on this date"` + CTA), **Error Banner** (`--destructive-wash` + `Retry`), and **Toast** (`role="status"`).

## 4. Mandatory Media, Icons, Responsiveness & Core Web Vitals (`ASSETS.md`)
- [ ] Every raster visual renders a verified local `<img>` (`/media/chrono-*.webp` or `/generated/chrono-*.webp`) with `complete === true && naturalWidth > 0`, explicit `width`/`height`, `fetchPriority="high"` on LCP hero media, and `loading="lazy" decoding="async"` below the fold.
- [ ] All UI icons (`14px`–`24px`) import exclusively from `@phosphor-icons/react`; OAuth/CalDAV identity buttons use multi-path `<svg>` marks (zero single text letters or raw ASCII glyphs).
- [ ] Tested on desktop (`1440×900`) and mobile (`390×844`) with zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).

## 5. Brand-Safety, Data-Viz & WCAG 2.2 AA Accessibility (`ACCESSIBILITY.md`, `DATA_VIZ.md`, `NOTICE.md`)
- [ ] Universal skip link (`<a href="#main-content">Skip to content</a>`) is the first focusable element on every page, targeting `<main id="main-content">`.
- [ ] Zero third-party trademarks, company names, or borrowed proof points appear in shipped UI, fixtures, or docs (`Chrono`, `Northstar`, `Elena Rostova`, `chrono.example.com` only).
- [ ] `<Sparkline />` carries `role="img"` + descriptive `aria-label` and binds to `--chart-1` / `--chart-2`.
- [ ] `:focus-visible` outlines (`2px solid var(--focus-ring)`) and `@media (forced-colors: active)` contrast mappings verified.

---

## 6. Automated Playwright Verification Snippet

Run this verification check against your live preview at both `1440×900` and `390×844`:

```python
# Assert 0 broken images, 0 stuck .cr-reveal nodes, 0 horizontal overflow, and active Chrono semantic tokens
assert page.evaluate("""() => {
  const broken = Array.from(document.querySelectorAll('img')).filter(
    (img) => !img.complete || img.naturalWidth === 0
  );
  const stuck = Array.from(document.querySelectorAll('.cr-reveal')).filter(
    (el) => parseFloat(getComputedStyle(el).opacity) === 0
  );
  const overflow = document.documentElement.scrollWidth > window.innerWidth;
  const rootBg = getComputedStyle(document.documentElement).getPropertyValue('--background').trim();
  const rootPrimary = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
  const rootHighlight = getComputedStyle(document.documentElement).getPropertyValue('--highlight').trim();
  return broken.length === 0 && stuck.length === 0 && !overflow && Boolean(rootBg) && Boolean(rootPrimary) && Boolean(rootHighlight);
}""")
```

---

## 7. Automated Anti-Vibecode CLI & Build Gate

Run all three verification commands and resolve every issue before handoff:

```bash
npx uikits-md check chrono --dir .
npx tsc --noEmit
npm run build
```
