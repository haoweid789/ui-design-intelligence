# CHECKLIST.md — Cipher Pre-Completion Anti-Vibecode Gate (v2.2.0)

Run every binary verification check below before declaring any `uikit-cipher` implementation complete.

---

## 1. Visual Tokens, Dual-Mode Semantic Variables & Geometry (`DESIGN.md`)
- [ ] `Inter` (`--font-inter`), `Newsreader` (`--font-newsreader`), and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded via `next/font/google`, attached to `<html>`, with `.cp-root` OpenType stylistic sets (`"ss01", "ss04", "ss05", "ss11"`) on `<body>`.
- [ ] `tokens.css` and `tokens/tailwind.css` imported immediately after `@import "tailwindcss";` with zero missing custom properties.
- [ ] Every layout surface, card, code pane, text color, border, badge, and chart binds strictly to semantic CSS variables (`var(--background)`, `var(--app-bg)`, `var(--cp-surface-deep)`, `var(--card)`, `var(--surface)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--accent)`, `var(--border)`, `var(--success)`, `var(--warning)`, `var(--destructive)`, `var(--chart-1)`..`var(--chart-5)`) with zero hardcoded `#hex` or Tailwind built-in color classes (`emerald-*`, `red-*`, `bg-slate-900`) in shared UI templates.
- [ ] Dark default (`:root`, `[data-theme="dark"]`, `.dark`) anchors on `#000000` / `#0a0a0c` / `#141517` / `#f0f0f0` / `#38bdf8`, and Light override (`[data-theme="light"]`, `.light`) flips cleanly to `#fafafa` / `#f4f4f5` / `#ffffff` / `#09090b` / `#0284c7` with zero dark leaks.
- [ ] Engineered radius ladder (`--radius: 0.5rem`, `--radius-sm: 0.375rem`, `--radius-lg: 0.75rem`) enforced with zero `rounded-3xl` and zero rainbow/purple vibecode gradients.
- [ ] Editorial `Newsreader` serif headlines (`-0.96px` H1, `-0.05em` H2) and `font-mono tabular-nums` HTTP statuses, latencies, webhook IDs, and KPI deltas verified.

## 2. Compositor-Only Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] Below-the-fold sections and sibling cards wrap in `<ScrollReveal delayMs={...}>` with `45ms`–`80ms` stagger, and **zero** `.cp-reveal` elements remain stuck at `opacity: 0` after scrolling top-to-bottom.
- [ ] Horizontal `overflow-x-auto` tracks wrap the outer container in `<ScrollReveal>` (never individual off-screen right cards).
- [ ] Webhook JSON payload drawers animate smoothly via `.cp-accordion-body[data-open="true"]` (`260ms var(--ease-panel)`).
- [ ] Ambient `.cp-sheen-sweep`, `.cp-live-dot`, and `.cp-skeleton` loops pause under `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` keep all content immediately visible and static.

## 3. Full App UI, Interactivity & Keyboard State (`APP_PATTERNS.md`)
- [ ] `<SdkEmailTester />` switches `Node`, `Go`, and `cURL`, reflects recipient edits live in the snippet, copies with `"Copied"` feedback, and dispatches live `200 OK` latency responses.
- [ ] `<WebhookDeliveryTable />` filters `all` / `2xx` / `errors`, expands signed `POST` JSON payloads, updates status to `HTTP 200` on `"Replay"`, and offers empty-filter reset recovery.
- [ ] `<CommandPalette />` binds `⌘K` / `Ctrl+K` with `ArrowUp`/`ArrowDown`/`Enter` execution and isolated `Escape` dismissal; `<ApiConsoleShell />` mobile drawer traps focus, locks body scroll, closes on `Escape`, and restores focus to the trigger button.
- [ ] Saved Settings (sending domain, region, theme) visibly update target console screens; styled **Loading Skeleton** (`.cp-skeleton`), **Empty State**, **Error Banner** (`Retry`), and **Toast** (`role="status"`) exist on data views.

## 4. Media Integrity, Icons, Responsiveness & Core Web Vitals (`ASSETS.md`)
- [ ] Every studio/editorial/avatar slot renders a verified local `<img>` (`/media/cipher-*.webp` or `/generated/cipher-*.webp`) with `complete === true && naturalWidth > 0`, explicit dimensions, `fetchPriority="high"` for LCP hero visuals, and `loading="lazy" decoding="async"` below fold.
- [ ] All UI icons import exclusively from `@phosphor-icons/react` (zero ASCII controls or mixed icon packs); OAuth/SSO buttons use multi-path `<svg>` marks.
- [ ] Tested on desktop (`1440×900`) and mobile (`390×844`) with zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).

## 5. Accessibility, Telemetry & Brand Safety (`ACCESSIBILITY.md`, `DATA_VIZ.md`, `NOTICE.md`)
- [ ] Every page (including standalone landing pages) renders a keyboard-first `<a href="#main-content">` skip link and `<main id="main-content">`.
- [ ] Active navigation tabs expose `aria-current="page"`; `<Sparkline />` sets `role="img"` + descriptive `aria-label`; `:focus-visible` (`2px solid var(--focus-ring)`) and `@media (forced-colors: active)` verified.
- [ ] Zero third-party trademarks or brand assets appear anywhere in code, fixtures, or docs (`cipher-sdk`, `api.example.com`, `dev@example.com`, `cph_live_99a1...` only).

---

## 6. Automated Playwright Verification Snippet

Run this verification script against the live preview at both `1440×900` and `390×844`:

```python
# Assert 0 broken images, 0 stuck .cp-reveal nodes, 0 horizontal overflow, and active semantic tokens
assert page.evaluate("""() => {
  const broken = Array.from(document.querySelectorAll('img')).filter(
    (img) => !img.complete || img.naturalWidth === 0
  );
  const stuck = Array.from(document.querySelectorAll('.cp-reveal')).filter(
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

Run all three verification commands and resolve every issue before handoff:

```bash
npx uikits-md check cipher --dir .
npx tsc --noEmit
npm run build
```
