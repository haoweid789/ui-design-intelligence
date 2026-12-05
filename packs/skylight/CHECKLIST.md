# CHECKLIST.md — Skylight Pre-Flight Verification Gate (v2.2.0)

Run every verification gate below before shipping any conversational assistant, hero prompt lobby, or persona directory built with `uikit-skylight`.

---

## 1. Visual Tokens, Dual-Mode Semantic Variables & Geometry (`DESIGN.md`)
- [ ] `Plus_Jakarta_Sans` (`--font-plus-jakarta-sans`) and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded via `next/font/google`, attached to `<html>`, with `.sk-root` applied on `<body>`.
- [ ] `tokens.css` and `tokens/tailwind.css` imported immediately after `@import "tailwindcss";` in `src/app/globals.css` with all required tokens present (`--background`, `--foreground`, `--surface`, `--primary`, `--accent`, `--highlight`, `--border`, `--sk-glass`, `--sk-sky-haze`).
- [ ] Every shell, composer, bubble, persona card, drawer, badge, and chart reads semantic CSS variables (`var(--...)`) with zero hardcoded `#hex` color utilities in reusable TSX templates.
- [ ] Toggling `[data-theme="dark"]` / `.dark` switches cleanly to Midnight Sky (`#0d111a` / `#151c29` / `#f1f5f9` / `#60a5fa`), and `[data-theme="light"]` / `.light` restores Pale Sky (`#f4f8ff` / `#ffffff` / `#18181b` / `#2563eb`).
- [ ] Royal sky blue (`--primary`) stays reserved for the circular send button, active reasoning/search chips, and focus rings; decisive near-black pills (`--highlight`) anchor primary workspace CTAs.
- [ ] Rounded geometry (`1rem` cards, `1.5rem` frosted prompt composer, `0.75rem` controls, `9999px` pills) enforced with zero banned classes (`rounded-3xl`, `rounded-2xl`, `bg-black`, `bg-zinc-950`, `shadow-2xl`, purple/indigo/fuchsia gradients).
- [ ] All token counts, context windows, latencies, citation numbers, and prices render in `font-mono tabular-nums`.

## 2. Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] Below-the-fold sections wrap in `<ScrollReveal delayMs={...}>` with mount viewport check, passive scroll fallback, and **zero** nodes stuck at `opacity: 0` after scrolling top-to-bottom.
- [ ] Horizontal `overflow-x-auto` prompt or persona carousels wrap the outer scroll container in `<ScrollReveal>` (never individual off-screen cards).
- [ ] All 5 signature motion primitives (`sky-halo-drift`, `bubble-pop-in`, `composer-focus-expand`, `persona-hover-lift`, `stream-dot-pulse`) animate compositor-only properties (`transform`, `opacity`).
- [ ] Ambient `.sk-sky-halo-orb`, `.sk-stream-dot`, and `.sk-skeleton-bar` animations pause automatically under `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` keep all content immediately visible and static with zero `filter: blur()` reveal lag.

## 3. Interactive App Workflows & Keyboard Hygiene (`APP_PATTERNS.md`)
- [ ] `<ChatCompanionShell>`, `<GlassPromptComposer>`, `<PersonaCardGrid>`, and `<CommandPalette>` implement live observable behavior.
- [ ] Desktop zinc sidebar collapses horizontally without losing active session state; mobile conversation drawer defaults closed, uses `role="dialog" aria-modal="true"`, closes on `Escape`, and restores focus to its toggle button.
- [ ] Prompt composer handles `Enter` send / `Shift+Enter` newline, toggles `Deep Reason` & `Web Search` (`aria-pressed`), switches models, updates live token counts, copies replies safely, and exposes an accessible stop button during streaming.
- [ ] Settings changes (default model, `Deep Reason`, `Web Search`, theme) visibly propagate to workspace screens; Danger Zone requires explicit typed confirmation.
- [ ] Styled **Loading Skeleton** (`.sk-skeleton-bar`), **Empty State** (dashed frame + reset CTA), **Error Banner** (`var(--destructive)` + `Retry`), and **Toast** (`role="status"`) ship for async views.

## 4. Media, Icons, Responsiveness & Brand Safety (`ASSETS.md`, `NOTICE.md`)
- [ ] All UI icons import exclusively from `@phosphor-icons/react` (`aria-hidden="true"` on decorative icons); zero third-party trademarks or external stock placeholder URLs.
- [ ] Any raster `<img>` renders a verified local `/media/skylight-*.webp` or `/generated/skylight-*.webp` asset with `complete === true && naturalWidth > 0`, explicit dimensions, and descriptive `alt` text.
- [ ] Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`) verified at `1440×900` and `390×844`.
- [ ] Sample names use approved neutral entities (`Skylight`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Loomis`, `example.com`).

## 5. Accessibility & Data-Viz Gate (`ACCESSIBILITY.md`, `DATA_VIZ.md`)
- [ ] Universal skip link (`<a href="#main-content">Skip to content</a>`) is the first focusable element; active nav links set `aria-current="page"`.
- [ ] Message streams use `aria-live="polite"`, streaming status uses `role="status"`, and `<Sparkline>` exposes `role="img"` + descriptive `aria-label` (multi-series charts paired with `<table className="sr-only">`).
- [ ] `:focus-visible` (`2px solid var(--focus-ring)`) and `@media (forced-colors: active)` verified cleanly.

---

## 6. Automated Runtime Verification Snippet

Verify at both `1440×900` and `390×844` in a headless browser session:

```js
(() => {
  const broken = Array.from(document.querySelectorAll("img")).filter(
    (img) => !img.complete || img.naturalWidth === 0,
  );
  const stuck = Array.from(document.querySelectorAll(".sk-reveal")).filter(
    (el) => parseFloat(getComputedStyle(el).opacity) === 0,
  );
  const overflow = document.documentElement.scrollWidth > window.innerWidth;
  const styles = getComputedStyle(document.documentElement);
  const tokensOk = ["--background", "--surface", "--primary", "--highlight", "--sk-glass"].every(
    (tok) => Boolean(styles.getPropertyValue(tok).trim()),
  );
  return { ok: broken.length === 0 && stuck.length === 0 && !overflow && tokensOk, broken: broken.length, stuck: stuck.length, overflow, tokensOk };
})();
```

---

## 7. Automated Anti-Vibecode CLI & Typecheck Gate

Run all three verification commands and resolve every error before handoff:

```bash
npx uikits-md check skylight --dir .
npx tsc --noEmit
npm run build
```

---

## 8. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Skylight — Conversational AI** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`skylight layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".sk-reveal"))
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

test("skylight honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".sk-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
