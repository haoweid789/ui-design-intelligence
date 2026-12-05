# CHECKLIST.md — Whiteboard — Infinite Canvas (v2.2.0)

Run this pre-flight verification checklist before shipping any Whiteboard UI surface:

- [ ] **Fonts Loaded**: `Plus Jakarta Sans` (`--font-plus-jakarta-sans`) and `JetBrains Mono` (`--font-jetbrains-mono`) loaded via `next/font/google`.
- [ ] **Dual-Mode Tokens Loaded**: `tokens.css` and `tokens/tailwind.css` imported with both Light dot-grid (`#fbfbfa`) and Dark midnight (`#11121d`) scopes active.
- [ ] **Sunlit Yellow & Pastel Ink Verified**: Every `#ffd02f`, `#bff5e4`, `#ffd1cc`, and `#cde6ff` surface renders `#050038` ink (`>= 13.4:1` AAA).
- [ ] **Zero Hardcoded Hex in Templates**: Reusable TSX templates consume `var(--*)` variables exclusively.
- [ ] **Interactive Board Controls Active**: Add Sticky, color swatches, `+1` dot voting, tool dock switches, and `75%`/`100%`/`125%` zoom controls all update live state.
- [ ] **Keyboard & Nested Escape**: Skip link works; `Cmd+K` / `Ctrl+K` toggles Command Palette; custom `WhiteboardSelect` closes on `Escape` before parent dialogs/drawers.
- [ ] **Settings Propagate**: Toggling `Show dot grid`, `Show vote tallies`, `Default board filter`, or Dark mode updates Canvas and Boards live.
- [ ] **Motion & Reduced-Motion**: Spring/glide compositor keyframes, offscreen pause on ambient collaborator glides, and complete `prefers-reduced-motion: reduce` guard.
- [ ] **Zero Brand Leaks**: Zero third-party whiteboard trademarks or stock placeholder URLs anywhere across files.
- [ ] **Automated Gates Pass**: `npx uikits-md check whiteboard --dir .` (`0` errors) and `tsc --noEmit` (`0` errors).

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Whiteboard — Infinite Canvas** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`whiteboard layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".wb-reveal"))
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

test("whiteboard honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".wb-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
