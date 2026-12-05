# CHECKLIST.md — Pipeline — Automation Studio Pre-Flight Gate (v2.2.0)

- [ ] **Fonts Loaded**: `Plus Jakarta Sans` (`400–800`) and `JetBrains Mono` (`400–600`) loaded via `next/font/google` and attached to root variables.
- [ ] **Dual-Mode Tokens Configured**: `tokens.css` and `tokens/tailwind.css` imported; both Light (`#fffdf9` / `#f7f3eb` / `#d94300`) and Dark (`#141210` / `#1f1c18` / `#fb923c` with `#141210` ink) tested visually.
- [ ] **Zero Hardcoded Colors in TSX**: Reusable templates reference only CSS variables (`var(--background)`, `var(--primary)`, `var(--pp-*)`).
- [ ] **Single Primary CTA per Band**: Filled vermilion (`--primary`) reserved for the highest-priority trigger/action; secondary actions use charcoal outline or parchment fills.
- [ ] **Interactive Hero Workbench**: Hero card renders live 4-step workflow (`Webhook -> Enrich -> Route -> Notify`) with dot-grid framing, specular top hairline, opaque SVG connector pills, and working `Run Test` stepper.
- [ ] **Tabular Numerals & Locale Grouping**: All millisecond latencies, HTTP status codes, run IDs, and task quotas use `.pp-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
- [ ] **5 Motion Profiles & Safeguards**: `step-connector-draw`, `trigger-card-pop`, `run-pulse-sweep`, `payload-expand`, and `toast-crisp-rise` active; offscreen animations paused via `[data-offscreen="true"]`; `prefers-reduced-motion: reduce` and `@media (scripting: none)` respected.
- [ ] **Keyboard & Nested Escape**: Skip link works, `⌘K` opens Command Palette, custom Select captures `Escape` before parent dialogs/drawers.
- [ ] **Settings Affect Target Screens**: Saving preferences in Settings visibly updates Builder latency chips, 429 retry mode, and History default filter.
- [ ] **Brand Safety & CLI Lint**: `npx uikits-md check pipeline --dir .` returns `0` errors; zero third-party brand mentions or external placeholder URLs anywhere.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Pipeline — Automation Studio** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`pipeline layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".pp-reveal"))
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

test("pipeline honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".pp-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
