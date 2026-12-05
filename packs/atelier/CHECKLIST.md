# CHECKLIST.md — Atelier Pre-Flight Anti-Vibecode Gate (v2.2.0)

Complete every verification gate below before shipping any storefront, lookbook, or clienteling interface built with `uikit-atelier`.

---

## 1. Tokens, 0px Geometry & Dual-Mode Parity (`DESIGN.md`)
- [ ] `Inter` (`--font-inter`), `JetBrains_Mono` (`--font-jetbrains-mono`), and `Cormorant_Garamond` (`--font-cormorant-garamond`) loaded via `next/font/google`, attached to `<html>`, with `.at-root` applied on `<body>`.
- [ ] `tokens.css` and `tokens/tailwind.css` imported immediately after `@import "tailwindcss";` in `src/app/globals.css`.
- [ ] Every container, button, packshot tile, underline input, drawer, badge, and finish swatch enforces `0px` razor-sharp corners (`rounded-none` / `var(--radius)`) with zero banned classes from `lint.json`.
- [ ] Every template uses 100% semantic CSS custom properties (`var(--background)`, `var(--surface)`, `var(--at-packshot)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--primary-foreground)`, `var(--highlight)`, `var(--at-underline)`, `var(--border)`) with zero hardcoded `#hex` utilities in JSX.
- [ ] Toggling `[data-theme="dark"]` / `.dark` switches cleanly to Gallery Night (`#0a0a0a` canvas, `#141413` packshot plinth, `#f8f7f5` ink, `#f8f7f5` inverted primary CTA with `#0a0a0a` label), and `[data-theme="light"]` / `.light` restores `#ffffff` / `#f8f7f5` / `#0a0a0a`.
- [ ] Editorial titles use `Cormorant Garamond` (`.at-editorial-title`), navigation and catalog metadata use `11px` uppercase `0.12em`-tracked `Inter` (`.at-micro-label`), and prices/SKUs/editions use `JetBrains Mono` `tabular-nums`.

## 2. Five-Profile Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] Below-the-fold sections and packshot rows wrap in `<ScrollReveal delayMs={...}>` with `60ms` column stagger, immediate mount viewport check, passive scroll fallback, and **zero** elements left at `opacity: 0` after scrolling top-to-bottom.
- [ ] Horizontal lookbook tracks (`overflow-x-auto`) wrap the outer container in `<ScrollReveal>` rather than individual offscreen cards.
- [ ] Packshot tiles implement contained `packshot-subtle-zoom` (`.at-packshot-media` `scale(1.035)` over `700ms`), links draw `1px` hairlines (`.at-hairline-link`), and `<SlideOverBagDrawer />` enters via `drawer-silk-slide` (`380ms`).
- [ ] Ambient `.at-skeleton-plinth` pulses pause automatically under `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` keep all content immediately visible and calm.

## 3. Storefront Controls, Keyboard & Four-State Completeness (`APP_PATTERNS.md`)
- [ ] `<MaisonStorefrontShell />`, `<LookbookPackshotGrid />`, `<SlideOverBagDrawer />`, and `<CommandPalette />` deliver observable, stateful behavior end-to-end.
- [ ] Underline-only forms (`.at-input-underline`) validate inline using `var(--destructive)` and show clear recovery messaging; saved preferences propagate live to storefront views.
- [ ] Keyboard map verified: `Tab` reaches `<a href="#main-content">Skip to content</a>` first, `⌘K`/`Ctrl+K` opens `<CommandPalette />`, `ArrowUp`/`ArrowDown`/`Enter` operate commands, and nested `Escape` closes only the topmost overlay while restoring focus to its trigger.
- [ ] Styled **Loading Skeleton** (`.at-skeleton-plinth`), **Empty State**, **Error Banner** (`Retry`), and **Status Toast** (`role="status"`) ship for async/data views.

## 4. Media, Icons, Contrast & Brand Safety (`ASSETS.md`, `ACCESSIBILITY.md`, `NOTICE.md`)
- [ ] All UI icons import exclusively from `@phosphor-icons/react` (`aria-hidden="true"` on decorative icons); zero raw emojis or mixed icon libraries.
- [ ] Every raster `<img>` loads from verified local paths (`complete === true && naturalWidth > 0`) with explicit aspect ratios (`aspect-[4/5]`); zero external placeholder image hosts or broken media requests.
- [ ] Small bronze text uses `--at-highlight-ink` (`>= 5.84:1` AA) and `--highlight` (`#8a7967`, `4.19:1`) is restricted to large typography, icons, and UI indicators; `@media (forced-colors: active)` verified.
- [ ] Zero third-party luxury, hardware, athletic, or SaaS trademarks appear anywhere in code, copy, or metadata.
- [ ] Zero horizontal overflow at both `1440×900` desktop and `390×844` mobile viewports.

---

## 5. Automated Verification Commands

```bash
npx uikits-md check atelier --dir .
npx tsc --noEmit
npm run build
```

---

## 6. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Atelier — Luxury Gallery** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`atelier layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".at-reveal"))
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

test("atelier honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".at-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
