# CHECKLIST.md — Strata Pre-Completion Anti-Vibecode Gate (v2.2.0)

Run every verification gate below before declaring any `uikit-strata` page, preview, or database studio complete.

---

## 1. Visual Tokens, Dual-Mode Semantic Variables & Studio Geometry (`DESIGN.md`)
- [ ] `Manrope` (`--font-manrope`), `Inter` (`--font-inter`), and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded via `next/font/google` and attached to `<html>`, with `.st-db-root` on `<body>`.
- [ ] `tokens.css` and `tokens/tailwind.css` imported cleanly after `@import "tailwindcss";` with zero unresolved CSS variables.
- [ ] Every layout canvas, card, toolbar, popover, badge, input, SQL block, and sparkline uses semantic CSS variables (`var(--background)`, `var(--app-bg)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--primary-foreground)`, `var(--border)`, `var(--st-code-bg)`, `var(--chart-1)`..`var(--chart-5)`) with zero hardcoded `#hex` utilities in non-canvas React UI.
- [ ] Toggling `[data-theme="dark"]` / `.dark` switches cleanly to Obsidian Dark Studio (`#121212` / `#1c1c1c` / `#ededed` / `#3ecf8e` with `#091811` button ink) and `[data-theme="light"]` / `.light` restores Light Studio (`#fcfcfc` / `#f4f5f4` / `#171717` / `#168053` with `#ffffff` button ink).
- [ ] Contrast-safe emerald rule honored everywhere: never place `#ffffff` text on bright `#3ecf8e`.
- [ ] Rounded studio geometry (`--radius: 0.5rem`, `6px` controls, `10.67px` schema/bento cards, `15px` showcase containers) and `--st-inset-hairline` applied cleanly with zero banned classes from `lint.json` (`rounded-3xl`, `blur-3xl`, `bg-slate-900`, `bg-indigo-950`, purple/indigo gradients).
- [ ] Every SQL query, schema identifier, row count, latency figure, UUID, and KPI uses `font-mono tabular-nums`.

## 2. Compositor Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] Below-the-fold sections and bento cards wrap in `<ScrollReveal delayMs={...}>` (`.st-db-reveal`, `420ms` `--ease-expo`, zero `filter: blur()`) with **zero** elements left stuck at `opacity: 0` after scrolling top-to-bottom.
- [ ] Horizontal `overflow-x-auto` card rails wrap the **outer rail** in `<ScrollReveal>` (never individual off-screen right cards).
- [ ] Interactive SQL execution triggers `.st-query-sweep` (`@keyframes stSweep`); live cluster status uses `.st-emerald-pulse` (`@keyframes stEmeraldPulse`); loading tables use `.st-skeleton-shimmer` (`@keyframes stSkeletonPulse`).
- [ ] Expandable schema details and FAQs animate smoothly via `.st-accordion-body[data-open="true"]`.
- [ ] Ambient animations pause automatically inside `[data-offscreen="true"]`, and `@media (prefers-reduced-motion: reduce)` plus `@media (scripting: none)` keep all content immediately visible and static.

## 3. Full Studio App UI, SQL/RLS Interactivity & Keyboard Wiring (`APP_PATTERNS.md`)
- [ ] `<SqlSchemaExplorer />` supports switching Postgres tables (`public.users`, `public.projects`, `public.api_keys`), toggling **Rows ↔ Schema**, editing SQL, and running queries with live execution timing.
- [ ] `<RlsPolicyMatrix />` toggles Postgres roles (`authenticated`, `anon`, `service_role`), CRUD operations (`SELECT`, `INSERT`, `UPDATE`, `DELETE`), and ownership guards (`auth.uid() = owner_id`) while updating valid `CREATE POLICY` DDL and copying to clipboard (`"Copied"` for `1.8s`).
- [ ] Keyboard controls verified: `⌘K` / `Ctrl+K` opens `<CommandPalette />`, `ArrowUp`/`ArrowDown`/`Enter` selects actions, nested `Escape` closes only the topmost overlay, and mobile drawers in `<DatabaseStudioShell />` trap focus and restore focus on close.
- [ ] Saved Settings (project slug, region, pool limit, theme) visibly propagate to target screens and breadcrumbs.
- [ ] Styled **Loading Skeleton** (`.st-skeleton-shimmer`), **Empty State** (`"No rows match query"` + CTA), **Error Banner** (`var(--destructive)` + `Retry`), and **Toast** (`role="status"`) exist for async views.

## 4. Mandatory Real Media, Phosphor Icons, Responsiveness & Core Web Vitals (`ASSETS.md`)
- [ ] Every raster visual slot renders a verified local `<img>` (`/media/strata-*.webp` or `/generated/strata-*.webp`) with `complete === true && naturalWidth > 0`, explicit width/height, `fetchPriority="high"` for hero LCP media, and `loading="lazy" decoding="async"` below the fold.
- [ ] All UI icons (`12px`–`24px`) import exclusively from `@phosphor-icons/react`; OAuth/SDK marks use crisp multi-path `<svg>` logos—zero ASCII glyphs, raw emojis, or single-letter boxes.
- [ ] Tested on desktop (`1440×900`) and mobile (`390×844`) with zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`) and zero HTTP 404 console errors.

## 5. Brand-Safety, Data-Viz & Accessibility Gate (`ACCESSIBILITY.md`, `DATA_VIZ.md`, `NOTICE.md`)
- [ ] Universal skip link (`<a href="#main-content">Skip to content</a>`) is the first focusable element on every route targeting `<main id="main-content">`, and active studio nav items set `aria-current="page"`.
- [ ] Zero third-party trademarks, vendor names, or borrowed proof points appear in shipped code, seed fixtures, or docs (`NOTICE.md`); sample entities use `Strata`, `prod-postgres-01`, `public.projects`, and `example.com`.
- [ ] `<Sparkline />` sets `role="img"` + descriptive `aria-label`; SQL/schema tables use `<th scope="col">` headers; `:focus-visible` (`2px solid var(--focus-ring)`) and `@media (forced-colors: active)` verified.

---

## 6. Automated Playwright Verification Snippet

Run this assertion against your running build at both `1440×900` and `390×844`:

```python
# Assert 0 broken images, 0 stuck scroll-reveal elements, 0 horizontal overflow, and active Strata tokens
assert page.evaluate("""() => {
  const broken = Array.from(document.querySelectorAll('img')).filter(
    (img) => !img.complete || img.naturalWidth === 0
  );
  const stuck = Array.from(document.querySelectorAll('.st-db-reveal')).filter(
    (el) => parseFloat(getComputedStyle(el).opacity) === 0
  );
  const overflow = document.documentElement.scrollWidth > window.innerWidth;
  const rootBg = getComputedStyle(document.documentElement).getPropertyValue('--background').trim();
  const rootPrimary = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
  return broken.length === 0 && stuck.length === 0 && !overflow && Boolean(rootBg) && Boolean(rootPrimary);
}""")
```

---

## 7. Automated Anti-Vibecode CLI & Build Gate

Run all three verification commands and resolve every error before handoff:

```bash
npx uikits-md check strata --dir .
npx tsc --noEmit
npm run build
```
