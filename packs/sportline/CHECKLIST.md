# CHECKLIST.md — Sportline — Athletic Retail Pre-Flight Gate (v2.2.0)

- [ ] **Fonts Loaded**: `Barlow Condensed` (`500–800`), `Inter` (`400–700`), and `JetBrains Mono` (`400–600`) loaded via `next/font/google`.
- [ ] **Dual-Mode Monochrome Parity**: `tokens.css` and `tokens/tailwind.css` imported; both Light (`#ffffff` / `#f5f5f5` / `#111111` / `#dc2626`) and Dark (`#0a0a0a` / `#161616` / `#ffffff` inverted pill) verified.
- [ ] **Studio Hero Photography Embedded**: `/images/hero-runner.webp` rendered via `<img>` (`fetchPriority="high"`, `object-fit: cover`, locked aspect ratio `CLS === 0`, contrast scrim) — zero clipart shoe SVGs.
- [ ] **Zero Hardcoded Colors in TSX**: All 7 reusable templates reference CSS variables exclusively.
- [ ] **Live US/EU Size Grid & Bag Drawer**: Size selection + Add to Bag increments live bag count and `.toLocaleString("en-US")` subtotal.
- [ ] **Tabular Telemetry**: Countdown timers, gram weights, stack heights, sizes, and prices use `.sp2-mono` (`tabular-nums`).
- [ ] **5 Motion Profiles & Safeguards**: `headline-impact-slam`, `drop-tile-zoom`, `size-chip-snap`, `pill-black-press`, and `bag-drawer-glide` active; offscreen pause and `prefers-reduced-motion: reduce` respected.
- [ ] **Keyboard & Nested Escape**: Skip link active, `⌘K` palette works cleanly, custom Select captures `Escape`.
- [ ] **Settings Affect Target Screens**: `Size system US/EU`, `Show drop countdown badges`, and `Dark mode` visibly mutate Drops, Releases, and Home.
- [ ] **Brand Safety & CLI Lint**: `npx uikits-md check sportline --dir .` returns `0` errors; zero third-party sportswear trademarks or placeholder URLs anywhere.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Sportline — Athletic Retail** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`sportline layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".sp2-reveal"))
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

test("sportline honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".sp2-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
