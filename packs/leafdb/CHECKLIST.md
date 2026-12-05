# CHECKLIST.md — Leafdb Pre-Flight Verification Gate (v2.2.0)

Verify every binary check below before shipping any cloud document database console, aggregation studio, or landing page built with `uikit-leafdb`.

---

## 1. Visual Tokens, Typography & Contrast (`DESIGN.md`)
- [ ] `Inter` (`400`, `500`, `600`, `--font-inter`), `JetBrains_Mono` (`400`, `500`, `600`, `--font-jetbrains-mono`), and `Instrument_Serif` (`400`, normal + italic, `--font-instrument-serif`) are loaded via `next/font/google`, attached to `<html>`, and paired with `.lf-root` on `<body>`.
- [ ] Dark default (`:root, [data-theme="dark"], .dark`) renders `#001e2b` evergreen-slate ground, `#062a3a` canopy cards, `#f2f8f5` ink (`15.99:1 AAA`), `#00684a` deep forest badges, and `#00ed64` spring-leaf pills paired **exclusively** with `#001e2b` ink (`10.89:1 AAA`).
- [ ] Light mode (`[data-theme="light"], .light`) renders `#ffffff` canvas, `#f5f9f7` surface cards, `#001e2b` ink (`17.20:1 AAA`), and `#00684a` accessible forest primary pills (`#ffffff` ink, `6.82:1 AA`).
- [ ] Cards, inputs, and pipeline wells maintain `0.5rem` (`8px`, `var(--radius)`) corners while primary and secondary buttons remain crisp full pills (`rounded-full`).
- [ ] Zero banned classes (`rounded-3xl`, `rounded-2xl`, `shadow-2xl`, `bg-black`, `text-black`, `bg-zinc-950`, `bg-slate-950`, `blur-3xl`, neon vibecode gradients) appear in any file.

## 2. Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] All 5 registered motion profiles (`stage-pipe-flow`, `leaf-pulse-glow`, `doc-tree-expand`, `shard-bar-calibrate`, `drawer-smooth-slide`) plus `.lf-skeleton` are active via `tokens.css`.
- [ ] Above-the-fold hero headings and studio shells paint immediately without `opacity: 0` gates.
- [ ] Below-the-fold `<ScrollReveal />` sections resolve cleanly with **zero** stuck `.lf-reveal:not(.is-in)` nodes after scrolling.
- [ ] Repeating ambient animations (`.lf-pipe-flow`, `.lf-leaf-pulse`, `.lf-skeleton`) pause automatically when `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` disables all motion in CSS and short-circuits `ScrollReveal.tsx`; `@media (scripting: none)` keeps content visible.

## 3. Application Patterns & Interactive Controls (`APP_PATTERNS.md`)
- [ ] `<DocumentDbShell />` connects evergreen topbar chrome, tier switching (`Dedicated M40`/`Serverless`), active nav (`aria-current="page"`), collapsible mobile drawer (`Esc` + focus restore), and `Deploy Shard` pill CTA.
- [ ] `<AggregationPipelineCard />` supports preset switching, adding/toggling stages, live JSON editing, `Cmd/Ctrl+Enter` execution, `.lf-pipe-flow` rail, expandable JSON trees (`.lf-doc-expand`), `Documents`/`Raw JSON`/`Explain Stats` tabs, and Loading/Empty/Error states.
- [ ] `<ClusterTopologyGrid />` supports status filters, text search, `.lf-shard-bar` storage/memory gauges, `Rebalance Shards`, `Step Down Primary`, and slide-open `.lf-drawer-slide` Node Inspector Drawer (`Esc` closes + restores focus).
- [ ] `<CommandPalette />` opens via `Cmd/Ctrl+K`, supports `ArrowUp`/`ArrowDown`/`Enter`, and enforces nested `Escape` (clears filter query first, then closes and restores trigger focus).
- [ ] Cluster settings mutations visibly propagate to target studio views (cluster title, deployment tier, slow query threshold, strict JSON validation, theme polarity).

## 4. Accessibility, Icons & Brand Hygiene (`ACCESSIBILITY.md`, `ASSETS.md`)
- [ ] Every route includes `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">`.
- [ ] Zero hardcoded `#hex` colors appear in reusable TSX templates; all icons import exclusively from `@phosphor-icons/react`.
- [ ] Zero horizontal overflow (`scrollWidth <= innerWidth`) verified at both `1440×900` desktop and `390×844` mobile.
- [ ] `@media (forced-colors: active)` maps borders and focus rings to `CanvasText` and `Highlight`.
- [ ] Zero third-party brands, trademarks, or external stock placeholder URLs exist anywhere in the pack or generated project.

## 5. Automated Verification Commands
```bash
# 1. Anti-vibecode & token lint verification
npx uikits-md check leafdb --dir .

# 2. Strict TypeScript compilation check
./node_modules/.bin/tsc --noEmit
```

---

## 6. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Leafdb — Document Database** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`leafdb layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".lf-reveal"))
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

test("leafdb honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".lf-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
