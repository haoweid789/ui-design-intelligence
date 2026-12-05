# Neobank — Metal Banking Pre-Flight Verification Checklist (`CHECKLIST.md`)

Run through every gate below before shipping a surface built with `uikit-neobank`:

## 1. Token & Theme Integrity
- [ ] `tokens.css` and `tokens/tailwind.css` imported at app root; `Plus Jakarta Sans` and `JetBrains Mono` loaded via `next/font/google`.
- [ ] Dark default (`#0b0d12` / `#151923`) and Light companion (`#f5f7fa` / `#ffffff`) render cleanly with zero contrast regressions.
- [ ] Zero hardcoded `#hex` values inside reusable TSX templates; all colors bound to semantic CSS variables.
- [ ] Primary pill CTAs use `#2563eb` (Dark `5.17:1 AA`) or `#1d4ed8` (Light `6.70:1 AA+`) with `#ffffff` ink, or inverted `.nb-btn-contrast` pills.

## 2. Hero Card, Typography & Geometry
- [ ] Hero Card displays specular top hairline (`inset 0 1px 0 rgba(255,255,255,0.14)`), interactive brushed-metal card + Freeze switch, and live USD/EUR/GBP/JPY FX converter.
- [ ] Every balance, FX quote, IBAN, and spread uses `.nb-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
- [ ] SVG rate curves include labeled horizontal gridlines and opaque `rx="4"` pill callouts with zero colliding labels.
- [ ] Zero `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, or `blur-3xl` classes; pills (`9999px`) reserved for buttons, tabs, and badges.

## 3. Interaction, Accessibility & Motion
- [ ] Skip link targets `#main-content`; mobile drawer defaults closed and restores focus on `Escape`.
- [ ] Custom keyboard Select intercepts `Escape` in capture phase before parent modals or drawers.
- [ ] Global `⌘K` Command Palette supports `ArrowUp`/`ArrowDown`, `Enter`, and two-step nested `Escape`.
- [ ] Settings (`Home currency`, `Show interbank spread`, `Theme mode`, `Default Transfers currency`) visibly update target screens on Save.
- [ ] Offscreen repeating animations (`nb-metal-sheen`, `nb-live-dot`) pause via `[data-offscreen="true"]` and freeze under `prefers-reduced-motion: reduce`.

## 4. Automated Commands
```bash
npx uikits-md check neobank --dir .
./node_modules/.bin/tsc --noEmit
```

---

## 5. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Neobank — Metal Banking** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`neobank layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".nb-reveal"))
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

test("neobank honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".nb-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
