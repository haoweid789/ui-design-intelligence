# Erpgrid — Enterprise Suite — Pre-Flight Release Checklist (v2.2.0)

Verify every item before shipping an application built with `uikit-erpgrid`:

- [ ] **Tokens & Fonts Loaded**: `Inter` (`400`, `500`, `600`, `700`) and `JetBrains Mono` (`400`, `500`, `600`) loaded via `next/font/google`; `tokens.css` and `tokens/tailwind.css` imported.
- [ ] **Application-Frame Geometry**: Controls and panels adhere to `0.25rem`–`0.375rem` radii; `npx uikits-md check erpgrid --dir .` exits `0` with `0` errors.
- [ ] **Flagship Hero Finance/Supply Frame**: Features specular hairline framing, flat cobalt header band, live entity switcher, radial close-readiness SVG gauges, opaque `rx="4"` coordinate pills with zero collisions, and zero clipart SVGs.
- [ ] **Warm Light & Dark Charcoal Parity**: Both Warm Light (`#f8f7f5`/`#ffffff`/`#1a1918`/`#0a6ed1`/`#c73828`) and Dark Charcoal (`#121211`/`#1c1b1a`/`#f4f3f1`/`#60a5fa`) pass WCAG 2.2 AA with zero hardcoded `#hex` values in TSX templates.
- [ ] **Live Procurement & Audit Workflow**: Approve/Hold PO controls and Create PO form recalculate committed spend, pending count, cost-center bars, and audit entries live.
- [ ] **Settings Propagation**: Saved Row Density (`Compact`/`Standard`), GL Account Code column toggle, and Default Entity filter visibly update `Ledger` and `Audits`.
- [ ] **All 5 Motion Profiles + Safety**: `frame-panel-snap`, `row-focus-glide`, `kpi-tile-settle`, `tab-bar-shift`, and `drawer-steady-open` implemented; `prefers-reduced-motion`, offscreen pause, and no-JS fallback verified.
- [ ] **Keyboard & Focus Discipline**: Skip link to `#main-content`, `⌘K` palette nested `Escape`, custom `ErpgridSelect` capture-phase `Escape`, and drawer focus restoration tested.
- [ ] **Tabular & Locale Numbers**: Every currency amount and ledger count formatted with `.toLocaleString("en-US")` and `tabular-nums`.
- [ ] **Responsive Zero-Overlap & Brand-Safety**: Tested across `390px–1280px` with zero header clipping, zero third-party trademarks, verified `@phosphor-icons/react` exports only, and `tsc --noEmit` exits `0`.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Erpgrid — Enterprise Suite** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`erpgrid layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".ep-reveal"))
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

test("erpgrid honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".ep-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
