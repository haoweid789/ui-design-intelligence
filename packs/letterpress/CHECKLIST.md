# CHECKLIST.md — Letterpress Pre-Flight Ship Gate (v2.2.0)

Confirm every item before handoff:

## Tokens, Palette & Theme
- [ ] `tokens.css` and `tokens/tailwind.css` imported immediately after `@import "tailwindcss";`.
- [ ] Light (`#fbf8f1` paper / `#ffffff` sheets / `#1f1d1a` ink / `#1d4ed8` cobalt / `#fde047` marker) and Evening Dark (`#151412` / `#201e1b` / `#f5f1e8` / `#60a5fa` / `#5b3e82`) switch cleanly.
- [ ] Zero hardcoded `#hex` colors inside TSX components.
- [ ] Zero `bg-black`, `bg-slate-950`, `rounded-3xl`, `shadow-2xl`, or neon multi-stop gradients.

## Typography & Reading Craft
- [ ] `Instrument Serif`, `Inter`, and `JetBrains Mono` loaded via `next/font/google`.
- [ ] Long-form letter prose constrained to `64ch`–`76ch` (`line-height: 1.65`–`1.68`).
- [ ] Every `.lp-mark` yellow highlighter span uses `0px` radius, `font-weight: 600`, and locked dark ink (`#1f1d1a` in Light mode).
- [ ] All large integers and metrics use `tabular-nums` and `.toLocaleString("en-US")`.

## Interactive Workflows & Controls
- [ ] Hero Letter Sheet includes working interactive controls (marker highlight toggle / signature replay / stationery stock switch) and zero overlapping labels.
- [ ] Pastel check-in composer validates input and appends live posts to the feed.
- [ ] Custom Select supports `ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, and capture-phase `Escape`.
- [ ] `CommandPalette` responds to `Cmd/Ctrl+K`, filters live, and restores focus on close.
- [ ] Saved Settings visibly update target screens (`Letters` and `Archive`).

## Motion, Accessibility & Verification
- [ ] `.lp-reveal` stays visible without JS and respects `@media (prefers-reduced-motion: reduce)`.
- [ ] Ambient animations pause when offscreen (`[data-offscreen="true"]`).
- [ ] Skip-to-content link is first in DOM focus order; all icons from `@phosphor-icons/react` have labels where icon-only.
- [ ] Zero horizontal overflow or header overlap at `390px`, `768px`, `1024px`, and `1440px`.
- [ ] `npx uikits-md check letterpress --dir .` exits `0` with `0` errors.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Letterpress — Editorial Docs** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`letterpress layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".lp-reveal"))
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

test("letterpress honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".lp-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
