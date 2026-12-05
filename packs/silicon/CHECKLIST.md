# CHECKLIST.md — Silicon Pre-Flight Verification Gate (v2.2.0)

Verify every item before marking a `uikit-silicon` build or pull request complete:

## 1. Tokens, Fonts & Geometry
- [ ] `Barlow_Condensed` (`weight: ["500", "600", "700", "800"]`), `Inter`, and `JetBrains_Mono` loaded via `next/font/google` and attached to root container.
- [ ] `tokens.css` imported with both dark carbon default (`:root, [data-theme="dark"], .dark`) and light paper (`[data-theme="light"], .light`) scopes intact.
- [ ] Sharp `0px–2px` geometry (`--radius: 0.125rem`) applied consistently; zero `rounded-lg` / `rounded-xl` / `rounded-2xl` / `rounded-3xl` / `shadow-xl`.
- [ ] Zero hardcoded `#hex` utilities in reusable templates (`templates/*.tsx`).

## 2. Contrast & Accessibility
- [ ] `#76b900` kinetic lime fills ALWAYS pair with `#0a0c0a` dark ink (`8.6:1` AAA); NEVER white text on `#76b900`.
- [ ] Light-mode `#4d7c0f` primary fills pair with `#ffffff` ink (`5.1:1` AA).
- [ ] Skip-to-content link is the first focusable element on the page.
- [ ] All custom dropdowns (`SiliconSelect`), inspector drawers, and `⌘K` Command Palette handle `Escape` cleanly without colliding with outer panels, and restore focus on close.
- [ ] Every `<img>` has a descriptive `alt` attribute and every benchmark chart exposes a `<table className="sr-only">` summary.

## 3. Media, Motion & Craft
- [ ] Hero hardware visual embeds `/images/hero-gpu.webp` with `fetchPriority="high"`, locked `aspect-ratio`, and calibrated dark scrim (`CLS === 0`).
- [ ] All five motion primitives (`benchmark-bar-surge`, `lime-edge-scan`, `metric-counter-snap`, `rack-tile-rise`, `tab-block-shift`) implemented with `@media (prefers-reduced-motion: reduce)`, `[data-offscreen="true"]` pause, and `@media (scripting: none)` safety.
- [ ] All icons imported exclusively from `@phosphor-icons/react`.
- [ ] All large numbers formatted with `.toLocaleString("en-US")` in `font-mono tabular-nums`.

## 4. Brand Safety & Automated Gates
- [ ] Zero third-party semiconductor trademarks, borrowed benchmarks, or external stock placeholder URLs anywhere in code or docs.
- [ ] `npx uikits-md check silicon --dir .` returns `0` errors.
- [ ] TypeScript (`tsc --noEmit`) and ESLint report `0` errors.
- [ ] Verified clean zero-overflow layout at `390px`, `768px`, and `1440px`.

---

## 5. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Silicon — GPU Compute** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`silicon layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".si-reveal"))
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

test("silicon honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".si-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
