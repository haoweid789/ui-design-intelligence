# Ratewise — Finance Compare Pre-Flight Verification Checklist (`CHECKLIST.md`)

Run through every gate below before shipping a surface built with `uikit-ratewise`:

## 1. Token & Theme Integrity
- [ ] `tokens.css` and `tokens/tailwind.css` imported at app root; `Space Grotesk`, `Inter`, and `JetBrains Mono` loaded via `next/font/google`.
- [ ] Editorial Light default (`#ffffff` / `#eef6f2` / `#102820` / `#0c6b48`) and Spruce Dark companion (`#0b1411` / `#13221d` / `#edf7f2` / `#34d399` with `#0b1411` ink) pass WCAG 2.2 AA everywhere.
- [ ] Zero hardcoded `#hex` values inside reusable TSX templates; all colors bound to semantic CSS variables.
- [ ] Inline citation links use `--rw-link-blue` (`#0b5cad` / `#60a5fa`) while primary actions and star ratings use `--primary`.

## 2. Hero Card, Typography & Geometry
- [ ] Spruce hero band frames a crisp layered-hairline Rate Selector Hero Card with category switcher, live deposit/loan slider, and collision-free benchmark SVG with opaque `rx="4"` pill badges.
- [ ] Every APY, APR, deposit, minimum balance, and monthly payment uses `.rw-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
- [ ] Filled buttons stay crisp at `4px` (`0.25rem`); cards use hairline borders rather than heavy shadows; zero `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, or `blur-3xl`.

## 3. Interaction, Accessibility & Motion
- [ ] Skip link targets `#main-content`; mobile drawer defaults closed and restores focus on `Escape`.
- [ ] Custom keyboard Select intercepts `Escape` in capture phase before parent modals or drawers.
- [ ] Global `⌘K` Rate Lookup Palette supports `ArrowUp`/`ArrowDown`, `Enter`, and two-step nested `Escape`.
- [ ] Settings (`Show effective APR breakdown`, `Default deposit`, `Default topic filter`, `Theme mode`) visibly update target screens on Save.
- [ ] Offscreen ambient pulses pause via `[data-offscreen="true"]` and freeze under `prefers-reduced-motion: reduce`.

## 4. Automated Commands
```bash
npx uikits-md check ratewise --dir .
./node_modules/.bin/tsc --noEmit
```

---

## 5. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Ratewise — Finance Compare** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`ratewise layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".rw-reveal"))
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

test("ratewise honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".rw-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
