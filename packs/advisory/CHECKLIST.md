# Advisory — Consulting Hub — Pre-Flight Release Checklist (v2.2.0)

Verify every item before shipping an application built with `uikit-advisory`:

- [ ] **Tokens & Fonts Loaded**: `Cormorant Garamond` (`300`, `400`, `500`, `600`), `Inter`, and `JetBrains Mono` loaded via `next/font/google`; `tokens.css` and `tokens/tailwind.css` imported.
- [ ] **Strict `0px` Geometry**: All buttons, cards, inputs, dropdowns, and drawers use `0px` corners; `npx uikits-md check advisory --dir .` exits `0` with `0` errors.
- [ ] **Verified Hero Media**: `/images/hero-boardroom.webp` renders in the flagship hero with `fetchPriority="high"`, `object-fit: cover`, locked `aspect-ratio`, descriptive `alt`, and `var(--av-scrim)` contrast overlay; zero cartoon `<svg>` buildings.
- [ ] **Light & Dark Charcoal Parity**: Both Light default (`#ffffff`/`#f5f5f3`/`#111315`/`#0d7a73`) and Dark Charcoal (`#0e1012`/`#181b1f`/`#f3f4f6`/`#2dd4bf`) render cleanly with zero hardcoded hex literals in TSX templates.
- [ ] **All 5 Motion Profiles + Safety**: `editorial-band-rise`, `hairline-rule-expand`, `report-card-lift`, `drawer-formal-slide`, and `metric-settle` active; `prefers-reduced-motion`, offscreen pause, and no-JS fallback verified.
- [ ] **Keyboard & Focus Discipline**: Skip link to `#main-content`, `⌘K` palette with nested `Escape`, custom Select with capture-phase `Escape`, and drawer focus restoration tested.
- [ ] **Live Workflow & Settings**: Sector forecast controls update regional margins live; saved Settings visibly update `Briefings`, `Research`, and `Engagements`; clipboard copy shows both success and error feedback.
- [ ] **Tabular & Locale Numbers**: All large numbers formatted via `.toLocaleString("en-US")` with `tabular-nums`.
- [ ] **Responsive Zero-Overlap**: Tested across `390px`, `720px`, `900px`, `960px`, `1080px`, and `1280px` with zero horizontal overflow and zero header clipping.
- [ ] **Brand-Safety & Typecheck**: Zero third-party trademarks, zero external stock placeholder URLs, verified `@phosphor-icons/react` exports only, and `tsc --noEmit` exits `0`.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Advisory — Consulting Hub** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`advisory layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".av-reveal"))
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

test("advisory honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".av-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
