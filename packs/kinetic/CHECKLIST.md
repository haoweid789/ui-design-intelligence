# Kinetic — Motion Web Studio — Pre-Flight Checklist (v2.2.0)

- [ ] **Dual-Mode Tokens Imported**: `tokens.css` and `tokens/tailwind.css` imported; Studio Black (`#08090c`) default and Daylight Light (`#f7f8fa`) companion toggle cleanly.
- [ ] **Zero Hardcoded UI Hexes**: All 7 templates consume semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--primary)`, `var(--highlight)`, `var(--border)`).
- [ ] **Typography Loaded**: `Space Grotesk`, `Inter`, and `JetBrains Mono` loaded via `next/font/google`; all viewport widths, timings, and commit hashes use `.kn-mono` (`tabular-nums`).
- [ ] **Specular Hero Workbench & Collision-Free SVG**: Hero card renders specular top hairline, interactive spring tabs, opaque rounded coordinate pills (`rx="6"`), and offscreen-paused blue-beam sweep.
- [ ] **Live Canvas Breakpoints & Sliders**: Desktop/Tablet/Mobile stage switcher, Radius/Padding/Stiffness sliders, Layout Guides overlay, and `Play Transition` button work visibly.
- [ ] **All 5 Motion Profiles Active**: `stage-spring-resize`, `keyframe-diamond-pop`, `blue-beam-sweep`, `inspector-accordion`, and `canvas-pan-ease` active with offscreen pause and reduced-motion fallbacks.
- [ ] **Keyboard & Capture-Phase Escape**: `Cmd/Ctrl+K` palette, custom `Select` dropdown, skip link to `#main-content`, and diff drawer Escape order verified.
- [ ] **Settings Live Propagation**: `Show layout guides`, `Default breakpoint`, and `Reduced motion preview` visibly update `Canvas`.
- [ ] **CLI & TypeScript Gates**: `npx uikits-md check kinetic --dir .` returns `0` errors and `tsc --noEmit` exits `0`.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Kinetic — Motion Web Studio** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`kinetic layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".kn-reveal"))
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

test("kinetic honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".kn-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
