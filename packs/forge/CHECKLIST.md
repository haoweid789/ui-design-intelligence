# CHECKLIST.md — Forge — AI Code IDE Pre-Flight Verification Gate (v2.2.0)

Verify every item below before shipping any application or preview built with `uikit-forge`.

## 1. Tokens & Dual-Mode Polarity
- [ ] `tokens.css` and `tokens/tailwind.css` are imported directly below `@import "tailwindcss";` in `globals.css`.
- [ ] Default `:root` / `[data-theme="dark"]` renders warm obsidian `#111113`, gutter `#141417`, elevated pane `#18181c`, ink `#ededf0`, warm amber `#f59e0b` (with `#111113` ink), and sky `#38bdf8`.
- [ ] `[data-theme="light"]` / `.light` renders warm code paper `#f7f7f5`, white `#ffffff` panes, `#141416` ink, and `#b45309` calibrated amber (`#ffffff` ink).
- [ ] Zero hardcoded `#hex` literals or dark-only utility classes exist inside reusable TSX templates.

## 2. Geometry & Typography
- [ ] Panes, terminal blocks, and command palette use `0.5rem` (`8px`, `var(--radius)`); buttons, tabs, and inputs use `0.375rem` (`6px`, `var(--radius-btn)`).
- [ ] Zero `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `blur-3xl`, or neon purple/pink gradients (`npx uikits-md check forge --dir .` exits with `0` errors).
- [ ] `Inter` (`400`, `500`, `600`) carries UI & calm editorial headings; `JetBrains Mono` (`tabular-nums`) carries all code lines, line numbers, diff counts, terminal blocks, and KPI figures.

## 3. Motion & Performance
- [ ] All 5 registered motion primitives (`diff-hunk-highlight`, `terminal-block-append`, `tab-indicator-glide`, `agent-cursor-blink`, `palette-crisp-open`) animate strictly `transform` and `opacity`.
- [ ] `.fg-agent-caret` and `.fg-skeleton` pause automatically via `[data-offscreen="true"]` when scrolled out of view.
- [ ] `@media (prefers-reduced-motion: reduce)` locks `.fg-agent-caret` solid and removes transforms/transitions without hiding content.
- [ ] `.fg-reveal` renders visible when JavaScript or `IntersectionObserver` is unavailable (`@media (scripting: none)`).

## 4. Accessibility & Keyboard Ergonomics
- [ ] Skip link (`<a href="#main-content">Skip to workbench</a>`) is the first focusable control.
- [ ] `:focus-visible` outlines use `2px solid var(--focus-ring)` with `2px` offset across all interactive buttons, tabs, inputs, and file rows.
- [ ] `⌘K` / `Ctrl+K` opens `<CommandPalette />`; `ArrowUp`/`ArrowDown`/`Enter` selects; nested `Escape` clears query before closing and restores trigger focus.
- [ ] Diff lines include `+` / `-` text signifiers alongside emerald/rose washes; `@media (forced-colors: active)` preserves borders and focus indicators.

## 5. Brand Safety & Build Hygiene
- [ ] All icons import strictly from `@phosphor-icons/react` with `aria-hidden="true"` on decorative icons and `aria-label` on icon-only buttons.
- [ ] Zero third-party trademarks, competitor names, or external placeholder image URLs appear anywhere in copy, code, or metadata.
- [ ] `meta.json`, `lint.json`, `tokens/tokens.json`, and `tokens/figma-variables.json` parse as valid JSON, and `tsc --noEmit` exits cleanly with `0` errors.

---

## 6. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Forge — AI Code IDE** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`forge layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".fg-reveal"))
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

test("forge honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".fg-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
