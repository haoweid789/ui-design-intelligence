# CHECKLIST.md — Pre-Completion Anti-Vibecode Gate (v2.2.0)

Run every verification gate below before declaring any `uikit-blitz` portal, lobby, or arcade console complete.

---

## 1. Visual Tokens, Dual-Mode Semantic Variables & Arcade Grammar (`DESIGN.md`)
- [ ] `Space_Grotesk` (`--font-space-grotesk`), `Inter` (`--font-inter`), and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded via `next/font/google`, attached to `<html>`, with `.bz-root` on `<body>`.
- [ ] `tokens.css` (and `tokens/tailwind.css` where used) imported immediately after `@import "tailwindcss";` with zero missing custom properties.
- [ ] Every layout surface, squircle card, button, badge, drawer, input, and chart uses semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--surface-2)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--accent)`, `var(--highlight)`, `var(--violet)`, `var(--border)`, `var(--destructive)`, `var(--chart-1)`..`var(--chart-5)`) with zero hardcoded `#hex` utilities in non-canvas React UI.
- [ ] Default OLED Dark (`#0f1117` / `#17191f` / `#00e5ff` / `#c7ff5b` / `#6842ff`) AND `[data-theme="light"]` / `.light` (`#f8fafc` / `#ffffff` / `#0f172a` / `#0369a1` / `#4d7c0f`) both switch cleanly with verified `>= 4.5:1` contrast (never white text on `#c7ff5b` or `#00e5ff`).
- [ ] Geometry honors `--radius: 0.75rem` (`12px` 3D buttons/inputs), `16px` (`--radius-lg`) squircle tiles, `20px` (`--radius-xl`) modal sheets, and `9999px` filter/ping pills—with ZERO `rounded-3xl`, `bg-slate-900`, `bg-zinc-950`, or `bg-gradient-to-r from-indigo-500`.
- [ ] Primary Play and Ready CTAs use tactile 3D depth (`.bz-btn-3d`, `.bz-btn-cyan`, `.bz-btn-lime`) compressing `translateY(3px)` on `:active`.
- [ ] Every player tally, ping latency (`18ms`), room code (`ORBIT-882`), rank, and XP level (`LVL 12`) uses `font-mono tabular-nums`.

## 2. Automatic Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] Squircle game cards exhibit elastic hover pop (`.bz-squircle-card`, `scale(1.03)`), theater/palette frames snap via `.bz-theater-enter`, and lobby/mobile drawers enter via `.bz-drawer-enter`.
- [ ] Below-the-fold discovery rows wrap in `<ScrollReveal delayMs={...}>` with `40ms`–`75ms` stagger, and **zero** `.bz-reveal` elements remain stuck at `opacity: 0` after scrolling top-to-bottom.
- [ ] Horizontal `overflow-x-auto` game carousels wrap the outer track in `<ScrollReveal>` (never individual right-edge cards).
- [ ] Ambient `.bz-pulse-dot` and `.bz-shimmer-track` loops pause automatically under `[data-offscreen="true"]`, preserving 60fps WebGL/Canvas frame budgets.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` keep every tile immediately visible and static.

## 3. Full Portal App UI, Keyboard & Interactive States (`APP_PATTERNS.md`)
- [ ] `<GamePortalShell />`, `<ArcadeGameTileGrid />`, `<LobbyMatchmakingDrawer />`, and `<CommandPalette />` are wired to observable state: genre pill filtering, instant game stage switching, 1-click room code copy (`"COPIED"` for `1.8s`), server region ping toggles, and squad `READY UP` toggles.
- [ ] Zero forced signup walls block 1-click Guest Play.
- [ ] Keyboard flows verified: `Cmd/Ctrl+K` opens `<CommandPalette />` with `ArrowUp`/`ArrowDown` + `Enter`, nested `Escape` closes only the topmost overlay/theater layer, and mobile drawer traps Tab focus and restores focus on close.
- [ ] Saved Settings (default server region, theme mode, player tag, master SFX mute) visibly update target portal views.
- [ ] Styled **Loading Skeleton** (`.bz-shimmer-track`), **Empty Favorites State**, **Server Disconnect Banner** (`var(--destructive)` + `Reconnect`), and **Toast** (`role="status"`) are implemented.

## 4. Mandatory Media, Icons, Responsiveness & Core Web Vitals (`ASSETS.md`)
- [ ] Every cover key art, spotlight, empty-state graphic, or avatar renders a verified local `<img>` from `/media/blitz-*.webp` or `/generated/blitz-*.webp` (`complete === true && naturalWidth > 0`) with explicit dimensions, `fetchPriority="high"` for LCP hero artwork, and `loading="lazy" decoding="async"` below the fold.
- [ ] All UI and HUD icons import exclusively from `@phosphor-icons/react` (zero ASCII arrows, zero raw emoji stand-ins).
- [ ] Tested on desktop (`1440×900`) and mobile (`390×844`) with zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).

## 5. Brand-Safety, Data-Viz & Accessibility Gate (`ACCESSIBILITY.md`, `DATA_VIZ.md`, `NOTICE.md`)
- [ ] Every page renders `<a href="#main-content">` (`Skip to games`) as the first focusable element targeting `<main id="main-content">`.
- [ ] Active sidebar categories expose `aria-current="page"`, XP bar sets `role="progressbar"` with `aria-valuenow`, and `<Sparkline />` sets `role="img"` + descriptive `aria-label`.
- [ ] `:focus-visible` outlines (`2px solid var(--focus-ring)`) and `@media (forced-colors: active)` verified.
- [ ] Zero third-party trademarks, company names, or borrowed game portal copy exist in shipped UI, fixtures, or docs (`NOTICE.md`).

---

## 6. Automated Playwright Verification Snippet

Run this verification assertion against your running build at both `1440×900` and `390×844`:

```python
# Assert 0 broken images, 0 stuck bz-reveal elements, 0 horizontal overflow, and valid semantic tokens
assert page.evaluate("""() => {
  const broken = Array.from(document.querySelectorAll('img')).filter(
    (img) => !img.complete || img.naturalWidth === 0
  );
  const stuck = Array.from(document.querySelectorAll('.bz-reveal')).filter(
    (el) => parseFloat(getComputedStyle(el).opacity) === 0
  );
  const overflow = document.documentElement.scrollWidth > window.innerWidth;
  const rootBg = getComputedStyle(document.documentElement).getPropertyValue('--background').trim();
  const rootAccent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
  const rootHighlight = getComputedStyle(document.documentElement).getPropertyValue('--highlight').trim();
  return broken.length === 0 && stuck.length === 0 && !overflow && Boolean(rootBg) && Boolean(rootAccent) && Boolean(rootHighlight);
}""")
```

---

## 7. Automated Anti-Vibecode CLI & Build Gate

Run all three verification commands and resolve every error before handoff:

```bash
npx uikits-md check blitz --dir .
npx tsc --noEmit
npm run build
```
