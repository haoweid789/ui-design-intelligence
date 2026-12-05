# CHECKLIST.md — Agentops (`uikit-agentops` v2.2.0)

Pre-flight verification gate before shipping any `Agentops — Terminal Agents` surface:

- [ ] **Typography Loaded**: `JetBrains Mono` (`400–700`) and `Inter` (`400–700`) loaded and bound via `--font-display`, `--font-sans`, `--font-mono`.
- [ ] **Dual-Mode Tokens Active**: Both default Void-Black Dark (`#070a09` / `#0f1513` / `#ecf5f0` / `#10b981`) and Sage-Paper Light (`#f5f8f6` / `#ffffff` / `#0c1713` / `#047857`) render cleanly with zero hardcoded `#hex` inside reusable TSX templates.
- [ ] **Emerald AAA Contrast Locked**: Every `#10b981` and `#34d399` filled surface in Dark mode uses `#041b12` dark ink (`>= 8.5:1 AAA`); Light mode uses `#047857` with `#ffffff` ink (`5.48:1 AA`).
- [ ] **Specular Terminal Cockpit Present**: Flagship Hero Card includes specular top hairline (`inset 0 1px 0 rgba(255, 255, 255, 0.14)`), live streaming execution lines, `Run/Pause/Step` controls, latency strip, and collision-free SVG sparkline with opaque `rx="4"` pills.
- [ ] **Motion & Reduced Motion**: All 5 registered CLI motion primitives active; offscreen streams pause via `IntersectionObserver`; `prefers-reduced-motion: reduce` freezes blinking carets and pulses.
- [ ] **Keyboard & Overlays**: Skip link works, `Cmd/Ctrl+K` palette handles nested `Escape`, custom Select dropdown closes via capture-phase `Escape` without dismissing parent drawers.
- [ ] **Tabular Telemetry**: Every latency `ms`, token count, and span limit uses `.ao-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
- [ ] **Brand-Safety & Lint**: `npx uikits-md check agentops --dir .` exits `0` with `0` errors and `0` warnings; zero third-party trademarks or external placeholder URLs remain.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Agentops — Terminal Agents** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`agentops layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".ao-reveal"))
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

test("agentops honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".ao-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
