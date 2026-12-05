# CHECKLIST.md — Meridian — Enterprise Ops Pre-Flight Verification Gate (v2.2.0)

Complete every verification item below before declaring any `uikit-meridian` interface ready for release.

---

## 1. Tokens, Dual-Mode Polarity & `2px` Sharp Geometry (`DESIGN.md`)
- [ ] `Inter` (`--font-inter`) and `IBM_Plex_Mono` (`--font-ibm-plex-mono`) loaded via `next/font/google`, attached to `<html>`, with `.mr-root` applied on `<body>`.
- [ ] `tokens.css` and `tokens/tailwind.css` imported immediately after `@import "tailwindcss";` in `src/app/globals.css`.
- [ ] Every surface, ink, hairline, badge, button, and chart uses semantic CSS custom properties (`var(--background)`, `var(--app-bg)`, `var(--surface)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--primary-foreground)`, `var(--highlight)`, `var(--destructive)`, `var(--border)`, `var(--chart-1)`..`var(--chart-5)`) with zero hardcoded `#hex` utilities in JSX templates.
- [ ] Dark default (`:root` / `[data-theme="dark"]` / `.dark`) renders carbon `#0b0d10` / `#13171d` / `#eef2f6` / `#f5b700` (`#0b0d10` ink), and `[data-theme="light"]` / `.light` switches cleanly to daylight `#f4f6f8` / `#ffffff` / `#0f1419` / `#b45309` (`#ffffff` ink).
- [ ] Zero white text on `#f5b700` Signal Amber or `#4da6ff` Ice Blue.
- [ ] Precision sharp geometry enforced (`0px` split seams, `2px` / `0.125rem` panels/buttons/inputs/badges, `4px` max overlay cap) with zero banned classes (`rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `shadow-xl`, `shadow-2xl`, `bg-slate-900`, `bg-zinc-950`, generic indigo/purple/pink gradients).
- [ ] Section eyebrows use `.mr-eyebrow` (`IBM Plex Mono`, uppercase, decimal indices `/0.1`, `/0.2`, `/0.3`), and all counters, latencies, timestamps, and IDs use `font-mono tabular-nums`.

## 2. Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] Below-the-fold sections wrap in `<ScrollReveal delayMs={...}>` with `45ms`–`60ms` grid stagger, immediate viewport check on mount, passive scroll fallback, and **zero** `.mr-reveal` elements stranded at `opacity: 0`.
- [ ] Horizontal `overflow-x-auto` tracks wrap the outer track container (never individual off-screen right cards).
- [ ] Signature animations verified visually: `.mr-scan-stage` sweep, `.mr-node-pulse` topology beacons, `.mr-panel-snap` modal entrance, `.mr-beacon-blink` severity dots, and `.mr-drawer-slide` drawer motion.
- [ ] Ambient animations pause automatically when marked `data-offscreen="true"`.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` keep all content immediately visible and static.

## 3. Interactive Controls, Keyboard & App States (`APP_PATTERNS.md`, `ACCESSIBILITY.md`)
- [ ] `<OperationsShell>`, `<OntologyGraphPanel>`, `<TelemetryIncidentTable>`, and `<CommandPalette>` connect all controls to observable state.
- [ ] Skip link (`<a href="#main-content">Skip to content</a>`) is the first focusable element on every route; active nav links set `aria-current="page"`.
- [ ] Keyboard map verified: `Cmd/Ctrl+K` opens `<CommandPalette>`, `ArrowUp`/`ArrowDown`/`Enter` navigates and runs items, Arrow keys traverse ontology nodes, nested `Escape` closes only the topmost overlay, and mobile drawers trap and restore focus.
- [ ] Saved Settings (theme polarity, table density, alert threshold) visibly propagate to target screens.
- [ ] Styled **Loading Skeleton** (`.mr-skeleton`), **Empty State** (with filter reset CTA), **Error Banner** (`var(--destructive)` + `Retry`), and **Toast** (`role="status"`) ship for async views.
- [ ] `:focus-visible` (`2px solid var(--focus-ring)`) and `@media (forced-colors: active)` verified cleanly.

## 4. Media, Icons, Responsiveness & Brand Safety (`ASSETS.md`, `DATA_VIZ.md`, `NOTICE.md`)
- [ ] Icons import exclusively from `@phosphor-icons/react` (`aria-hidden="true"` on decorative icons).
- [ ] Zero third-party trademarks, competitor names, external design-analysis attribution links, stock placeholder image domains, or empty media text blocks anywhere in code or docs.
- [ ] `<Sparkline>` carries `role="img"` + descriptive `aria-label`, and `<OntologyGraphPanel>` includes a visually hidden `<table className="sr-only">` summary.
- [ ] Verified at desktop (`1440×900`) and mobile (`390×844`) with zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).

---

## 5. Automated Verification Commands

Run all three gates before handoff:

```bash
npx uikits-md check meridian --dir .
npx tsc --noEmit
npm run build
```

---

## 6. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Meridian — Enterprise Ops** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`meridian layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

    // Scroll top-to-bottom so below-the-fold ScrollReveal nodes trigger
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 360) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 40));
      }
      window.scrollTo(0, 0);
    });

    const audit = await page.evaluate(() => {
      const style = getComputedStyle(document.documentElement);
      const requiredTokens = [
        "--background", "--surface", "--surface-muted", "--foreground",
        "--primary", "--border", "--border-strong", "--focus-ring",
        "--success", "--warning",
      ];
      const missingTokens = requiredTokens.filter((t) => !style.getPropertyValue(t).trim());
      const brokenImages = Array.from(document.querySelectorAll("img"))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute("src") || "(missing src)");
      const stuckReveals = Array.from(document.querySelectorAll(".mr-reveal"))
        .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length;
      const horizontalOverflow = document.documentElement.scrollWidth > window.innerWidth;
      return { missingTokens, brokenImages, stuckReveals, horizontalOverflow };
    });

    expect(audit.missingTokens).toEqual([]);
    expect(audit.brokenImages).toEqual([]);
    expect(audit.stuckReveals).toBe(0);
    expect(audit.horizontalOverflow).toBe(false);

    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(axe.violations).toEqual([]);
  });
}

test("meridian honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".mr-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
