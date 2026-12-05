# CHECKLIST.md — Workstation Pre-Flight Verification Gate (v2.2.0)

- [ ] Fonts `Plus Jakarta Sans`, `Space Grotesk`, and `JetBrains Mono` loaded via `next/font/google` and bound to CSS variables.
- [ ] `tokens.css` and `tokens/tailwind.css` imported; both Light (`#ffffff` / `#f4f6f9` / `#0064e0`) and Dark (`#0b0e14` / `#151a24` / `#2563eb`) modes verified >= 4.5:1 WCAG 2.2 AA.
- [ ] Flagship hero embeds verified `/images/hero-rig.webp` (`fetchPriority="high"`, locked `aspect-ratio`, descriptive `alt`, contrast-safe scrim) with zero clipart hardware SVGs.
- [ ] Primary CTAs use electric signal blue with `#ffffff` ink; inline explore links use `.ws-chevron-cta` (`CaretRight` sliding `+4px` on hover).
- [ ] Configurator updates price (`.toLocaleString("en-US")`), wattage (`W`), acoustic floor (`dBA`), SKU, and shipping estimate synchronously.
- [ ] Orders search, custom keyboard `WorkstationSelect` (capture-phase `Escape`), empty-state filter reset, and spec sheet drawer work end-to-end.
- [ ] Settings (`USD`/`EUR`, acoustic `dBA` toggle, default status filter, Light/Dark theme) visibly propagate to target screens.
- [ ] `@phosphor-icons/react` used exclusively; `prefers-reduced-motion` and offscreen pause verified; `tsc --noEmit`, `eslint`, and `uikits-md check workstation` exit with `0` errors.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Workstation — Tech Retail** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`workstation layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".ws-reveal"))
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

test("workstation honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".ws-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
