# CHECKLIST.md — Prism — Product Analytics Pre-Flight Verification Gate (v2.2.0)

Verify every item below before approving or shipping any UI built with `uikit-prism`.

---

## 1. Tokens & Dual-Mode Theming
- [ ] `tokens.css` and `tokens/tailwind.css` are imported immediately after `@import "tailwindcss";` in `globals.css`.
- [ ] `Space Grotesk` (`--font-space-grotesk`) and `JetBrains Mono` (`--font-jetbrains-mono`) are loaded and attached to `<html>`, with `.pr-root` on `<body>`.
- [ ] Zero hardcoded `#hex` or `rgb(...)` values appear in JSX components; every color uses `var(--...)` semantic tokens.
- [ ] Light mode uses `#fbfbfd` hairline-ruled canvas with `#ffffff` elevated chart cards and `#e5e5ef` `1px` borders.
- [ ] Dark mode (`[data-theme="dark"]` / `.dark`) renders `#0e0e16` canvas, `#171723` cards, `#f4f4fa` ink, `#9175ff` primary violet with `#0e0e16` ink (`5.67:1` AA), and dark cohort tiers `0–5`.

## 2. Geometry & Anti-Vibecode Hygiene
- [ ] `npx uikits-md check prism --dir .` passes with `0` errors and `0` warnings.
- [ ] Default chart cards and KPI tiles use `0.5rem` (`--radius`), buttons/inputs use `0.375rem` (`--radius-btn`), cohort cells use `0.25rem` (`--radius-sm`), modals use `0.75rem` (`--radius-lg`), and filter chips use `9999px`.
- [ ] Zero forbidden classes (`rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `bg-black`, `text-black`, `bg-zinc-950`, generic multi-stop indigo/purple/fuchsia gradients).
- [ ] Every numeric metric, conversion rate, drop-off delta, retention cell, count, and timestamp applies `font-mono` + `.pr-tabular` (`tabular-nums`).

## 3. Motion, Offscreen Pause & No-JS Safety
- [ ] Funnel bars animate via `.pr-funnel-bar` (`scaleX`), cohort cells via `.pr-cohort-cell`, live rows via `.pr-event-flash`, filter chips via `.pr-chip-snap`, and metric cards lift `-2px` on hover.
- [ ] `@media (prefers-reduced-motion: reduce)` disables all transitions and keyframes cleanly.
- [ ] Ambient live-stream indicators pause when wrapped in `[data-offscreen="true"]`.
- [ ] `<ScrollReveal />` gates hidden initial states behind `html.js-ready` so SSR/no-JS views remain fully visible (`opacity: 1`).

## 4. Accessibility & Keyboard Behavior
- [ ] First focusable element is the `"Skip to content"` link pointing to `<main id="main-content">`.
- [ ] `⌘K` / `Ctrl+K` opens `<CommandPalette />`, `ArrowUp`/`ArrowDown`/`Enter` select items, and nested `Escape` closes only the topmost overlay while restoring focus.
- [ ] Every cohort retention cell prints its exact percentage and uses paired `--pr-cohort-*` + `--pr-cohort-ink-*` tokens (`>= 4.59:1` AA).
- [ ] `@media (forced-colors: active)` preserves borders, hairline grid frames, and focus highlights.

## 5. Responsive, Media & Brand Safety
- [ ] Zero horizontal page overflow at `390×844` and `1440×900`; wide cohort matrices scroll strictly inside an internal `overflow-x-auto` frame with sticky first column.
- [ ] All icons import exclusively from `@phosphor-icons/react` with `aria-hidden="true"` on decorative icons and `aria-label` on icon-only controls.
- [ ] Zero third-party trademarks, competitor brand names, or placeholder image URLs appear in any file, fixture, or screenshot.
- [ ] `tsc --noEmit` exits cleanly with `0` errors.

---

## 6. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Prism — Product Analytics** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`prism layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".pr-reveal"))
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

test("prism honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".pr-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
