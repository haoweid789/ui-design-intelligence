# CHECKLIST.md — Pre-Flight Verification Gate for `uikit-vault` (v2.2.0)

Run through every gate below before shipping any page or workspace built with **Vault — Crypto Exchange**.

---

## 1. Tokens & Dual-Mode Wiring
- [ ] `tokens.css` and `tokens/tailwind.css` are imported directly after `@import "tailwindcss";`.
- [ ] Default Dark mode resolves `#0b0e11` (`--background`), `#161a1e` (`--surface`), `#2b3139` (`--border`), `#eaecef` (`--foreground`), `#848e9c` (`--muted-foreground`), `#f0b90b` (`--primary`), `#0ecb81` (`--vt-bid`), `#f6465d` (`--vt-ask`).
- [ ] Toggling `data-theme="light"` or `.light` switches cleanly to `#fafafa` canvas, `#ffffff` module cards, `#1e2329` ink, `#c99400` accessible bullion fill, `#8a6400` bullion ink, `#057a4b` bid, and `#c92a42` ask.
- [ ] Zero hardcoded `#hex` color literals appear inside `.tsx` `className` strings or inline `style` objects.

## 2. Geometry & Typography Discipline
- [ ] Modules, inputs, buttons, and tabs use crisp `0.25rem` (`4px`) corners (`var(--radius)` / `var(--radius-btn)`), and dialogs use `0.375rem` (`6px`).
- [ ] Zero banned classes (`rounded-xl`, `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `blur-3xl`, `bg-black`, `text-black`, generic indigo/purple/pink gradients) exist in source files.
- [ ] `Inter` (`400/500/600/700`) and `JetBrains Mono` (`400/500/600`) are loaded and mapped to `--font-sans` and `--font-mono`.
- [ ] Every price, orderbook row, spread, lot quantity, percentage change, fee, and balance uses `.vt-tabular` (`font-mono tabular-nums`) with right alignment in tables.

## 3. Motion & Zero-Latency Execution
- [ ] All 5 canonical profiles (`depth-bar-scale`, `price-tick-flash`, `order-fill-toast`, `book-row-snap`, `ticket-tab-shift`) are implemented using compositor-only `transform` and `opacity`.
- [ ] Orderbook depth bars scale with `transform: scaleX(...)` rather than animating CSS `width`.
- [ ] Ambient indicators (`.vt-live-beacon`) pause when offscreen via `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` neutralizes all transforms, transitions, flashes, and infinite beacons.
- [ ] `.vt-reveal` remains visible when JavaScript is unavailable (`@media (scripting: none)` + `html.js-ready` gating).

## 4. Accessibility & Keyboard Mastery
- [ ] Bullion-gold primary fills (`#f0b90b` dark / `#c99400` light) pair strictly with `#0b0e11` dark ink (`10.74:1` / `7.11:1` AAA).
- [ ] Every directional price delta and status badge pairs color with explicit `+`/`-` signs, text labels, and `@phosphor-icons/react` glyphs.
- [ ] Skip link (`<a href="#main-content">`) and `<main id="main-content">` are present on every route.
- [ ] `⌘K` / `Ctrl+K` opens `<CommandPalette />`; `ArrowUp`/`ArrowDown`/`Enter` navigate cleanly; nested `Escape` closes only the topmost overlay and restores trigger focus.
- [ ] `@media (forced-colors: active)` preserves crisp module outlines and focus rings.

## 5. Brand Hygiene & Automated Checks
- [ ] Icons come exclusively from `@phosphor-icons/react`.
- [ ] Zero external placeholder image hosts or bare mock-image text blocks exist.
- [ ] Zero third-party exchange/competitor names, trademarks, or borrowed proprietary prose exist across code or docs.
- [ ] `npx uikits-md@latest check vault` exits with `0` errors and TypeScript (`tsc --noEmit`) passes cleanly.

---

## 6. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Vault — Crypto Exchange** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`vault layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".vt-reveal"))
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

test("vault honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".vt-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
