# Aurora — Electric Mobility — Pre-Flight Checklist (v2.2.0)

- [ ] **Strict `0px` Sharp Geometry**: All buttons, trim cards, inputs, selects, and drawers use `0px` corners; zero `rounded-xl`/`rounded-2xl`/`rounded-3xl` in templates.
- [ ] **Dual-Mode Tokens Loaded**: `tokens.css` and `tokens/tailwind.css` imported; Dark (`#0a0b10`) default and Light (`#fafafa`) showroom toggle cleanly with verified WCAG contrast (`#f59e0b` paired strictly with `#0a0b10` dark ink).
- [ ] **Verified Studio EV Media**: Hero embeds `/images/hero-ev.webp` (`fetchPriority="high"`, `aspect-ratio: 16/9`, `CLS === 0`, contrast-safe scrim); zero cartoon vehicle SVGs.
- [ ] **Typography & Tabular Numerals**: `Space Grotesk`, `Inter`, and `JetBrains Mono` loaded via `next/font/google`; all WLTP ranges, kW figures, and prices use `.au-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
- [ ] **Live Configurator & Settings Propagation**: Trim, wheel aero, and paint update range/0–100/kW/price live; Settings (`km`/`mi`, aurora stage glow, default region) observably update `Configurator`, `Home`, and `Deliveries`.
- [ ] **All 5 Motion Profiles Active**: `aurora-ribbon-drift`, `range-bar-calibrate`, `btn-zero-invert`, `stage-minimal-fade`, and `trim-switch-snap` active with offscreen pause and reduced-motion fallbacks.
- [ ] **Keyboard & Capture-Phase Escape**: `Cmd/Ctrl+K` palette, custom `AuroraSelect` region filter, skip link, and hub drawer Escape priority verified.
- [ ] **CLI & TypeScript Gates**: `npx uikits-md check aurora --dir .` returns `0` errors and `tsc --noEmit` exits `0`.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Aurora — Electric Mobility** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`aurora layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".au-reveal"))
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

test("aurora honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".au-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
