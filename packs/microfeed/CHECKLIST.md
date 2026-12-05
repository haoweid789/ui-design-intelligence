# CHECKLIST.md — Microfeed — Social Stream Pre-Flight Gate (v2.2.0)

Verify every item below before shipping a Microfeed interface or opening a preview to users.

## 1. Visual & Token Fidelity
- [ ] Light canvas is pure `#ffffff`, composer surface `#fafafa`, hairline dividers `1px solid #e5e5e5`, ink `#0a0a0a`, and verified highlights `#2563eb`.
- [ ] Dark mode (`[data-theme="dark"]` / `.dark`) transitions cleanly to `#101010` canvas, `#181818` surface, `#262626` hairlines, `#f5f5f5` ink, and inverted light primary pills (`#101010` text).
- [ ] Individual posts are hairline-separated inside one `640px` rail—never wrapped in separate drop-shadow cards.
- [ ] Zero hardcoded `#hex` values appear inside reusable `templates/*.tsx` components.
- [ ] All counts, timestamps, character budgets, and telemetry metrics use `font-mono tabular-nums` and `.toLocaleString("en-US")`.

## 2. Motion & Visual Craft
- [ ] All five signature motion profiles (`like-heart-pop`, `post-row-insert`, `repost-spin-snap`, `composer-sheet-rise`, `tab-underline-glide`) animate compositor-only `transform`/`opacity`.
- [ ] Above-the-fold hero content and feed rows are immediately visible without scroll triggers; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` are verified.
- [ ] Ambient status pulses pause when scrolled offscreen via `[data-offscreen="true"]`.
- [ ] Hero telemetry SVG uses opaque rounded badge backdrops (`rx="4"`) with zero overlapping labels or line collisions.

## 3. Accessibility & Interactive Wiring
- [ ] Skip link to `#main-content` is the first focusable element; `:focus-visible` shows a crisp `2px` cobalt ring.
- [ ] Custom dropdowns support `ArrowUp`/`ArrowDown`/`Home`/`End`/`Enter` and capture-phase `Escape`.
- [ ] `Cmd/Ctrl+K` command palette renders with `role="dialog" aria-modal="true"` and clean nested `Escape`.
- [ ] Settings controls (`Compact density`, `Timestamps`, `Dark mode`) produce observable changes on `Stream` and `Mentions`.

## 4. Verification Commands
- [ ] `npx uikits-md check microfeed --dir .` reports `0` errors.
- [ ] `tsc --noEmit` exits `0` on all templates and preview screens.
- [ ] ESLint reports `0` errors and `0` warnings.
- [ ] Brand-safety scan reports `0` third-party trademarks and `0` placeholder URLs across all files.

---

## 5. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Microfeed — Social Stream** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`microfeed layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".mf-reveal"))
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

test("microfeed honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".mf-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
