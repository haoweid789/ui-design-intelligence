# CHECKLIST.md — Relay Pre-Completion Anti-Vibecode Gate (v2.2.0)

Run every verification gate below before declaring any `uikit-relay` implementation complete.

---

## 1. Visual Tokens, Dual-Mode Semantic Variables & Rounded Grammar (`DESIGN.md`)
- [ ] `Inter` (`--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded via `next/font/google`, attached to `<html>`, and `.rl-root` applied to `<body>`.
- [ ] `tokens.css` (and `tokens/tailwind.css` where used) imported cleanly after `@import "tailwindcss";` with zero missing custom properties.
- [ ] Every card, chat bubble, escalation header, status pill, input, and chart binds strictly to semantic CSS variables (`var(--background)`, `var(--app-bg)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--rl-surface-navy)`, `var(--rl-blue-tint)`, `var(--border)`, `var(--chart-1)`..`var(--chart-5)`) with zero hardcoded `#hex` utilities in non-canvas React UI.
- [ ] Toggling `[data-theme="dark"]` / `.dark` switches cleanly to Midnight Dark (`#0b1120` / `#131b2e` / `#f1f5f9` / `#3b82f6` / `#34d399`) and toggling `[data-theme="light"]` / `.light` restores crisp Light mode (`#ffffff` / `#fcfcfd` / `#242f47` / `#0d66e9` / `#22c55e`).
- [ ] Rounded utility geometry (`--radius: 0.5rem` controls, `--radius-card: 0.75rem` cards, `--radius-pill: 9999px` workflow pills) enforced cleanly with zero `rounded-3xl`, `shadow-xl`, `bg-zinc-950`, or `bg-neutral-950` classes (`lint.json`).
- [ ] Every ticket ID (`#RLY-2041`), SLA countdown, confidence percentage (`96%`), and KPI metric renders in `font-mono tabular-nums`.

## 2. Automatic Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] Customer and AI/agent chat bubbles animate directionally via `.rl-msg-left` and `.rl-msg-right` (`message-stream-in`) with zero `filter: blur()` lag.
- [ ] Workflow macro pills and `<StatusBadge />` mount with `.rl-pill-pop` (`workflow-pill-pop`), mobile/detail drawers animate via `.rl-drawer-slide` (`copilot-drawer-slide`), and knowledge source rows lift softly via `.rl-source-card` (`source-card-lift`).
- [ ] Below-the-fold sections and capability grids wrap in `<ScrollReveal delayMs={...}>` with `45ms`–`75ms` stagger, and **zero** elements remain stuck at `opacity: 0` after scrolling top-to-bottom.
- [ ] Horizontal `overflow-x-auto` rails wrap the outer track in `<ScrollReveal>` (never individual off-screen right cards).
- [ ] Looping `.rl-typing-dot` (`typing-dot-pulse`) and `.rl-skeleton` indicators pause automatically under `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` keep all content immediately visible and static.

## 3. Full App UI, Keyboard & Interactive States (`APP_PATTERNS.md`)
- [ ] All console views (`<ChatbotInboxShell />`, `<CommandPalette />`, KPI strip, filterable ticket table + pagination, reply composer + validation, modals/drawers, auth screens, settings, 3-pane workspace) follow Relay grammar.
- [ ] Interactive copilot and grounding controls work end-to-end: inserting macro pills, submitting live replies, toggling `Resolved` (`aria-pressed`), sliding `Min Confidence` (`50%`–`95%`), clicking `Re-index`, and propagating saved Settings to target views.
- [ ] Keyboard navigation verified: `⌘K` / `Ctrl+K` opens `<CommandPalette />` with `↑`/`↓`/`Enter`/`Esc`, mobile drawer traps `Tab` focus and restores focus on close, and nested `Escape` closes only the topmost overlay.
- [ ] Styled **Loading Skeleton** (`.rl-skeleton`), **Empty State** (`"Inbox zero"` + reset CTA), **Error Banner** (`var(--rl-danger-bg)` + `Retry`), and **Toast** (`role="status"`) ship for async views.

## 4. Mandatory Media, SVG Marks, Responsiveness & Core Web Vitals (`ASSETS.md`)
- [ ] Every hero visual, spot illustration, feature graphic, and customer avatar renders a verified local `<img>` (`/media/relay-*.webp` or `/generated/relay-*.webp`) with `complete === true && naturalWidth > 0`, explicit `width`/`height`, `fetchPriority="high"` for LCP hero media, and `loading="lazy" decoding="async"` below the fold.
- [ ] Zero OAuth/SSO buttons fall back to single text letters or raw emojis; all UI icons import exclusively from `@phosphor-icons/react`.
- [ ] Zero CSS gradient rectangles masquerade as missing artwork, and zero HTTP 404 asset requests appear in network logs.
- [ ] Verified on desktop (`1440×900`) and mobile (`390×844`) with zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).

## 5. Brand-Safety, Data-Viz & Accessibility Gate (`ACCESSIBILITY.md`, `DATA_VIZ.md`, `NOTICE.md`)
- [ ] Every page (including standalone marketing pages without `<ChatbotInboxShell />`) renders `<a href="#main-content">` as the first focusable element targeting `<main id="main-content">`.
- [ ] Zero third-party trademarks, company names, or borrowed product copy appear in shipped UI, fixtures, or docs (`NOTICE.md`).
- [ ] Every message bubble pairs color with explicit `CUSTOMER` / `AI` / `AGENT` headers; `<Sparkline />` sets `role="img"` + `aria-label`; multi-series charts include `<table className="sr-only">` summaries.
- [ ] `:focus-visible` outlines (`2px solid var(--focus-ring)`) and `@media (forced-colors: active)` verified across Light and Dark modes.

---

## 6. Automated Playwright Verification Snippet

Run this verification assertion against your running build at both `1440×900` and `390×844`:

```python
# Assert 0 broken images, 0 stuck reveal elements, 0 horizontal overflow, and valid Relay semantic tokens
assert page.evaluate("""() => {
  const broken = Array.from(document.querySelectorAll('img')).filter(
    (img) => !img.complete || img.naturalWidth === 0
  );
  const stuck = Array.from(document.querySelectorAll('.rl-reveal')).filter(
    (el) => parseFloat(getComputedStyle(el).opacity) === 0
  );
  const overflow = document.documentElement.scrollWidth > window.innerWidth;
  const rootBg = getComputedStyle(document.documentElement).getPropertyValue('--background').trim();
  const rootPrimary = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
  const rootNavy = getComputedStyle(document.documentElement).getPropertyValue('--rl-surface-navy').trim();
  return broken.length === 0 && stuck.length === 0 && !overflow && Boolean(rootBg) && Boolean(rootPrimary) && Boolean(rootNavy);
}""")
```

---

## 7. Automated Anti-Vibecode CLI & Build Gate

Run all three verification commands and resolve every error before handoff:

```bash
npx uikits-md check relay --dir .
npx tsc --noEmit
npm run build
```
