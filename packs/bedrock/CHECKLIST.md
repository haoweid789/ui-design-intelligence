# CHECKLIST.md — Bedrock — Carbon Infra (v2.2.0)

Complete every item before shipping any application or preview built with `uikit-bedrock`:

- [ ] **Fonts Loaded**: `Inter` (`300`, `400`, `500`, `600`, `700`) and `IBM Plex Mono` (`400`, `500`, `600`, `700`) imported via `next/font/google` and bound to `.bd-root`.
- [ ] **Tokens Imported**: `tokens.css` and `tokens/tailwind.css` imported with both Light Grid (`#ffffff` / `#f4f4f4` / `#0f62fe`) and Dark Carbon (`#161616` / `#262626` / `#4589ff` with `#161616` ink) verified.
- [ ] **Strict 0px Geometry**: Zero `rounded-md` / `rounded-lg` / `rounded-xl` / `rounded-2xl` / `rounded-3xl` classes or soft blurred card shadows; architectural `1px` hairlines and dark carbon panels used instead.
- [ ] **Zero Hardcoded Hex in Templates**: All 7 TSX templates rely 100% on semantic CSS variables (`var(--...)`).
- [ ] **Hero Plan Workbench Verified**: Dark carbon `+4 add / ~2 change / -0 destroy` Hero Card renders specular top hairline, animated plan bars, live Approve Plan / Drift Check state mutations, `tabular-nums`, and zero SVG text collisions.
- [ ] **Motion & Reduced Motion**: All 5 keyframes (`grid-tile-snap`, `plan-bar-expand`, `hairline-sweep`, `status-square-pulse`, `drawer-rigid-slide`) active, offscreen animations paused via `[data-offscreen="true"]`, `prefers-reduced-motion: reduce` verified, and content visible with JS disabled.
- [ ] **Keyboard & Settings**: Skip link works, `⌘K` palette and custom provider select enforce capture-phase nested `Escape`, and Settings changes visibly affect `Plans` and `State`.
- [ ] **Responsive Drawer Clearance**: Zero header overlaps, zero clipped controls, and `0px` horizontal overflow at `390px`, `720px`, `960px`, `1080px`, and `1280px`.
- [ ] **Compliance Checks Passed**: `npx uikits-md check bedrock --dir .` returns `0` errors; `tsc --noEmit` exits `0`; brand-safety scan reports `0` third-party trademarks or stock placeholder URLs.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Bedrock — Carbon Infra** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`bedrock layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".bd-reveal"))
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

test("bedrock honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".bd-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
