# CHECKLIST.md — Canvas — Multiplayer Studio Pre-Completion Gate (v2.2.0)

Run every verification gate below before declaring any `uikit-canvas` page, preview, or workspace complete.

---

## 1. Visual Tokens, Dual-Mode Semantic Variables & Studio Grammar (`DESIGN.md`)
- [ ] `Inter` (`weight: ["400", "500", "600"]`, `--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded via `next/font/google`, attached to `<html>`, with `.cv-root` (`"kern" 1`) applied on `<body>`.
- [ ] `tokens.css` and `tokens/tailwind.css` imported immediately after `@import "tailwindcss";` with zero missing custom properties.
- [ ] Every UI surface, card, panel, text color, border, badge, and chart binds strictly to semantic CSS variables (`var(--background)`, `var(--app-bg)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--border)`, `var(--accent)`, `var(--highlight)`, `var(--chart-1)`..`var(--chart-5)`) with zero hardcoded `#hex` utilities or redundant `#hex` fallbacks in non-canvas React templates.
- [ ] Toggling `[data-theme="dark"]` / `.dark` switches cleanly to Graphite Studio Dark (`#1e1e1e` / `#181818` / `#252526` / `#2c2c2c` / `#ffffff`) and `[data-theme="light"]` / `.light` restores Crisp White Studio (`#ffffff` / `#fafafa` / `#f5f5f5` / `#111111`).
- [ ] Weight `400` `-0.02em` optical display discipline preserved on hero headings (zero `font-extrabold` / `font-black`), paired with `14px` `+0.5px`-tracked eyebrows and `font-mono tabular-nums` coordinates (`W × H`, `gap`, `radius`).
- [ ] Artboard framing uses `--cv-inset-frame` (`inset 0 0 0 1px`) and `--cv-shadow-stage` (`0 24px 70px`), and zero banned classes from `lint.json` (`rounded-3xl`, `bg-slate-900`, `bg-zinc-950`, indigo/purple cyber gradients) appear.

## 2. Automatic Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] Below-the-fold sections and artboard grids wrap in `<ScrollReveal delayMs={...}>` using compositor-only `.cv-reveal` (zero `filter: blur()`), and **zero** elements remain stuck at `opacity: 0` after scrolling top-to-bottom.
- [ ] Horizontal `overflow-x-auto` artboard tracks wrap the outer track in `<ScrollReveal>` (never individual off-screen right cards).
- [ ] Collaborator cursor float (`.cv-cursor-float`, `.cv-cursor-float-delayed`), selection marquee (`.cv-selection-march`), and loading shimmer (`.cv-skeleton-shimmer`) pause automatically when `[data-offscreen="true"]` is set.
- [ ] `⌘K` `<CommandPalette />` and mobile navigation drawer animate in smoothly with `.cv-prompt-pop`.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` keep all content immediately visible and static.

## 3. Full App UI, Studio Controls & Keyboard Discipline (`APP_PATTERNS.md`)
- [ ] `<MultiplayerStage />` switches active tools (`Move`, `Frame`, `Pen`, `Comment`), artboard presets, and corner radius live with `tabular-nums` coordinate readouts.
- [ ] `<TokenInspectorPanel />` switches Row/Column Auto-Layout direction, updates Item Gap & Corner Radius sliders, and applies semantic fill-token swatches (`--accent`, `--highlight`, `--success`, `--destructive`).
- [ ] `⌘K` / `Ctrl+K` opens `<CommandPalette />` with `ArrowUp`/`ArrowDown` highlight, `Enter` execution, and `Escape` close; nested `Escape` closes only the topmost overlay.
- [ ] Mobile navigation drawer inside `<StudioCanvasShell />` exposes `role="dialog" aria-modal="true"`, locks scroll, closes on `Escape`, and restores focus to the toggle button; active tabs expose `aria-current="page"`.
- [ ] Saved Settings preferences propagate live to target workspace views, and every data surface implements **Loading** (`.cv-skeleton-shimmer`), **Empty** (`"No layers on page"` + `+ New Frame`), **Error** (`var(--destructive)` + `Retry`), and **Toast** (`role="status"`).

## 4. Media, Icons, Responsiveness & Core Web Vitals (`ASSETS.md`)
- [ ] Every raster visual loads a verified local `<img>` from `/media/canvas-*.webp` or `/generated/canvas-*.webp` (`complete === true && naturalWidth > 0`) with explicit dimensions, `fetchPriority="high"` for LCP media, and `loading="lazy" decoding="async"` below the fold.
- [ ] All UI and vector tool icons import exclusively from `@phosphor-icons/react` (zero ASCII arrows or single-letter OAuth buttons).
- [ ] Verified at desktop (`1440×900`) and mobile (`390×844`) with zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).

## 5. Brand-Safety, Data-Viz & Accessibility Gate (`ACCESSIBILITY.md`, `DATA_VIZ.md`, `NOTICE.md`)
- [ ] Every route (including standalone marketing pages) exposes `<a href="#main-content">` as its first focusable control and targets `<main id="main-content">`.
- [ ] Zero third-party trademarks, company names, or borrowed product proof points exist in copy, fixtures, or docs (`Canvas`, `Northstar`, `Meridian`, `example.com`).
- [ ] Range sliders and swatch buttons expose accessible labels (`aria-label`, `aria-pressed`), `<Sparkline />` sets `role="img"` + `aria-label`, and `:focus-visible` + `@media (forced-colors: active)` render clear focus indicators.

---

## 6. Automated Playwright Verification Snippet

Run this check against the live build at both `1440×900` and `390×844`:

```python
# Assert 0 broken images, 0 stuck reveal nodes, 0 horizontal overflow, and active semantic tokens
assert page.evaluate("""() => {
  const broken = Array.from(document.querySelectorAll('img')).filter(
    (img) => !img.complete || img.naturalWidth === 0
  );
  const stuck = Array.from(document.querySelectorAll('.cv-reveal')).filter(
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
npx uikits-md check canvas --dir .
npx tsc --noEmit
npm run build
```
