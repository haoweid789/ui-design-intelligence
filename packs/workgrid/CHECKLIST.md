# CHECKLIST.md — Workgrid — Multi-Status OS Pre-Flight Gate (v2.2.0)

- [ ] **Fonts Loaded**: `Plus Jakarta Sans` (`400–800`) and `JetBrains Mono` (`400–600`) loaded via `next/font/google` and attached to root CSS variables.
- [ ] **Dual-Mode Parity**: `tokens.css` and `tokens/tailwind.css` imported; both Light (`#ffffff` / `#f5f6fa` / `#4f46e5`) and Dark (`#0f111c` / `#181b2b` / `#818cf8` with `#0f111c` ink) verified.
- [ ] **Zero Hardcoded Colors in TSX**: All 7 reusable templates reference CSS variables exclusively (`var(--background)`, `var(--primary)`, `var(--wg-status-*)`).
- [ ] **Clickable Multi-Status Triage**: Status column cells cycle `Working -> Stuck -> Done -> Review` live with WCAG AA contrast and recalculate stacked group progress bars immediately.
- [ ] **Inline Add Item & Multi-View Toolbar**: Operators can switch views (`Table / Kanban / Timeline`) and append new items inline with validation.
- [ ] **Tabular Numerals & Locale Grouping**: Item IDs, budgets, sprint points, and completion percentages use `.wg-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
- [ ] **5 Motion Profiles & Safeguards**: `status-pill-flip`, `grid-row-insert`, `view-tab-glide`, `cell-focus-snap`, and `progress-bar-fill` implemented; `[data-offscreen="true"]` pauses repeating animations; `prefers-reduced-motion: reduce` and `@media (scripting: none)` respected.
- [ ] **Keyboard & Nested Escape**: Skip link active, `⌘K` opens Command Palette, custom Select stops `Escape` in capture phase.
- [ ] **Settings Affect Target Screens**: Saving `Show owner avatars`, `Compact row height`, and `Default status filter` visibly updates `Boards` and `Updates`.
- [ ] **Brand Safety & CLI Lint**: `npx uikits-md check workgrid --dir .` returns `0` errors; zero third-party trademarks or external placeholder URLs anywhere.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Workgrid — Multi-Status OS** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`workgrid layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".wg-reveal"))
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

test("workgrid honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".wg-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
