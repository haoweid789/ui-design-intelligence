# CHECKLIST.md — Monograph — Plain-Text DB (v2.2.0)

Complete every item before shipping any application or preview built with `uikit-monograph`:

- [ ] **Fonts Loaded**: `IBM Plex Mono` (`400`, `500`, `600`, `700`) imported via `next/font/google` (`--font-ibm-plex-mono`) and applied to `.mg-root`.
- [ ] **Tokens Imported**: `tokens.css` and `tokens/tailwind.css` imported with both Light (`#ffffff` / `#f5f5f4` / `#c2410c`) and Dark (`#101010` / `#191919` / `#fb923c`) themes verified.
- [ ] **Strict 0px Geometry**: Zero `rounded-md` / `rounded-lg` / `rounded-xl` / `rounded-2xl` / `rounded-3xl` classes or soft blurred shadows; orthogonal `1px` borders, double frames, and dotted rules used instead.
- [ ] **Zero Hardcoded Hex in Templates**: All 7 TSX templates rely 100% on CSS variables (`var(--...)`).
- [ ] **Hero Workbench Verified**: Interactive ASCII primary/replica topology renders with live node metrics, failover simulation, `tabular-nums`, and zero overlapping text.
- [ ] **Motion & Reduced Motion**: All 5 keyframes (`rule-draw-horizontal`, `ascii-line-fade`, `spec-row-snap`, `cursor-block-blink`, `tab-underline-shift`) active, offscreen animations paused via `[data-offscreen="true"]`, `prefers-reduced-motion: reduce` verified, and content visible with JS disabled.
- [ ] **Keyboard & Settings**: Skip link works, `⌘K` palette and custom dropdown enforce capture-phase nested `Escape`, and Settings changes visibly affect target screens.
- [ ] **Responsive Drawer Clearance**: Zero header overlaps, zero clipped controls, and `0px` horizontal overflow at `390px`, `720px`, `960px`, `1080px`, and `1280px`.
- [ ] **Compliance Checks Passed**: `npx uikits-md check monograph --dir .` exits with `0` errors; `tsc --noEmit` exits `0`; brand-safety scan reports `0` third-party trademarks or stock placeholder URLs.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Monograph — Plain-Text DB** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`monograph layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".mg-reveal"))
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

test("monograph honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".mg-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
