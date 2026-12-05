# CHECKLIST.md — Modelhub — Open ML Registry Pre-Flight Verification Gate (v2.2.0)

Verify every item below before shipping any application or preview built with `uikit-modelhub`.

## 1. Tokens & Dual-Mode Polarity
- [ ] `tokens.css` and `tokens/tailwind.css` are imported directly below `@import "tailwindcss";` in `globals.css`.
- [ ] Default `:root` / `[data-theme="light"]` renders pure white `#ffffff`, surface `#f7f8fa`, hairline `#e5e7eb`, jet ink `#111827`, and warm amber `#d97706` (paired with `#111827` dark ink or `#92400e` on `#fffbeb` washes).
- [ ] `[data-theme="dark"]` / `.dark` renders `#0c0e12` canvas, `#141820` surface, `#f3f4f6` ink, and `#f59e0b` luminous amber (`#0c0e12` ink).
- [ ] Zero hardcoded `#hex` colors or static palette classes (`bg-indigo-600`, `bg-purple-600`) exist inside reusable TSX templates.

## 2. Geometry & Typography
- [ ] Default cards, buttons, inputs, and chips use `0.375rem` (`6px`, `var(--radius)`); primary action buttons and CLI pull snippets use `var(--radius-pill)`.
- [ ] Zero `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `blur-3xl`, or neon rainbow gradients (`npx uikits-md check modelhub --dir .` exits with `0` errors).
- [ ] `Inter` (`400`, `500`, `600`, `700`) carries headings and body copy; `IBM Plex Mono` (`font-mono tabular-nums`) carries every repo slug, SHA-256 digest, CLI snippet, quantization tag, download count, and throughput metric.

## 3. Motion & Performance
- [ ] All 5 registered motion primitives (`repo-row-highlight`, `token-counter-tick`, `tab-rail-slide`, `badge-snap-in`, `terminal-pull-fade`) animate strictly `transform` and `opacity`.
- [ ] `.mh-stream-pulse` and `.mh-skeleton` pause automatically via `[data-offscreen="true"]` when scrolled out of view.
- [ ] `@media (prefers-reduced-motion: reduce)` disables transforms, slides, ticks, and pulses without hiding content.
- [ ] `.mh-reveal` renders visible when JavaScript or `IntersectionObserver` is unavailable (`@media (scripting: none)`).

## 4. Accessibility & Keyboard Ergonomics
- [ ] Skip link (`<a href="#main-content">Skip to catalog</a>`) is the first focusable DOM node.
- [ ] `:focus-visible` renders `2px solid var(--focus-ring)` with `2px` offset across every button, tab, filter chip, and input.
- [ ] `⌘K` / `Ctrl+K` opens `<CommandPalette />`; `ArrowUp`/`ArrowDown`/`Enter` selects; nested `Escape` clears query before closing and restores trigger focus.
- [ ] Every status pill pairs semantic wash color with Phosphor iconography and text; `@media (forced-colors: active)` preserves borders and focus outlines.

## 5. Brand Safety & Build Hygiene
- [ ] All icons import strictly from `@phosphor-icons/react` with `aria-hidden="true"` on decorative icons and `aria-label` on icon-only controls.
- [ ] Zero third-party trademarks, competitor company names, or external stock placeholder URLs appear anywhere in copy, code, or metadata.
- [ ] `meta.json`, `lint.json`, `tokens/tokens.json`, and `tokens/figma-variables.json` parse as valid JSON, and `tsc --noEmit` exits cleanly with `0` errors.

---

## 6. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Modelhub — Open ML Registry** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`modelhub layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".mh-reveal"))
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

test("modelhub honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".mh-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
