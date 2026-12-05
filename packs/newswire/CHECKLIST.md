# CHECKLIST.md — Newswire Pre-Flight Verification Gate (v2.2.0)

Verify every item before shipping any application built with `uikit-newswire`:

- [ ] **Fonts Loaded**: `Inter`, `Instrument Serif`, and `JetBrains Mono` are loaded and wired to `--font-sans`, `--font-display`, and `--font-mono`.
- [ ] **Tokens Imported**: `tokens.css` and `tokens/tailwind.css` are imported directly after `@import "tailwindcss";` with both Light (`:root`) and Dark (`[data-theme="dark"]`, `.dark`) modes active.
- [ ] **Flat Broadsheet Surfaces**: Article cards and columns stay flat with `1px` hairlines (`--border`) and `2px` top ink rules (`--nw-rule-ink`)—no decorative drop shadows or `backdrop-blur-xl`.
- [ ] **Crimson Discipline**: Live crimson (`#c81e1e` light / `#ef4444` dark) appears exclusively on LIVE badges, breaking bands, and active timeline pulses.
- [ ] **Amber Section Markers**: Every major section opens with the `8px` warm amber eyebrow lockup (`.nw-section-eyebrow`), and filled amber badges always pair with `#111111` dark ink (`>= 5.9:1` AA).
- [ ] **Tabular Precision**: All UTC timestamps, bureau IDs, Most Read numerals (`01`–`05`), and reader counters use `.nw-tabular` and `.toLocaleString("en-US")`.
- [ ] **Hero Telemetry Craft**: Hero telemetry SVG uses labeled UTC gridlines, opaque rounded `<rect rx="4">` pill backdrops, zero overlapping text, and interactive desk filters—zero cartoon SVGs.
- [ ] **Keyboard & Skip Link**: Skip link targets `<main id="main-content">`, `Cmd/Ctrl+K` command search traps/restores focus, and custom `Select` handles capture-phase `Escape`.
- [ ] **Motion Safety**: Animations use compositor properties (`transform`, `opacity`), pause when `[data-offscreen="true"]`, honor `@media (prefers-reduced-motion: reduce)`, and remain visible with `@media (scripting: none)`.
- [ ] **Quality Gates**: `tsc --noEmit`, ESLint, `uikits-md check newswire`, and brand-safety scans all return `0` errors.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Newswire — Global News** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`newswire layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".nw-reveal"))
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

test("newswire honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".nw-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
