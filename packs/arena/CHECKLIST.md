# Arena — Console Store Pre-Flight Checklist (`CHECKLIST.md` v2.2.0)

Complete every check before shipping an Arena storefront or template update:

- [ ] **Fonts Configured**: `Plus_Jakarta_Sans`, `Space_Grotesk`, and `JetBrains_Mono` loaded via `next/font/google` with CSS variables bound to the root container.
- [ ] **Dual-Mode Tokens Active**: `tokens.css` imported with full `[data-theme="dark"]` (`#0a0f1c`) and `[data-theme="light"]` (`#f4f7fc`) parity; zero hardcoded `#hex` literals inside reusable TSX templates.
- [ ] **WCAG 2.2 AA Verified**: `#ffffff` ink on `#0070d1` / `#005bb5` cobalt CTAs (`4.95:1` / `6.64:1`), `#0a0f1c` dark ink on every filled `#38bdf8` cyan chip (`8.93:1`), and `>= 4.5:1` contrast on all muted captions.
- [ ] **Studio Hero Media Verified**: `/images/hero-esports.webp` renders via `<img>` with `fetchPriority="high"`, descriptive `alt`, locked `aspect-ratio`, calibrated gradient scrim, and zero primitive clipart `<svg>` hardware silhouettes.
- [ ] **Three-Surface Cadence**: Alternating midnight theater band, elevated contrast hardware showcase band, and full-bleed cobalt spotlight/footer band present.
- [ ] **Icons & Brand Hygiene**: `@phosphor-icons/react` used exclusively; zero third-party trademarks, zero external placeholder URLs, zero raw unformatted numbers (`.toLocaleString("en-US")` applied).
- [ ] **Interactive Controls Connected**: Genre rail tabs, controller profile switcher, bundle builder, wishlist toggles, release calendar search + `ArenaSelect`, title detail modal, `⌘K` command palette, and live Settings propagation all verified.
- [ ] **Keyboard & Nested Escape**: Skip link first in tab order; `ArenaSelect` captures `Escape` without closing parent drawer/modal; `⌘K` clears query on first `Escape` and closes on second.
- [ ] **Motion & Reduced Motion**: `tile-cyan-ring-scale`, `channel-band-glide`, `hero-backdrop-fade`, `badge-live-pulse`, and `tab-pill-shift` active; ambient loops pause at `[data-offscreen="true"]`; `prefers-reduced-motion: reduce` disables animations while preserving visibility.
- [ ] **Responsive Layout & Quality Gates**: Verified zero overlap/overflow at `390px`, `768px`, `1160px`, and `1440px`; `tsc --noEmit`, ESLint, and `npx uikits-md check arena --dir .` all pass with `0` errors.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Arena — Console Store** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`arena layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".ar-reveal"))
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

test("arena honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".ar-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
