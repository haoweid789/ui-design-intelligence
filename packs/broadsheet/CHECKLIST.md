# CHECKLIST.md — Broadsheet Pre-Flight Verification Gate (v2.2.0)

Run every verification gate below before declaring any `uikit-broadsheet` magazine, StoryStream newsroom, or headless CMS storefront ready for release.

---

## 1. Tokens, Dual-Mode Parity & Flat Hairline Geometry (`DESIGN.md`)
- [ ] `Space_Grotesk` (`--font-space-grotesk`), `Inter` (`--font-inter`), and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded via `next/font/google`, attached to `<html>`, with `.bs-root` on `<body>`.
- [ ] `tokens.css` and `tokens/tailwind.css` imported immediately after `@import "tailwindcss";` in `src/app/globals.css`.
- [ ] Every shell, StoryStream tile, color-block feature card, badge, palette, and sparkline binds strictly to CSS custom properties (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--foreground)`, `var(--primary)`, `var(--primary-foreground)`, `var(--highlight)`, `var(--border)`, `var(--bs-tile-*)`, `var(--chart-1..5)`) with zero hardcoded `#hex` utilities.
- [ ] Default `:root` / `[data-theme="dark"]` renders `#111114` dark canvas, `#1c1c21` slate tiles, `#3cffd0` acid-mint (`#0b0d0e` AAA ink), and `#6c2eff` violet; `[data-theme="light"]` cleanly flips to `#fafaf9` broadsheet paper, `#ffffff` cards, `#111114` ink, and `#0f766e` deep mint-teal.
- [ ] Zero white text placed over `#3cffd0` acid-mint or `#ffd60a` signal-amber surfaces.
- [ ] Zero soft drop shadows (`shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`), zero vibecode gradients, zero `rounded-2xl` / `rounded-3xl`, and zero hardcoded `bg-zinc-950` / `bg-slate-900`.
- [ ] All timestamps, kickers, category tags, review scores, and telemetry figures render in `.bs-mono-caps` (`font-mono uppercase tabular-nums`).

## 2. Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] Below-the-fold editorial sections wrap in `<ScrollReveal>` with immediate mount viewport check, passive scroll fallback, and **zero** nodes stuck at `opacity: 0` after scrolling.
- [ ] Horizontal `overflow-x-auto` review rails wrap only the outer container in `<ScrollReveal>` (never individual right-edge cards).
- [ ] Live-wire `.bs-ticker-track` exposes an interactive `Pause`/`Play` button (`aria-pressed`), pauses on hover, and toggles `data-offscreen="true"` via `IntersectionObserver` when out of view.
- [ ] Bookmark stars trigger `.bs-bookmark-snap` on save, active tiles trigger `.bs-tile-pop`, and active category pills trigger `.bs-pill-shift`.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` halt all animations and keep every story immediately opaque.

## 3. Accessibility, Keyboard & Interactive Parity (`APP_PATTERNS.md`, `ACCESSIBILITY.md`)
- [ ] First focusable node is `<a href="#main-content">Skip to content</a>` targeting `<main id="main-content">`.
- [ ] Active navigation tabs set `aria-current="page"`; desk filters, saved filter, bookmark stars, and ticker toggle set `aria-pressed`.
- [ ] `Cmd/Ctrl+K` opens `<CommandPalette />` (`role="dialog" aria-modal="true"`), `ArrowDown`/`ArrowUp`/`Enter` selects rows, and nested `Escape` closes only the topmost overlay while restoring focus on mobile drawer dismissal.
- [ ] Saved settings (theme mode, ticker auto-scroll, default home desk) propagate visibly to target screens.
- [ ] Styled **Loading Skeleton** (`.bs-skeleton`), **Empty State** (`"Reset Stream Filters"`), **Error Banner** (`var(--destructive-border)` + `"Retry Sync"`), and **Toast** (`role="status"`) ship cleanly.
- [ ] `:focus-visible` (`2px solid var(--focus-ring)`) and `@media (forced-colors: active)` verified.

## 4. Media, Brand Safety & Responsive Overflow (`ASSETS.md`, `NOTICE.md`)
- [ ] All icons import exclusively from `@phosphor-icons/react` with `aria-hidden="true"` on decorative glyphs.
- [ ] Every `<img>` renders verified local assets (`complete === true && naturalWidth > 0`, `4px` radius, `1px` `var(--bs-image-frame)` border, static on hover) with descriptive `alt` text.
- [ ] Zero third-party trademarks, competitor brand names, or external stock placeholder image services anywhere in code, fixtures, or docs.
- [ ] Verified `0px` horizontal overflow at both `1440×900` desktop and `390×844` mobile.

## 5. Automated Pre-Flight Gate Commands

```bash
npx uikits-md check broadsheet --dir .
npx tsc --noEmit
npm run build
```

---

## 6. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Broadsheet — Tech Editorial** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`broadsheet layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".bs-reveal"))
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

test("broadsheet honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".bs-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
