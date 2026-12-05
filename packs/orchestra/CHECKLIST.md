# CHECKLIST.md — Orchestra Pre-Flight Verification Gate (v2.2.0)

Verify every binary gate below before shipping any page, workbench, or component library built with `uikit-orchestra`.

---

## 1. Visual Tokens, Typography & Geometry (`DESIGN.md`)
- [ ] `Inter` (`200`, `300`, `400`, `500`, `600`, `--font-inter`) and `JetBrains_Mono` (`400`, `500`, `600`, `--font-jetbrains-mono`) are loaded via `next/font/google` and attached to `<html>` with `.oc-root` on `<body>`.
- [ ] Dark default (`:root, [data-theme="dark"], .dark`) renders `#090d12` void canvas, `#111822` elevated decks, `#edf2f7` ink, `#38bdf8` ice-blue primary paired with `#07131c` AAA ink (`8.76:1`), `#10b981` emerald active steps, and `rgba(237, 242, 247, 0.10)` hairlines.
- [ ] Light mode (`[data-theme="light"], .light`) renders `#f7fafc` ice-paper canvas, `#ffffff` decks, `#0f172a` slate ink, `#0284c7` accent, and `#0369a1` AA primary buttons (`5.93:1` with `#ffffff`).
- [ ] Hero headlines use ultra-light `Inter` (`weight 200`, `-0.03em` tracking); all buttons, nav items, eyebrows, span IDs, latencies, and token tallies enforce `.oc-mono` (`font-mono tabular-nums`).
- [ ] Zero banned classes (`rounded-3xl`, `rounded-2xl`, `bg-slate-900`, `bg-indigo-600`, `shadow-2xl`, `blur-3xl`, vibecode gradients) appear in any file.

## 2. Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] All 5 motion profiles (`trace-edge-flow`, `span-bar-expand`, `node-ring-pulse`, `drawer-crisp-slide`, `log-line-append`) plus `.oc-skeleton` are active via `tokens.css`.
- [ ] Above-the-fold hero headings and primary shells render immediately without `opacity: 0` blocking gates.
- [ ] Below-the-fold `<ScrollReveal />` blocks resolve cleanly with **zero** stuck `.oc-reveal:not(.is-in)` nodes after full scroll.
- [ ] Ambient repeating animations (`.oc-trace-edge`, `.oc-node-ring`, `.oc-skeleton`) pause offscreen via `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` disables all animations/transitions in CSS and short-circuits `ScrollReveal.tsx` in React; `@media (scripting: none)` preserves full visibility.

## 3. Application Patterns & Interactive Controls (`APP_PATTERNS.md`)
- [ ] `<AgentGraphShell />` wires environment switching (`prod`/`stage`), active nav (`aria-current="page"`), collapsible mobile drawer (`Esc` + focus restore), and a single primary `Run Graph` CTA.
- [ ] `<TraceWaterfallPanel />` renders DOM-first interactive execution node cards (zero `<svg><rect><text>` boxes) with dedicated hop-latency `.oc-trace-edge` gutters synchronized with parent expand/collapse, span-kind filter tabs, click-to-inspect payload drawer, live log appending, plus styled Loading, Empty, and Error states.
- [ ] `<ToolConnectorMatrix />` supports category tabs, search filtering, live connector bind/unbind toggles (`aria-pressed`), and a DOM-first router-to-sandbox topology header with dedicated `.oc-trace-edge` hairline gutter.
- [ ] `<CommandPalette />` opens on `Cmd/Ctrl+K`, supports `ArrowUp`/`ArrowDown`/`Enter`, and implements nested `Escape` (clears non-empty query first, then closes and restores focus).
- [ ] Settings mutations visibly update target workspace screens (workspace title, environment, theme polarity, guardrail badges).

## 4. Accessibility, Icons & Brand Safety (`ACCESSIBILITY.md`, `ASSETS.md`)
- [ ] Every page opens with `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">`.
- [ ] Zero hardcoded `#hex` colors appear in reusable TSX templates; all icons import exclusively from `@phosphor-icons/react`.
- [ ] Zero horizontal overflow (`scrollWidth <= innerWidth`) verified at both `1440×900` desktop and `390×844` mobile.
- [ ] `@media (forced-colors: active)` maps borders and focus rings to `CanvasText` and `Highlight`.
- [ ] Zero third-party brands, trademarks, or external stock placeholder URLs exist anywhere in the pack or generated app.

## 5. Automated Verification Commands
```bash
# 1. Anti-vibecode & token compliance check
npx uikits-md check orchestra --dir .

# 2. Strict TypeScript type check
./node_modules/.bin/tsc --noEmit
```

---

## 6. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Orchestra — Agent Graph** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`orchestra layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".oc-reveal"))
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

test("orchestra honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".oc-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
