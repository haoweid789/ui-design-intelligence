# CHECKLIST.md — Dealpulse — Community Deals Pre-Flight Gate (v2.2.0)

- [ ] **Fonts Loaded**: `Space Grotesk`, `Inter`, and `JetBrains Mono` loaded via `next/font/google`.
- [ ] **Dual-Mode Parity**: `tokens.css` and `tokens/tailwind.css` imported; both Cool-Grey Light (`#f2f4f7` / `#ffffff` / `#15803d`) and Dark Slate (`#0d1017` / `#161b26` / `#22c55e` with `#081a0e` ink) verified.
- [ ] **Zero Hardcoded Colors in TSX**: All 7 reusable templates reference CSS variables exclusively.
- [ ] **Live Hot/Cold Voting & Post Deal**: `+10°/-10°` pills mutate deal temperature and badge state live; Post Deal validates prices and prepends new rows.
- [ ] **Tabular Pricing & Locale Formatting**: Prices, discounts, and temperatures use `.dp-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
- [ ] **Hero Deal Workbench & Precision SVG**: Specular framing, live Hot/Cold control, and collision-free opaque `rx="4"` price callout pills (zero clipart product SVGs).
- [ ] **5 Motion Profiles & Safeguards**: `vote-temp-pop`, `deal-row-insert`, `badge-hot-pulse`, `filter-pill-snap`, and `drawer-fast-open` active; offscreen pause and `prefers-reduced-motion: reduce` respected.
- [ ] **Keyboard & Nested Escape**: Skip link active, `⌘K` palette opens cleanly, custom Select stops `Escape` in capture phase.
- [ ] **Settings Propagate Live**: `Sort Hottest/Newest`, `Hide expired deals`, and `Default category` visibly mutate Feed & Alerts.
- [ ] **Brand Safety & CLI Lint**: `npx uikits-md check dealpulse --dir .` returns `0` errors; zero third-party trademarks or placeholder URLs anywhere.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Dealpulse — Community Deals** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`dealpulse layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".dp-reveal"))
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

test("dealpulse honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".dp-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
