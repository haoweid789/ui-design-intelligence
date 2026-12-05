# Retro96 — Pre-Flight Verification Checklist (v2.2.0)

Complete every check before shipping any interface built with **Retro96 — 1996 Web Catalog**:

- [ ] **Exact 0px Geometry**: Every frame, ribbon card, button, input, select menu, table cell, and modal uses `0px` sharp corners (`rounded-none` / `var(--radius)`). Zero `rounded-md` through `rounded-3xl` classes exist.
- [ ] **Literal Black Page Frame**: `.r9-page-frame` (`8px` desktop / `4px` mobile) cleanly surrounds the catalog stage and responds to the user's frame preference toggle.
- [ ] **Pastel Ribbon Contrast**: `sage` (`#c8d3a8`), `salmon` (`#e09696`), `sky` (`#a9c4d6`), and `peach` (`#ebb084`) ribbon cards pair strictly with `#000000` ink in Light mode (`>= 9.3:1` AAA) and `#f4f4f0` ink on calibrated dark ribbon fills in CRT Dark mode.
- [ ] **Primary Crimson & Hypertext Blue**: Crimson (`#d61f2c` light / `#f87171` dark) is paired with `#ffffff` / `#141414` ink respectively; inline anchors use underlined `--r9-link` (`#0000cc` / `#8fb3ff`).
- [ ] **Zero Hardcoded Hex in TSX Templates**: All 7 templates in `templates/` use CSS custom properties exclusively.
- [ ] **Zero Clipart Hardware SVGs**: No primitive cartoon computer/CRT `<svg>` polygons; technical benchmark SVGs include labeled axes and opaque `0px` value boxes with zero text overlap.
- [ ] **Interactive Controls Connected**: Configurator hardware options recalculate live tabular totals (`.toLocaleString("en-US")`), Catalog search + custom keyboard `<Retro96Select>` filter SKUs, Spec modal opens/closes cleanly, and Settings visibly update Home, Configure, and Catalog.
- [ ] **Nested Escape & Keyboard Focus**: Custom select dropdown stops `Escape` in capture phase before enclosing dialogs; `Cmd/Ctrl+K` opens `<CommandPalette>`; skip link is first focusable element; `2px` focus rings are clearly visible.
- [ ] **Motion & Reduced-Motion**: `sticker-badge-pop`, `ribbon-row-snap`, `frame-border-flash`, `catalog-tab-shift`, and `<ScrollReveal>` animate cleanly, pause when `[data-offscreen="true"]`, remain visible without JS, and disable under `@media (prefers-reduced-motion: reduce)`.
- [ ] **Brand-Safety & Tooling Clean**: Zero third-party trademarks or stock placeholder URLs; `npx uikits-md check retro96 --dir .` returns `0` errors / `0` warnings; `tsc --noEmit` exits `0`.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Retro96 — 1996 Web Catalog** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`retro96 layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".r9-reveal"))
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

test("retro96 honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".r9-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
