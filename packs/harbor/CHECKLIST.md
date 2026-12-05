# CHECKLIST.md — Harbor — Container Platform Pre-Flight Gate (v2.2.0)

Verify every item below before declaring any Harbor UI build complete.

## 1. Tokens, Modes & Contrast
- [ ] `tokens.css` and `tokens/tailwind.css` imported in root stylesheet.
- [ ] Zero hardcoded `#hex` colors, `bg-black`, `text-black`, or `bg-zinc-950` in TSX templates.
- [ ] Light mode renders `#faf9f7` warm off-white ground, `#ffffff` cards, `#141923` ink, `#1d63ed` primary (`#ffffff` ink, `5.17:1 AA`).
- [ ] Dark mode renders `#0d1117` canvas, `#151b24` cards, `#f1f5f9` ink, `#3b82f6` primary (`#0d1117` ink, `5.15:1 AA`).
- [ ] Single engineering-blue filled CTA per action cluster, paired with matched-height outlined control.

## 2. Typography & Tabular Precision
- [ ] `Space Grotesk`, `Inter`, and `JetBrains Mono` loaded in root layout and bound to `--font-display`, `--font-sans`, `--font-mono`.
- [ ] Display headlines use `Space Grotesk` weight `400` with tight negative tracking; oversized stats use weight `300`.
- [ ] Every OCI layer size, SHA256 digest, port mapping, cache percentage, CPU/RAM metric, and CLI chip uses `.hb-mono` (`tabular-nums`).

## 3. Motion & Performance
- [ ] All 5 registered behaviors implemented: `layer-bar-stack`, `container-status-pulse`, `band-contrast-rise`, `cmd-copy-confirm`, `panel-crisp-open`.
- [ ] Repeating pulses (`.hb-status-pulse`, `.hb-skeleton`) pause when `[data-offscreen="true"]`.
- [ ] `.hb-reveal` stays visible with JS disabled (`@media (scripting: none)`) and `<ScrollReveal />` checks initial viewport on mount.
- [ ] `@media (prefers-reduced-motion: reduce)` disables transforms, reveals, and pulses.

## 4. Accessibility & Interaction
- [ ] Skip link (`<a href="#main-content">Skip to content</a>`) is the first focusable element; `<main id="main-content">` exists on every page.
- [ ] `CommandPalette` supports `Cmd/Ctrl+K`, `ArrowUp`/`ArrowDown`, `Enter`, and nested `Escape` (clear query → close & restore focus).
- [ ] Status badges always pair color with a verified `@phosphor-icons/react` icon and text label.
- [ ] Copy buttons announce confirmation via `aria-live="polite"`.
- [ ] Loading (`.hb-skeleton`), Empty, and Error states shipped on data views.

## 5. Responsive, Brand-Safety & Automated Checks
- [ ] Zero horizontal overflow at `390×844`, `768×1024`, and `1440×900`; sidebar collapses cleanly on mobile.
- [ ] Exclusive verified `@phosphor-icons/react` icons; zero external placeholder URLs; zero third-party brand names.
- [ ] `npx uikits-md check harbor --dir .` exits `0` with `0` errors.
- [ ] `tsc --noEmit` exits `0` with strict TypeScript enabled.

---

## 6. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Harbor — Container Platform** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`harbor layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".hb-reveal"))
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

test("harbor honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".hb-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
