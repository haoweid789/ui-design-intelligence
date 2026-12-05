# CHECKLIST.md — Zephyr — Inference Cloud Pre-Flight Verification Gate (v2.2.0)

Complete every check below before shipping any application or preview authored with `uikit-zephyr`.

---

## 1. Tokens, Polarity & Razor `2px` Geometry (`DESIGN.md`)
- [ ] `Space_Grotesk` (`--font-space-grotesk`), `Inter` (`--font-inter`), and `IBM_Plex_Mono` (`--font-ibm-plex-mono`) loaded via `next/font/google`, attached to `<html>`, and `.zp-root` applied on `<body>`.
- [ ] `tokens.css` and `tokens/tailwind.css` imported directly after `@import "tailwindcss";` in `src/app/globals.css`.
- [ ] All JSX templates use semantic CSS custom properties (`var(--background)`, `var(--surface)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--primary-foreground)`, `var(--highlight)`, `var(--border)`, `var(--chart-1..5)`) with zero hardcoded `#hex` values.
- [ ] Dark default (`:root` / `[data-theme="dark"]` / `.dark`) renders `#0a0a0c` / `#141418` / `#f4f4f6` / `#f97316` (`#0a0a0c` AAA ink), and `[data-theme="light"]` / `.light` switches cleanly to `#f7f7f9` / `#ffffff` / `#0e0e11` / `#c2410c` (`#ffffff` AA ink).
- [ ] Zero white text on dark `#f97316` Signal Orange or `#a78bfa` Violet fills.
- [ ] Razor `2px` (`0.125rem`) geometry enforced everywhere (`0px` on meter tracks and section seams, `4px` absolute ceiling on modals) with zero banned classes (`rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `rounded-full`, `shadow-xl`, `shadow-2xl`, `blur-3xl`, `bg-slate-900`, `bg-zinc-950`, generic indigo/purple/pink gradients).
- [ ] All throughput (`tok/s`), `TTFT`, `ITL`, VRAM, temperature, and pricing values use `IBM Plex Mono` with `tabular-nums`.

## 2. Motion, Offscreen Pause & No-JS Safety (`MOTION.md`)
- [ ] Below-the-fold modules wrap in `<ScrollReveal delayMs={...}>` with `45ms`–`65ms` stagger, immediate mount viewport check, passive scroll fallback, and **zero** `.zp-reveal` nodes stranded at `opacity: 0`.
- [ ] Horizontal `overflow-x-auto` tables and strips wrap the outer container (never individual off-screen right cards).
- [ ] All 5 signature motion primitives verified visibly: `blueprint-scan-in`, `cluster-cell-snap`, `bar-calibrate-ease`, `tab-underline-draw`, and `metric-tick-flash`.
- [ ] Ambient animations pause automatically under `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` render full content statically with zero stuck opacity.

## 3. Interactive Controls, Keyboard & App States (`APP_PATTERNS.md`, `ACCESSIBILITY.md`)
- [ ] `<InferenceCloudShell>`, `<GpuClusterMatrix>`, `<ThroughputBenchmarkTable>`, and `<CommandPalette>` wire every control to real observable state.
- [ ] Skip link (`<a href="#main-content">Skip to content</a>`) is the first focusable element on every route; active nav links set `aria-current="page"`.
- [ ] Keyboard contract verified: `Cmd/Ctrl+K` opens `<CommandPalette>`, `ArrowUp`/`ArrowDown`/`Enter` navigates/executes, Arrow keys traverse GPU rack cells, nested `Escape` closes only the topmost overlay, and mobile drawers trap and restore focus.
- [ ] Saved Settings (theme polarity, default precision filter, table density, latency alert threshold) visibly propagate to target views.
- [ ] Styled **Loading Skeleton** (`.zp-skeleton`), **Empty State** (with filter reset CTA), **Error Banner** (`var(--destructive)` + `Retry`), and **Toast** (`role="status"`) ship for async views.
- [ ] `:focus-visible` (`2px solid var(--focus-ring)`) and `@media (forced-colors: active)` verified cleanly.

## 4. Media, Icons, Responsiveness & Brand Safety (`ASSETS.md`, `DATA_VIZ.md`, `NOTICE.md`)
- [ ] Icons import exclusively from `@phosphor-icons/react` (`aria-hidden="true"` on decorative glyphs).
- [ ] Zero third-party trademarks, competitor names, external stock placeholder image URLs, or empty grey media blocks anywhere in code or docs.
- [ ] `<Sparkline>` sets `role="img"` + descriptive `aria-label`, and `<GpuClusterMatrix>` includes a visually hidden `<table className="sr-only">` summary.
- [ ] Zero horizontal overflow verified at desktop (`1440×900`) and mobile (`390×844`).

---

## 5. Automated Verification Commands

```bash
npx uikits-md check zephyr --dir .
npx tsc --noEmit
npm run build
```

---

## 6. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Zephyr — Inference Cloud** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`zephyr layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".zp-reveal"))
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

test("zephyr honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".zp-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
