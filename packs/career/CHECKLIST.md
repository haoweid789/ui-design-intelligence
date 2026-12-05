# CHECKLIST.md — Career — Tasks & Hiring Pre-Flight Verification Gate (v2.2.0)

Complete every check below before shipping or handing off any application built with `uikit-career`.

---

## 1. Visual Tokens, Warm Paper Hierarchy & Dual Mode (`DESIGN.md`)
- [ ] `Plus_Jakarta_Sans` (`--font-plus-jakarta-sans`) and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded via `next/font/google`, attached to `<html>`, with `.cr-root` on `<body>`.
- [ ] `tokens.css` and `tokens/tailwind.css` imported immediately after `@import "tailwindcss";` in `src/app/globals.css`.
- [ ] Every layout, card, checkbox, pill, modal, badge, and chart reads semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--foreground)`, `var(--primary)`, `var(--highlight)`, `var(--border)`, `var(--chart-1..5)`) with zero hardcoded `#hex` values in JSX templates.
- [ ] Toggling `[data-theme="dark"]` / `.dark` switches cleanly to `#141210` / `#1f1c19` / `#f5f3ef` / `#f87171` / `#34d399`, and `[data-theme="light"]` restores `#faf8f5` / `#ffffff` / `#1c1917` / `#d93829` / `#059669`.
- [ ] Rounded `0.5rem` (`8px`) cards and tactile buttons plus `9999px` pills enforced cleanly with zero banned classes (`rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `bg-black`, `bg-zinc-950`, indigo/purple/fuchsia gradients).
- [ ] All match percentages, salary ranges, priority codes, task counts, and dates use `font-mono cr-tabular`.

## 2. Motion Choreography, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] Checking off tasks triggers `.cr-checkbox-pop`, cards lift cleanly via `.cr-card`, filter pills glide via `.cr-filter-pill`, SVG match rings transition via `.cr-ring-stroke`, and toasts enter via `.cr-toast-up`.
- [ ] Below-the-fold sections wrap in `<ScrollReveal />` (outer container only for horizontal rails) with **zero** elements remaining at `opacity: 0` after scrolling top-to-bottom.
- [ ] Looping `.cr-skeleton` shimmers pause automatically under `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` keep all content immediately visible and calm.

## 3. Full App Workflow, Keyboard & Interactive Parity (`APP_PATTERNS.md`)
- [ ] `TaskBoardShell`, `PriorityTaskList`, `MatchScoreCard`, and `CommandPalette` deliver observable state changes (add/toggle/filter/delete tasks, save/apply/copy roles, navigate views).
- [ ] Saved preferences (e.g., daily focus cap or minimum match-score threshold) visibly update target workspace screens.
- [ ] Keyboard contract verified: first `Tab` hits `<a href="#main-content">Skip to content</a>`, `Cmd/Ctrl+K` opens `<CommandPalette />`, `↑`/`↓`/`Enter` executes items, and nested `Escape` closes only the topmost overlay while restoring focus.
- [ ] Styled **Loading** (`.cr-skeleton`), **Empty** (recovery CTA), **Error** (`role="alert"` + `Retry`), and **Toast** (`role="status"`) views are implemented.

## 4. Media, Icons, Accessibility & Brand Safety (`ASSETS.md`, `ACCESSIBILITY.md`, `NOTICE.md`)
- [ ] All UI icons import exclusively from `@phosphor-icons/react` with `aria-hidden="true"` on decorative glyphs.
- [ ] Any `<img>` renders a verified local asset (`complete === true && naturalWidth > 0`, explicit dimensions, descriptive `alt`); zero external stock placeholder URLs.
- [ ] `<Sparkline />` and `<MatchScoreCard />` SVG rings expose `role="img"` and descriptive `aria-label`; color is never the sole status indicator.
- [ ] Zero third-party trademarks or company names appear in code, fixtures, or docs; only neutral entities (`Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `example.com`) are used.
- [ ] Verified `0px` horizontal overflow at `390×844` mobile and `1440×900` desktop.

---

## 5. Browser Verification Assertion

```javascript
(() => {
  const brokenImages = Array.from(document.querySelectorAll("img")).filter(
    (img) => !img.complete || img.naturalWidth === 0,
  );
  const stuckReveals = Array.from(document.querySelectorAll(".cr-reveal")).filter(
    (el) => parseFloat(getComputedStyle(el).opacity) === 0,
  );
  const hasOverflow = document.documentElement.scrollWidth > window.innerWidth;
  const styles = getComputedStyle(document.documentElement);
  const tokensOk =
    Boolean(styles.getPropertyValue("--background").trim()) &&
    Boolean(styles.getPropertyValue("--primary").trim()) &&
    Boolean(styles.getPropertyValue("--highlight").trim());
  return brokenImages.length === 0 && stuckReveals.length === 0 && !hasOverflow && tokensOk;
})();
```

---

## 6. Automated CLI & Typecheck Commands

```bash
npx uikits-md check career --dir .
npx tsc --noEmit
npm run build
```

---

## 7. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Career — Tasks & Hiring** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`career layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".cr-reveal"))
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

test("career honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".cr-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
