# CHECKLIST.md — Chassis Industrial Hardware Pre-Completion Gate (v2.2.0)

Run every verification gate below before declaring any `uikit-chassis` implementation complete.

---

## 1. Visual Tokens, Dual-Mode Semantic Variables & Geometry (`DESIGN.md`)
- [ ] `Space_Grotesk` (`--font-space-grotesk`) and `Space_Mono` (`--font-space-mono`) loaded via `next/font/google`, attached to `<html>`, and `.ch-root` applied to `<body>`.
- [ ] `tokens.css` (and `tokens/tailwind.css` where used) imported cleanly after `@import "tailwindcss";` with zero missing custom properties.
- [ ] Every surface, card, OLED readout bay, text color, border, badge, dial, and chart binds strictly to semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--accent)`, `var(--destructive)`, `var(--bay-bg)`, `var(--bay-foreground)`, `var(--border)`, `var(--chart-1)`..`var(--chart-5)`) with zero hardcoded `#hex` colors in React JSX.
- [ ] Toggling `[data-theme="dark"]` / `.dark` switches cleanly to Obsidian Rig (`#111111` / `#1c1c1a` / `#f1f2f2` / `#ff4d00`) and toggling `[data-theme="light"]` / `.light` restores Matte Aluminum (`#d3d4d7` / `#e5e5e5` / `#eaeae8` / `#000000`), while OLED readout bays retain `#000000` / `#f1f2f2` contrast in both modes.
- [ ] Sharp `0px` default geometry (`--radius: 0px`) enforced on shell chrome, inputs, tables, badges, and drawers; `4px` (`--ch-keycap-radius`) reserved for keycaps/pads and `8.67px` (`--ch-bezel-radius`) reserved for milled module enclosures (zero `rounded-lg` / `rounded-xl` / `rounded-2xl` / `rounded-3xl` / `shadow-xl` / `shadow-2xl`).
- [ ] Embossed aluminum highlights (`--ch-emboss`) and `font-mono tabular-nums` applied consistently to BPM, dB gain, Hz frequency, step counters, and firmware IDs.

## 2. Automatic Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] Primary buttons and sequencer step pads depress smoothly (`120ms`, `translateY(1px)`) with crisp mechanical easing (`--ease-detent`), never bouncy springs.
- [ ] Rotary dials (`HardwareKnobGrid.tsx`) smoothly snap needle angles (`-135deg`..`+135deg`) and live SVG arcs on `-`/`+` clicks.
- [ ] Every below-the-fold module and card wraps in `<ScrollReveal delayMs={...}>` with zero `filter: blur()` and **zero** elements left stuck at `opacity: 0` after scrolling top-to-bottom.
- [ ] Horizontal `overflow-x-auto` rails wrap the **outer track** in `<ScrollReveal>` (never individual offscreen right cards).
- [ ] Ambient `.ch-led-pulse`, `.ch-sweep-bar`, and `.ch-skeleton` animations pause when containers are marked `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` keep all hardware sections immediately visible and static.

## 3. Full App UI, Keyboard & Interactive States (`APP_PATTERNS.md`)
- [ ] `<HardwareGridShell />`, `<HardwareKnobGrid />`, `<SequencerStepMatrix />`, `<CommandPalette />`, tables, forms, drawers, auth screens, and settings follow Industrial Hardware grammar.
- [ ] All interactive controls produce observable behavior: BPM stepping, Play/Pause transport, channel `MUTE`, rotary `-`/`+`, 16-step pad toggles (`aria-pressed`), `RANDOM`, `CLEAR`, table search/filters, form validation (`var(--destructive)`), and saved Settings propagating to target console views.
- [ ] Keyboard discipline verified: `Cmd/Ctrl+K` opens `<CommandPalette />`, ArrowUp/ArrowDown + Enter executes commands, nested `Escape` closes only the topmost overlay, and mobile drawer traps `Tab` focus and restores focus on close.
- [ ] Styled **Loading Skeleton** (`.ch-skeleton`), **Empty Rack Bay** (`Mount Module` CTA), **DSP Overload Error Banner** (`var(--destructive)` + `Reset`), and **OLED Toast** (`role="status"`) exist for async/console views.

## 4. Mandatory Media, Icons, Responsiveness & Core Web Vitals (`ASSETS.md`)
- [ ] Every hardware photo or schematic slot renders a verified local `<img>` (`/media/chassis-*.webp` or `/generated/chassis-*.webp`) with `complete === true && naturalWidth > 0`, explicit `width`/`height`, `fetchPriority="high"` above the fold, and `loading="lazy" decoding="async"` below the fold.
- [ ] All UI icons import exclusively from `@phosphor-icons/react` (zero raw ASCII arrows or unstyled unicode controls).
- [ ] Tested on desktop (`1440×900`) and mobile (`390×844`) with zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).

## 5. Brand-Safety, License, Data-Viz & Accessibility Gate (`ACCESSIBILITY.md`, `DATA_VIZ.md`, `NOTICE.md`)
- [ ] Every page renders `<a href="#main-content">` skip link as the first focusable element paired with `<main id="main-content">`.
- [ ] Original unit codes (`TX-01`, `OP-04`, `SEQ-16`, `DSP-96`) and RFC 2606 domains (`example.com`) used throughout with zero third-party trademarks (`NOTICE.md`).
- [ ] Rotary dials include keyboard-focusable `-` and `+` buttons (`aria-label`), sequencer pads set `aria-pressed`, active nav tabs set `aria-current="page"`, and `<Sparkline />` sets `role="img"` + `aria-label`.
- [ ] `:focus-visible` (`2px solid var(--focus-ring)`) and `@media (forced-colors: active)` verified.

---

## 6. Automated Playwright Verification Snippet

Run this verification assertion against your running build at both `1440×900` and `390×844`:

```python
# Assert 0 broken images, 0 stuck .ch-reveal nodes, 0 horizontal overflow, and valid semantic tokens
assert page.evaluate("""() => {
  const broken = Array.from(document.querySelectorAll('img')).filter(
    (img) => !img.complete || img.naturalWidth === 0
  );
  const stuck = Array.from(document.querySelectorAll('.ch-reveal')).filter(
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
npx uikits-md check chassis --dir .
npx tsc --noEmit
npm run build
```
