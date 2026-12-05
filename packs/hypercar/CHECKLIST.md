# CHECKLIST.md — Hypercar — Bespoke Cathedral (v2.2.0)

Complete every verification item before shipping a build using `uikit-hypercar`:

- [ ] **Fonts Loaded**: `Barlow Condensed` (weights 400–800), `Inter`, and `JetBrains Mono` loaded via `next/font/google` with CSS variables attached to `<html>`.
- [ ] **Dual-Mode Tokens Active**: `tokens.css` and `tokens/tailwind.css` imported; both Cinema-Black (`#050506`) and Limestone Gallery (`#f7f6f2`) modes render cleanly with zero hardcoded `#hex` classes in JSX.
- [ ] **0px Geometry Enforced**: Zero `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, or heavy drop shadows (`shadow-xl`, `shadow-2xl`).
- [ ] **Champagne-Gold Contrast**: Primary `#d4af37` dark-mode buttons use `#050506` ink (`10.1:1` AAA); light-mode `#7c6112` buttons use `#ffffff` ink (`5.7:1` AA).
- [ ] **Studio Hero Plate Verified**: `/images/hero-cathedral.webp` rendered via `<img>` with `fetchPriority="high"`, descriptive `alt`, locked `aspect-ratio`, and dark readability scrim. Zero clipart vehicle `<svg>` drawings.
- [ ] **Telemetry SVG Integrity**: Coordinate grid, tabular figures, opaque `rx="0"` label backdrops, zero label collisions, and offscreen pause via `IntersectionObserver`.
- [ ] **Keyboard & Nested Escape**: Skip link present, `Cmd/Ctrl+K` palette functional, capture-phase `Escape` closes custom select before modal/drawer, visible focus rings on every interactive element.
- [ ] **Settings Propagation**: Changing units (Metric/Imperial), serial display, default series filter, or theme visibly updates target screens.
- [ ] **Reduced Motion & No-JS**: `@media (prefers-reduced-motion: reduce)` flattens all animations; `.hc-reveal` remains visible if JavaScript is unavailable.
- [ ] **Brand-Safety & CLI Gate**: Zero third-party trademarks or stock placeholder URLs; `npx uikits-md check hypercar --dir .` and `tsc --noEmit` exit with `0` errors.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Hypercar — Bespoke Cathedral** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`hypercar layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".hc-reveal"))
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

test("hypercar honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".hc-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
