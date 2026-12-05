# Register — Point of Sale — Pre-Flight Verification Checklist (v2.2.0)

Run every gate below before shipping or releasing any surface built with `uikit-register`.

---

## 1. Token, Schema & CLI Verification
- [ ] All 27 UTF-8 files exist and match `meta.json` `files` 1:1 (zero binary assets listed in `meta.json`).
- [ ] `tokens/tokens.json`, `tokens/figma-variables.json`, `lint.json`, and `meta.json` parse cleanly as valid JSON.
- [ ] `npx uikits-md check register --dir .` returns `0` errors and `0` warnings.
- [ ] `tsc --noEmit` exits `0` across all TypeScript templates and application routes.
- [ ] Zero hardcoded `#hex` color literals or banned classes (`rounded-2xl`, `rounded-3xl`, `shadow-2xl`, neon gradients) appear in reusable TSX templates.

## 2. Visual, Typographic & Elevation Craft
- [ ] Light mode defaults cleanly to `#ffffff` canvas, `#f5f5f5` studio cards, `#121212` jet ink, `#005ad9` cobalt pill CTAs, and `#0d0d0f` obsidian footer.
- [ ] Dark mode (`[data-theme="dark"]` / `.dark`) renders cleanly on `#0e0e10` canvas, `#18181c` cards, `#f5f5f7` ivory ink, and `#2563eb` cobalt CTAs (`5.17:1 AA`).
- [ ] `Cormorant Garamond` is used only at display scale (`>= 36px`); UI controls use `Plus Jakarta Sans`; every dollar figure, tax line, SKU, and receipt number uses `JetBrains Mono` with `tabular-nums` and `.toLocaleString("en-US")`.
- [ ] Primary buttons use full pill radius (`9999px`); secondary outlined buttons use `5px` radius (`--radius-sm`); featured pricing cards use a `2px` cobalt border on pure white.
- [ ] Hero Card features live interactive quick-tap checkout + labeled hourly sales sparkline with opaque `rx="4"` SVG label pills and zero text collisions.

## 3. Interaction, Accessibility & Motion
- [ ] Skip link targets `#main-content`; focus-visible rings (`2px solid var(--focus-ring)`) appear on every interactive control.
- [ ] Custom keyboard Select supports `ArrowUp/Down`, `Home/End`, `Enter/Space`, and capture-phase `Escape`.
- [ ] `Cmd/Ctrl+K` Command Palette supports wrap arrow navigation and nested `Escape` with focus restoration.
- [ ] Settings (`Tax Rate`, `Show SKU Codes`, `Default Payment Filter`, `Theme`) measurably update `Terminal` and `Sales`.
- [ ] Offscreen repeating pulses pause via `[data-offscreen="true"]`, and `@media (prefers-reduced-motion: reduce)` keeps all elements statically visible (`opacity: 1`).

## 4. Brand Safety & Responsive Layout
- [ ] Brand-safety scan finds `0` third-party trademarks, payment-network names, or external stock placeholder URLs.
- [ ] Zero header button overlap and `0px` horizontal overflow across `390px`, `720px`, `900px`, `960px`, `1080px`, and `1280px`.

## 5. Quick Automated DOM Verification Script

```js
// Run in DevTools console to confirm zero overflow & tabular currency hygiene
(() => {
  const overflow = document.documentElement.scrollWidth - window.innerWidth;
  const hiddenReveals = [...document.querySelectorAll('.rg-reveal')].filter(
    (el) => parseFloat(getComputedStyle(el).opacity) < 0.9,
  ).length;
  console.table({ overflowPx: overflow, stuckReveals: hiddenReveals });
})();
```

---

## 6. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Register — Point of Sale** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`register layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".rg-reveal"))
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

test("register honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".rg-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
