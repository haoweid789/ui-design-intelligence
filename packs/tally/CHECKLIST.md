# CHECKLIST.md — Pre-Flight Verification Gate for `uikit-tally` (v2.2.0)

Run through every gate below before shipping any page or application built with **Tally — Corporate Spend**.

---

## 1. Tokens & Dual-Mode Wiring
- [ ] `tokens.css` and `tokens/tailwind.css` are imported directly after `@import "tailwindcss";`.
- [ ] Both Light (`:root, [data-theme="light"], .light`) and Dark (`[data-theme="dark"], .dark`) palettes are active and tested.
- [ ] Zero hardcoded `#hex` color values appear inside JSX templates or component style props.
- [ ] Acid-lime (`#d9f018` light / `#e4f222` dark) is ALWAYS paired with `#0c0a08` (`var(--primary-foreground)`) — zero white text on acid-lime.
- [ ] Acid-lime is NEVER used as foreground text directly over `#ffffff` or `#f4f2f0`.

## 2. Typography & Geometry Discipline
- [ ] `Inter` (`--font-inter`) and `JetBrains Mono` (`--font-jetbrains-mono`) are loaded and wired on `<html>` / `.tl-root`.
- [ ] Display and section headlines stay at weight `400` (`font-normal`) using the two-tone ink + muted clause split (`var(--foreground)` + `var(--muted-foreground)`).
- [ ] All monetary totals, utilization percentages, APY figures, transaction IDs, and card digits apply `font-mono tabular-nums` (`.tl-tabular`).
- [ ] Radii match the ladder: `6px` (`--radius-btn`) buttons/inputs, `8px` (`--radius-md`) hero CTA & pricing tiers, `12px` (`--radius-card`) warm stone cards & virtual card widgets, `9999px` (`--radius-pill`) charcoal secondary pills & status tags.
- [ ] Zero banned classes (`rounded-3xl`, `bg-black`, `text-black`, `bg-zinc-950`, `shadow-2xl`, indigo/purple/pink gradients).

## 3. Motion & Performance Gate
- [ ] All 5 signature profiles (`ledger-row-snap`, `policy-bar-fill`, `card-metallic-tilt`, `sheet-crisp-reveal`, `approval-check-pop`) use compositor-only `transform` and `opacity`.
- [ ] Ambient specular sheen on `<VirtualCardWidget />` pauses automatically when scrolled offscreen (`[data-offscreen="true"]`).
- [ ] `<ScrollReveal />` uses `html.js-ready .tl-reveal`, immediate mount check, `IntersectionObserver` fallback, and passive scroll listener so zero content stays stuck at `opacity: 0`.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` rules are verified active.

## 4. Accessibility & Keyboard Verification
- [ ] `<a href="#main-content">` skip link is the first focusable node and jumps cleanly to `<main id="main-content">`.
- [ ] `Cmd/Ctrl+K` opens `<CommandPalette />`; `ArrowUp`/`ArrowDown`/`Enter` navigate and trigger items.
- [ ] Nested `Escape` closes only the topmost overlay (`stopPropagation`) and restores focus to its trigger button.
- [ ] `:focus-visible` outlines render at `>= 3:1` contrast (`#1a1919` light / `#e4f222` dark) and `@media (forced-colors: active)` preserves boundaries.
- [ ] Every `<img>` has an `alt` attribute; every decorative Phosphor icon has `aria-hidden="true"`.

## 5. Responsive, Brand-Safety & CLI Lint Gate
- [ ] Zero horizontal overflow (`scrollWidth <= innerWidth`) at `390×844` (Mobile), `768×1024` (Tablet), and `1440×900` (Desktop).
- [ ] All icons come exclusively from `@phosphor-icons/react`.
- [ ] Zero third-party trademarks, competitor brand names, external placeholder image URLs, or empty mock-image blocks remain.
- [ ] `npx uikits-md@latest check tally` exits with `0` errors and `0` warnings.
- [ ] `tsc --noEmit` compiles all templates cleanly under strict TypeScript.

---

## 6. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Tally — Corporate Spend** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`tally layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".crisp-reveal"))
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

test("tally honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".crisp-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
