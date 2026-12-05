# Touring — German Motorsport — Pre-Flight Checklist (v2.2.0)

- [ ] **Sharp `2px` Machined Geometry**: All buttons, atelier cards, selects, and drawers use `2px` (`0.125rem`) corners; zero `rounded-xl`/`rounded-2xl`/`rounded-3xl` in templates.
- [ ] **Dual-Mode Tokens Loaded**: `tokens.css` and `tokens/tailwind.css` imported; Dark Graphite (`#0c0e12`) default and Daylight Bay (`#f4f5f7`) toggle cleanly with verified WCAG contrast (`#1c69d4` cobalt `5.30:1 AA` with white).
- [ ] **Verified Motorsport Studio Media**: Hero embeds `/images/hero-motorsport.webp` (`fetchPriority="high"`, `aspect-ratio: 16/9`, `CLS === 0`, contrast-safe scrim); zero cartoon vehicle SVGs.
- [ ] **Typography & Tabular Numerals**: `Barlow Condensed`, `Inter`, and `JetBrains Mono` loaded via `next/font/google`; all RPM, weight, downforce, lap time, and price figures use `.tr-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
- [ ] **Live Tachometer & Atelier Calculator**: Drive modes sweep the SVG tachometer; Atelier options recalculate curb weight, downforce, and commission total live; Settings (`km/h` vs `mph`, tri-tone telemetry, default circuit) update `Home`, `Atelier`, and `Track Days`.
- [ ] **All 5 Motion Profiles Active**: `tachometer-sweep`, `tri-pinstripe-draw`, `trim-swatch-snap`, `spec-counter-roll`, and `panel-precision-rise` active with offscreen pause and reduced-motion fallbacks.
- [ ] **Keyboard & Capture-Phase Escape**: `Cmd/Ctrl+K` palette, custom `TouringSelect` circuit filter, skip link, and telemetry drawer Escape priority verified.
- [ ] **CLI & TypeScript Gates**: `npx uikits-md check touring --dir .` returns `0` errors and `tsc --noEmit` exits `0`.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Touring — German Motorsport** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`touring layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".tr-reveal"))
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

test("touring honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".tr-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
