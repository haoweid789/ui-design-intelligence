# Showcase — Masonry Gallery — Pre-Flight Checklist (v2.2.0)

- [ ] **Tokens Imported**: `tokens.css` and `tokens/tailwind.css` loaded; Light (`#ffffff`) and Dark (`#0d0d12`) themes toggle cleanly without contrast breaks.
- [ ] **Zero Hardcoded UI Hexes**: All reusable template JSX binds colors strictly via CSS variables (`var(--background)`, `var(--surface)`, `var(--primary)`, `var(--accent)`, `var(--border)`).
- [ ] **Typography Loaded**: `Instrument Serif`, `Plus Jakarta Sans`, and `JetBrains Mono` loaded via `next/font/google`; all counters and hex codes use `.sh-mono` (`tabular-nums`).
- [ ] **Glossy Ink Pills & Scarce Rose**: Primary CTAs use `#0d0c22` (Light) / `#f5f5f9` (Dark); rose-crimson (`#d92b6b` / `#f472b6`) reserved for search submit, active hearts/saves, and single editorial word accents.
- [ ] **Verified Studio Media**: Hero exhibition sculpture uses local `.webp` media (`fetchPriority="high"`, locked `aspect-ratio`, `CLS === 0`); zero cartoon SVG polygons for physical subjects; zero external placeholder URLs.
- [ ] **All 5 Motion Profiles Active**: `shot-card-lift`, `like-heart-bounce`, `filter-pill-slide`, `overlay-scrim-fade`, and `modal-scale-settle` active with `[data-offscreen="true"]` pause and `@media (prefers-reduced-motion: reduce)`.
- [ ] **Keyboard & Escape Priority**: `Cmd/Ctrl+K` palette, custom keyboard `Select` with capture-phase `Escape`, skip link to `#main-content`, and `ShotInspectorModal` focus restoration verified.
- [ ] **Settings Live Propagation**: Grid column toggle (`3-col`/`4-col`), palette dots toggle, and default category select observably update `Explore`.
- [ ] **CLI & TypeScript Gates**: `npx uikits-md check showcase --dir .` returns `0` errors and `tsc --noEmit` exits `0`.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Showcase — Masonry Gallery** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`showcase layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".sh-reveal"))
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

test("showcase honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".sh-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
