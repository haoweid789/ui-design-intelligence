# CHECKLIST.md — Horizon Pre-Flight Production Gate (v2.2.0)

Verify every item before marking a Horizon UI build complete:

- [ ] **Tokens Loaded**: `tokens.css` and `tokens/tailwind.css` imported; both Light (`#ffffff` / `#f5f6f8` / `#0066cc`) and Dark (`#0b0d10` / `#151920` / `#38bdf8` with `#0b0d10` ink) themes toggle cleanly with zero leftover hex overrides.
- [ ] **Fonts Loaded**: `Space Grotesk` (display), `Inter` (body/UI), and `JetBrains Mono` (telemetry/firmware IDs) loaded via `next/font/google` and attached to root CSS variables.
- [ ] **Studio Media Verified**: `/images/hero-drone.webp` rendered via `<img>` with `fetchPriority="high"`, locked `aspect-ratio`, calibrated `--hz-scrim`, descriptive `alt`, and zero clipart hardware SVGs.
- [ ] **Motion & Reduced Motion**: `horizon-level-glide`, `tile-studio-lift`, `spec-bar-calibrate`, `pill-blue-press`, and `telemetry-pulse` implemented; offscreen ambient animations pause via `IntersectionObserver`; `@media (prefers-reduced-motion: reduce)` locks all elements visible with `0.01ms` transitions.
- [ ] **Tabular Precision**: Every currency total uses `.toLocaleString("en-US")`; every metric, bitrate, and duration applies `font-variant-numeric: tabular-nums`.
- [ ] **Accessibility & Keyboard**: Skip link present, `<main id="main-content">` connected, `Cmd/Ctrl+K` palette has `role="dialog" aria-modal="true"`, custom Select handles arrows/Home/End/Enter/Space and capture-phase `Escape`.
- [ ] **Container Responsiveness**: Preview/app header adapts cleanly at `<= 1160px` (2-row drawer layout) and `<= 520px` (compact mobile) with zero overlapping controls or horizontal scrollbars.
- [ ] **Brand Safety & Lint**: `runCheck` reports `0` errors; TypeScript `--noEmit` and ESLint pass with `0` errors; zero third-party trademarks or external placeholder URLs appear in any file.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Horizon — Optics & Drones** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`horizon layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".hz-reveal"))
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

test("horizon honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".hz-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
