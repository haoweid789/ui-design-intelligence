# CHECKLIST.md — Apex — Aerospace & Mobility Pre-Flight Gate (v2.2.0)

Complete every gate below before marking an **Apex — Aerospace & Mobility** implementation ready to ship.

## 1. Tokens & Dual-Mode Parity
- [ ] `tokens.css` and `tokens/tailwind.css` are imported directly after `@import "tailwindcss";`.
- [ ] `Barlow Condensed`, `Inter`, and `JetBrains Mono` are loaded and bound to `--font-display`, `--font-sans`, and `--font-mono`.
- [ ] Zero hardcoded `#hex` color classes or inline hex fills appear inside React TSX templates; all surfaces, borders, inks, and SVG/Canvas charts consume semantic `var(--...)` tokens.
- [ ] Dark Mode (`#050507` / `#101116` / `#e11d2e`) renders by default and Daylight Hangar Light Mode (`#f7f8fa` / `#ffffff` / `#c81626`) switches cleanly with WCAG 2.2 AA contrast.

## 2. Geometry & Visual Restraint
- [ ] Every card, button, badge, input, and telemetry module renders with razor `0px` corners (`rounded-none` / `rounded-[var(--radius)]`); floating overlays never exceed `2px` (`--radius-overlay`).
- [ ] Zero `shadow-xl`, `shadow-2xl`, or generic indigo/purple/pink gradients exist anywhere in the codebase.
- [ ] Motorsport crimson (`var(--accent)`) remains sparse (`< 8%` viewport area), reserved for primary reservation/ignition CTAs, active flight alerts, and peak calibration bars.
- [ ] Hero showcase bands contain at most two CTAs (1px hairline `.ax-ghost-btn` + optional `.ax-crimson-btn`).

## 3. Typography & Telemetry Precision
- [ ] Display headings use uppercase `Barlow Condensed` `700` with tight `0.94–1.02` leading and `+0.04em` tracking.
- [ ] Every countdown, speed, altitude, mass, price, and percentage uses `font-mono tabular-nums`.
- [ ] Metric / Imperial unit toggles recalculate values consistently across configurators, charts, and tables.

## 4. Motion & Performance Discipline
- [ ] `.ax-ghost-btn` fill-sweep inversion, `.ax-spec-bar-fill`, `.ax-counter-roll`, `.ax-stage-curtain`, and `OrbitalTrajectoryCanvas` animate visibly on compositor properties (`transform`, `opacity`, `stroke-dashoffset`).
- [ ] Below-the-fold sections use `<ScrollReveal>` with safe outer-track wrapping on horizontal scrollers and `@media (scripting: none)` no-JS visibility.
- [ ] Offscreen telemetry loops and beacons pause automatically via `IntersectionObserver` (`data-offscreen="true"`) and `visibilitychange`.
- [ ] `@media (prefers-reduced-motion: reduce)` resolves all motion into clean static states.

## 5. Accessibility & Keyboard Controls
- [ ] Universal Skip Link (`#main-content`) is the first focusable element on every page.
- [ ] `⌘K` / `Ctrl+K` opens `CommandPalette`; `ArrowUp`/`ArrowDown`/`Enter` traverse items; nested `Escape` closes only the topmost overlay and restores focus.
- [ ] All primary buttons, nav items, and inputs maintain `>= 44px` interactive height and crisp `2px` `:focus-visible` outlines.
- [ ] `OrbitalTrajectoryCanvas` and `Sparkline` include descriptive `role="img"` labels and `sr-only` numerical summaries.
- [ ] `@media (forced-colors: active)` preserves borders and active highlights.

## 6. Responsive Layout, Brand Safety & CLI Gate
- [ ] Zero horizontal overflow at `390×844` mobile and `1440×900` desktop viewports.
- [ ] Every async view ships Loading Skeletons (`.ax-skeleton`), Empty States with filter reset, Error Banners with retry, and `role="status"` toasts.
- [ ] All icons import strictly from `@phosphor-icons/react`; zero third-party brand names, trademarks, or stock placeholder URLs remain.
- [ ] `npx uikits-md check apex --dir .` returns `0` errors and `npx tsc --noEmit` exits with code `0`.

---

## 7. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Apex — Aerospace & Mobility** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`apex layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".ax-reveal"))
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

test("apex honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".ax-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
