# CHECKLIST.md — Aperture Generative Cinema Pre-Flight Gate (v2.2.0)

Verify every binary gate below before shipping any UI built with `uikit-aperture`.

---

## 1. Visual Tokens, Dual-Mode Parity & Typography (`DESIGN.md`)
- [ ] `Space_Grotesk` (`--font-space-grotesk`), `Inter` (`--font-inter`), and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded and attached to `<html>`.
- [ ] `tokens.css` (and optionally `tokens/tailwind.css`) imported with full `:root` / `[data-theme="dark"]` / `.dark` AND `[data-theme="light"]` / `.light` parity.
- [ ] Zero hardcoded `#hex` color literals inside component TSX—every surface, border, text role, badge, and chart binds to CSS custom properties (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--foreground)`, `var(--primary)`, `var(--ap-rose)`, `var(--chart-1..5)`).
- [ ] Dark primary `#818cf8` always pairs with dark `#0a0c14` ink (`var(--primary-foreground)`); Light primary `#4f46e5` pairs with `#ffffff` ink.
- [ ] Zero banned classes (`rounded-3xl`, `bg-slate-900`, generic indigo/purple/pink CSS gradients).
- [ ] Every timecode, seed, CFG number, aspect ratio, FPS figure, and credit readout renders in `JetBrains Mono` with `tabular-nums`.

## 2. Motion Choreography, Offscreen Pause & Visibility (`MOTION.md`)
- [ ] All 5 cinema `@keyframes` (`apShutterReveal`, `apScrubGlide`, `apPillGlow`, `apRenderSweep`, `apSkeletonPulse`) connected to hero frames, active timeline clips, pill trays, and loading states.
- [ ] Ambient `.ap-pill-glow`, `.ap-render-sweep`, and `.ap-skeleton` elements toggle `[data-offscreen="true"]` via `IntersectionObserver` when scrolled out of view.
- [ ] `<ScrollReveal />` performs immediate mount viewport check (`getBoundingClientRect().top < window.innerHeight - 24`), wraps outer horizontal scroll tracks (never individual off-screen clips), and leaves **zero** elements stuck at `opacity: 0`.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` keep all content immediately visible and static when requested.

## 3. Studio Interactivity & State Completeness (`APP_PATTERNS.md`)
- [ ] `<PromptParameterDeck />` interactively updates prompt text, aspect presets, CFG slider, seed lock/shuffle, and camera motion selector, and submits live generation payloads.
- [ ] `<StoryboardTimelineRail />` supports clip selection, `Space` play/pause, `ArrowLeft` / `ArrowRight` scrubbing, and live cinema-rose playhead movement.
- [ ] `<CommandPalette />` opens via `⌘ K` / button trigger, filters synchronously, navigates via `ArrowUp` / `ArrowDown`, and implements two-stage nested `Escape`.
- [ ] Saved Settings (default aspect, FPS, theme mode) visibly propagate to Studio Workspace and Timeline screens.
- [ ] Loading (`.ap-skeleton`), Empty (one-click reset/preset), Error (`var(--destructive)` + Retry), and Toast notifications exist for data-backed views.

## 4. Icons, Media & Responsive Layout (`ASSETS.md`)
- [ ] All UI icons come exclusively from `@phosphor-icons/react`.
- [ ] Every `<img>` resolves with `complete === true && naturalWidth > 0`, explicit aspect framing, and descriptive `alt` text (zero external stock placeholder URLs or bare placeholder copy blocks).
- [ ] Verified at `390×844` mobile and `1440×900` desktop with `0px` horizontal overflow (`scrollWidth <= innerWidth`), collapsing sidebars cleanly on mobile.

## 5. Accessibility & Brand Hygiene (`ACCESSIBILITY.md`, `DATA_VIZ.md`, `NOTICE.md`)
- [ ] `<a href="#main-content">` skip link is the first focusable control on every route and pairs with `<main id="main-content">`.
- [ ] `:focus-visible` shows `2px solid var(--focus-ring)` and `@media (forced-colors: active)` preserves crisp structural edges.
- [ ] `<Sparkline />` components provide `role="img"`, `aria-label`, and a sibling `<table className="sr-only">` data table.
- [ ] Zero third-party trademarks, company names, or borrowed documentation prose anywhere in the project.

---

## 6. Runtime Verification Snippet

```js
// Assert 0 broken images, 0 stuck .ap-reveal nodes, 0px horizontal overflow, and active Aperture CSS tokens
(() => {
  const brokenImgs = Array.from(document.querySelectorAll("img"))
    .filter((img) => !img.complete || img.naturalWidth === 0);
  const stuckReveals = Array.from(document.querySelectorAll(".ap-reveal"))
    .filter((el) => parseFloat(getComputedStyle(el).opacity) < 0.99);
  const overflowX = document.documentElement.scrollWidth > window.innerWidth;
  const hasTokens = getComputedStyle(document.documentElement)
    .getPropertyValue("--ap-indigo").trim().length > 0;
  return {
    ok: brokenImgs.length === 0 && stuckReveals.length === 0 && !overflowX && hasTokens,
    brokenImgs: brokenImgs.length,
    stuckReveals: stuckReveals.length,
    overflowX,
    hasTokens,
  };
})();
```

---

## 7. Automated CLI & TypeScript Gate
- [ ] Run `npx uikits-md check aperture --dir .` and confirm `0` errors.
- [ ] Run `tsc --noEmit` and production build with `0` TypeScript or runtime errors.

---

## 8. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Aperture — Generative Cinema** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`aperture layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".ap-reveal"))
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

test("aperture honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".ap-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
