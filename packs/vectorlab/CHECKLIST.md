# CHECKLIST.md — Vectorlab Pre-Flight Verification Gate (v2.2.0)

Complete every item before delivering or merging a `uikit-vectorlab` interface:

## Tokens & Theme Integrity
- [ ] `tokens.css` and `tokens/tailwind.css` are loaded after `@import "tailwindcss";`.
- [ ] Both `:root` / `[data-theme="light"]` (`#f5f5f7` canvas, `#ffffff` cards) and `[data-theme="dark"]` (`#111115` canvas, `#1b1b22` cards) render cleanly.
- [ ] Zero hardcoded `#hex` color values appear in reusable `.tsx` templates.
- [ ] Primary glossy pills use `#121216` with `#ffffff` ink in light mode and `#f5f5f7` with `#111115` ink in dark mode.
- [ ] Diamond amber `#f59e0b` is paired exclusively with `#121216` / `#111115` dark ink.

## Typography & Craft
- [ ] `Cormorant Garamond` is used for hero/section display headings and pricing figures only; `Inter` handles all menus, buttons, forms, and prose; `JetBrains Mono` with `tabular-nums` handles coordinates, sliders, and build IDs.
- [ ] Pastel ambient halo glow appears on at most one primary hero CTA and the hero artboard backdrop—never on secondary controls.
- [ ] Hero artboard SVG renders specular top hairline framing, labeled coordinate grid, live Bezier anchors/handles, and opaque `rx="6"` coordinate pills with zero text collisions.
- [ ] Zero clipart SVG drawings of physical objects, zero external stock placeholder URLs, and zero third-party trademarks.

## Interaction, Motion & Accessibility
- [ ] Skip link (`Skip to content`) is the first focusable element targeting `#main-content`.
- [ ] `Cmd/Ctrl+K` opens `CommandPalette` (`role="dialog" aria-modal="true"`) and `Escape` closes it cleanly.
- [ ] Custom dropdowns implement `ArrowUp`/`ArrowDown`, `Home`/`End`, `Enter`/`Space`, and capture-phase `Escape`.
- [ ] Settings toggles visibly affect their target workspace/activity screens and persist during the session.
- [ ] `@media (prefers-reduced-motion: reduce)` disables all animations; offscreen ambient animations pause via `[data-offscreen="true"]`; content remains visible if JS fails.
- [ ] Every `<Sparkline>` includes an accessible `<table className="sr-only">`.

## Build & Responsive Audits
- [ ] Header has zero overlapping or clipped controls at `390px`, `720px`, `900px`, `960px`, `1080px`, and `1280px`.
- [ ] `npx uikits-md check vectorlab --dir .` passes with `0` errors.
- [ ] TypeScript strict check (`tsc --noEmit`) passes with `0` errors across all templates and preview components.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Vectorlab — Native Craft Tool** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`vectorlab layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".vl-reveal"))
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

test("vectorlab honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".vl-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
