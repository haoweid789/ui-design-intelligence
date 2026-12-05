# CHECKLIST.md — Prismadb Pre-Flight Anti-Vibecode Verification Gate (v2.2.0)

Verify every item below before shipping any `uikit-prismadb` studio, schema visualizer, query workbench, or developer platform route.

---

## 1. Visual Tokens, Dual-Mode Semantic Variables & Geometry (`DESIGN.md`)
- [ ] `Space_Grotesk` (`--font-space-grotesk`), `Inter` (`--font-inter`), and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded via `next/font/google`, attached to `<html>`, with `.pm-root` on `<body>`.
- [ ] `tokens.css` and `tokens/tailwind.css` imported immediately after your root stylesheet import in `src/app/globals.css`.
- [ ] Every card, drafting backdrop, pill button, code well, badge, modal, and sparkline consumes semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--foreground)`, `var(--pm-pill)`, `var(--primary)`, `var(--highlight)`, `var(--pm-code-bg)`, `var(--border)`, `var(--chart-1)`..`var(--chart-5)`) with **zero** hardcoded `#hex` values in reusable TSX templates.
- [ ] Toggling `[data-theme="dark"]` / `.dark` flips cleanly to `#0c1017` canvas, `#151b26` surface, `#f3f6fa` ink, `#2dd4bf` teal accent (`#0c1017` ink, `10.24:1 AAA`), and `#818cf8` indigo highlight (`#0c1017` ink, `6.39:1 AA`).
- [ ] Light mode preserves `#f9fafb` drafting grain, `#ffffff` stacked paper cards (`0.75rem` / `12px`), `#111827` near-black pills (`#ffffff` ink), and `#0f766e` accessible teal (`5.47:1 AA` with white ink).
- [ ] Zero `lint.json` banned classes (`rounded-3xl`, `shadow-2xl`, `blur-3xl`, `bg-zinc-950`, `bg-neutral-950`, indigo/purple/fuchsia neon gradients).
- [ ] Every query latency (`3.4 ms`), pool ratio (`42/100`), row count (`612,400`), migration ID, and code gutter uses `.pm-mono` (`tabular-nums`).

## 2. Motion Choreography, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] All 5 motion behaviors (`relation-edge-trace`, `card-soft-settle`, `pill-crisp-press`, `migration-step-fade`, `badge-snap`) are implemented cleanly in `tokens.css` and templates.
- [ ] Below-the-fold sections wrap in `<ScrollReveal delayMs={...}>` with immediate mount check, passive scroll fallback, outer-track wrapping for horizontal rails, and **zero** nodes stuck at `opacity: 0`.
- [ ] Repeating ambient animations (`.pm-pulse-dot`, `.pm-skeleton`) pause automatically under `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` keep all content visible and static.

## 3. Interactive Studio Parity & Keyboard Discipline (`APP_PATTERNS.md`, `ACCESSIBILITY.md`)
- [ ] `<OrmStudioShell />` includes `<a href="#main-content">Skip to studio workspace</a>`, independently scrollable `<main id="main-content">`, and collapsible mobile drawer (`role="dialog" aria-modal="true"`) with `Escape` focus restoration.
- [ ] `<SchemaRelationDiagram />` renders a DOM-first Active Relation Graph Bar (zero `<svg><rect><text>` boxes), filters models (`All`, `1:N`, `1:1`, `Indexed`), highlights source/target cards and exact `PK`/`FK` field rows on relation chip or model card click, and copies `schema.pmdb` with polite screen-reader announcement.
- [ ] `<TypedQueryEditor />` switches presets, executes on click and `Cmd/Ctrl+Enter`, renders `Typed Output` / `Generated SQL` / `Explain Plan` tabs, and copies SQL cleanly.
- [ ] `<CommandPalette />` opens via `Cmd/Ctrl+K`, supports `ArrowUp`/`ArrowDown`/`Enter`, clears query on first `Escape` (`stopPropagation()`), closes on second `Escape`, and restores trigger focus.
- [ ] Saved Settings visibly update target screens (project title, default branch, pool cap, read-only guard, Light/Dark theme); styled Loading, Empty, Error (`role="alert"`), and Toast (`role="status"`) views are connected.

## 4. Media, Icons, Data-Viz & Brand Safety (`ASSETS.md`, `DATA_VIZ.md`, `NOTICE.md`)
- [ ] All UI icons import exclusively from `@phosphor-icons/react` (`aria-hidden="true"` on decorative glyphs; `aria-label` on icon-only controls).
- [ ] All raster `<img>` slots load verified local assets (`complete === true && naturalWidth > 0`, explicit dimensions) with zero external stock placeholder URLs.
- [ ] `<Sparkline />` carries `role="img"` + descriptive `aria-label`, and complex charts include `<table className="sr-only">`.
- [ ] Zero third-party trademarks or competitor names exist across templates, schemas, or docs; fixtures use neutral original names (`Prismadb`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `example.com`).

---

## 5. Browser DOM Assertion Snippet (`1440×900` & `390×844`)

```javascript
(() => {
  const broken = Array.from(document.querySelectorAll("img")).filter(
    (img) => !img.complete || img.naturalWidth === 0,
  );
  const stuck = Array.from(document.querySelectorAll(".pm-reveal")).filter(
    (el) => parseFloat(getComputedStyle(el).opacity) === 0,
  );
  const overflow = document.documentElement.scrollWidth > window.innerWidth;
  const styles = getComputedStyle(document.documentElement);
  const tokensOk =
    Boolean(styles.getPropertyValue("--background").trim()) &&
    Boolean(styles.getPropertyValue("--pm-pill").trim()) &&
    Boolean(styles.getPropertyValue("--primary").trim()) &&
    Boolean(styles.getPropertyValue("--highlight").trim());
  return broken.length === 0 && stuck.length === 0 && !overflow && tokensOk;
})();
```

---

## 6. Mandatory Automated CLI & TypeScript Gate

```bash
npx uikits-md check prismadb --dir .
npx tsc --noEmit
npm run build
```

---

## 7. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Prismadb — TypeScript ORM** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`prismadb layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".pm-reveal"))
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

test("prismadb honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".pm-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
