# Mint — Developer Docs — Pre-Flight Verification Checklist (`v2.2.0`)

Verify every gate below before shipping any documentation portal, API reference, or developer console styled with `uikit-mint`:

## 1. Tokens & Dual-Mode Parity
- [ ] `tokens.css` and `tokens/tailwind.css` are imported immediately after `@import "tailwindcss";`.
- [ ] `Inter` (`--font-inter`) and `JetBrains Mono` (`--font-jetbrains-mono`) are loaded and `.mt-root` is applied to `<body>`.
- [ ] Zero hardcoded `#hex` colors appear in TSX components; all colors route through `var(--...)` semantic tokens.
- [ ] Switching `[data-theme="light"]` ↔ `[data-theme="dark"]` renders `#ffffff`/`#f8faf9`/`#0d9373` in Light and `#0b1110`/`#121c1a`/`#2dd4a8` in Dark cleanly.

## 2. Layout, Geometry & Typography
- [ ] 3-column portal geometry preserves collapsible left rail (`256px`), centered reading prose (`68ch–74ch`), and sticky TOC/playground rail (`288px–320px`).
- [ ] Left sidebar defaults closed on mobile (`< 1024px`) and preserves the current document when collapsed or expanded.
- [ ] Base corner radius is `0.5rem` (`8px`) on cards/code slabs and `0.375rem` (`6px`) on buttons/inputs; zero `rounded-3xl` or `shadow-2xl`.
- [ ] All endpoints, status codes, latencies, quotas, and line numbers apply `.mt-mono` (`tabular-nums`).

## 3. Interactive Controls & Motion
- [ ] `ApiPlaygroundPanel` interpolates edited path/query parameters into `cURL`/`TS`/`Python`/`Go` snippets and executes `Send Request` with `.mt-json-reveal`.
- [ ] Every code copy button displays `.mt-copy-pop` (`Copied`) and notifies an `aria-live="polite"` region.
- [ ] Settings controls (SDK language, base URL, theme, line numbers) visibly update target documentation screens.
- [ ] `prefers-reduced-motion: reduce`, `html.js-ready` + `@media (scripting: none)`, and `[data-offscreen="true"]` ambient pause are active and verified.

## 4. Accessibility & Brand Safety
- [ ] `<a href="#main-content">` skip link and `<main id="main-content">` exist on every page.
- [ ] `⌘K` opens `<CommandPalette />`, `ArrowUp`/`ArrowDown`/`Enter` navigate results, and nested `Escape` clears query before closing.
- [ ] All small emerald and sky labels use `var(--mt-emerald-deep)` (`5.30:1 AA`) and `var(--info)` (`5.93:1 AA`) in Light mode.
- [ ] Icons come exclusively from `@phosphor-icons/react`; zero third-party trademarks, external placeholder URLs, or bare text image stubs exist.
- [ ] `npx uikits-md check mint --dir .` returns `0` errors and `tsc --noEmit` exits cleanly with code `0`.

---

## 5. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Mint — Developer Docs** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`mint layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".mt-reveal"))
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

test("mint honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".mt-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
