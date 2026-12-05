# CHECKLIST.md — Console01 — Y2K Chrome Web (v2.2.0)

Pre-flight release gate for `console01`:

- [ ] **Manifest Integrity**: All `27` UTF-8 files exist and match `meta.json → files` 1:1 (zero binary assets listed in `meta.json`).
- [ ] **Machine Tokens Valid**: `tokens/tokens.json` (>= 55 leaf `$value` tokens), `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`, Light + Dark modes), `tokens/tailwind.css`, and `tokens.css` parse cleanly.
- [ ] **WCAG 2.2 AA / AAA Contrast**: Carbon Dark (`#151724` / `#f2f5ff` `15.8:1`, `#f59e0b` / `#120d00` `9.9:1`) and Brushed Chrome Light (`#dce1f2` / `#151724` `13.6:1`, `#b45309` / `#ffffff` `5.02:1`) verified.
- [ ] **Zero Hardcoded Hex in Templates**: All 7 TSX templates in `templates/` use CSS variables exclusively and pass `tsc --noEmit` with `0` errors.
- [ ] **Precision Circuit HUD**: Zero cartoon gamepad SVGs; opaque `rx="4"` hardware pills have generous separation from all PCB traces.
- [ ] **CLI Anti-Vibecode Gate**: `uikits-md check console01` returns `0` errors and `0` warnings.
- [ ] **Brand-Safety Scan**: Zero mentions of third-party console makers, copyrighted game brands, or external placeholder domains anywhere in docs, tokens, or code.
- [ ] **Motion & Keyboard Safety**: All 5 Y2K motion primitives implemented, offscreen pause active via `data-offscreen="true"`, `prefers-reduced-motion: reduce` disables motion cleanly, and `⌘K` + nested `Escape` verified.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Console01 — Y2K Chrome Web** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`console01 layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".c1-reveal"))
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

test("console01 honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".c1-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
