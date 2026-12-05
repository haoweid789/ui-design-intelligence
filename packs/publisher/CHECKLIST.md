# CHECKLIST.md — Publisher — Independent Press

Pre-flight verification gate before shipping any release or live preview using `uikit-publisher` v2.2.0.

## Tokens & Dual Mode
- [ ] `tokens.css` and `tokens/tailwind.css` are imported in root stylesheet order.
- [ ] Switching `[data-theme="dark"]` / `.dark` updates every background, card, border, button, and badge cleanly without hardcoded hex leaks.
- [ ] `Inter` and `JetBrains Mono` fonts load cleanly with `tabular-nums` applied to every revenue figure, count, open rate, and subscriber ID.

## Visual Craft & Alternating Rhythm
- [ ] Marketing overview alternates `#ffffff`, `#f3f5f8` slate, and `#15171a` obsidian bands cleanly.
- [ ] Primary everyday actions use crisp `6px` (`0.375rem`) buttons; closing high-contrast dark-band CTA uses `#30cf43` with `#15171a` dark ink (`9.0:1` AAA).
- [ ] Hero Telemetry Card uses specular top hairline lighting and collision-free SVG milestone pills (`rx="4"`).
- [ ] Zero cartoon clipart SVGs for physical subjects; zero external placeholder media URLs.

## Motion & Accessibility
- [ ] Skip link `<a href="#main-content">Skip to content</a>` is first in tab order.
- [ ] `Cmd/Ctrl+K` Command Palette, `PublisherSelect`, and Slide-Over Member Drawer enforce nested `Escape` and restore focus on close.
- [ ] `@media (prefers-reduced-motion: reduce)` freezes pulses and disables reveals/slides while preserving full visibility.
- [ ] Ambient animations pause automatically when `[data-offscreen="true"]`.

## Responsive & Verification
- [ ] Header and layouts render cleanly with zero horizontal overflow or overlapping controls at `390px`, `768px`, `960px`, and `1440px`.
- [ ] Settings draft save/reset visibly propagates to `Issues` and `Members` target screens.
- [ ] `uikits-md check publisher`, `tsc --noEmit`, and brand-safety scan all pass with `0` errors.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Publisher — Independent Press** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`publisher layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".pb-reveal"))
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

test("publisher honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".pb-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
