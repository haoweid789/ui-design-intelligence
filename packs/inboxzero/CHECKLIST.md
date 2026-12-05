# CHECKLIST.md — Inboxzero Pre-Flight Verification Gate (v2.2.0)

Complete every binary verification item below before marking any `uikit-inboxzero` implementation ready for release.

---

## 1. Tokens, Contrast & Structural Grammar (`DESIGN.md`)
- [ ] `Inter` (`--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) are loaded and `.iz-root` is applied to the root surface.
- [ ] Dark default (`:root, [data-theme="dark"], .dark`) sets `#0c0b10` canvas, `#16151d` list/rail, `#1e1c28` hover/popover, `#272434` selected/kbd, `#f4f3f8` ink, `#7c3aed` `--accent` (`5.70:1 AA` with `#ffffff`), `#8b5cf6` `--iz-violet`, and `#3b82f6` `--highlight`.
- [ ] Light mode (`[data-theme="light"], .light`) sets `#ffffff` canvas, `#f6f6fa` rail/list, `#16151d` ink (`18.12:1 AAA`), `#6d28d9` `--accent` (`7.10:1 AAA`), and `#2563eb` `--highlight`.
- [ ] Zero hardcoded `#hex` colors or `#hex` fallbacks inside `var(...)` appear in any of the 7 TSX templates.
- [ ] Zero banned classes (`rounded-3xl`, `rounded-2xl`, `shadow-xl`, `blur-3xl`, `bg-gradient-to-r from-indigo-500`, `from-purple-500`) exist anywhere in CSS or TSX files.
- [ ] Every timestamp, clip duration (`01:42`), KPI metric, unread badge count, and price enforces `font-mono tabular-nums`.

## 2. Motion, Offscreen Pause & Zero Stuck Reveals (`MOTION.md`)
- [ ] `tokens.css` defines compositor-only keyframes for `izTriageSwipeSnap`, `izKbdHintFade`, `izVioletCrownBreathe`, `izThreadPaneSlide`, `izClipWavePulse`, `izReveal`, `izCmdkPop`, and `izSkeletonPulse`.
- [ ] Above-the-fold hero copy and primary workspace chrome render immediately without blocking scroll reveals.
- [ ] Below-the-fold `<ScrollReveal />` elements settle cleanly with zero nodes stuck at `opacity: 0` after scrolling top-to-bottom.
- [ ] Offscreen ambient animations (`.iz-crown-breathe`, `.iz-clip-wave`, `.iz-skeleton`) pause via `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` are present in `tokens.css` and honored in `ScrollReveal.tsx`.

## 3. Keyboard Velocity, Async Clips & Live Settings (`APP_PATTERNS.md`)
- [ ] `J`/`K` (`ArrowDown`/`ArrowUp`), `E` (Archive), `H` (Snooze), and `R` (Reply) operate smoothly in `<TriageMessageList />` without hijacking text input focus.
- [ ] `⌘K` / `Ctrl+K` opens `<CommandPalette />` with `.iz-cmdk-pop`, keyboard navigation, `Enter` execution, and `Escape` focus restoration.
- [ ] `<AsyncClipRecorderCard />` handles idle/recording/ready/playing states, chapter jumps, waveform pulse, and `Copy clip link` feedback.
- [ ] Workspace settings visibly update live target screens (theme switch, keycap hints, auto-advance toggle, split-inbox tabs).
- [ ] Loading (`.iz-skeleton`), Empty (`Inbox zero achieved`), Error (`Retry sync`), and Toast (`role="status"` + `Undo`) states are styled and interactive.

## 4. Accessibility, Icons & Responsive Gate (`ACCESSIBILITY.md`, `ASSETS.md`)
- [ ] Skip-to-content link targets `#main-content` on every page; active nav rows set `aria-current="page"`; overlays use `role="dialog"` + `aria-modal="true"`.
- [ ] `@media (forced-colors: active)` remaps borders and focus outlines to system colors.
- [ ] 100% of UI icons come from verified `@phosphor-icons/react` exports; zero external stock placeholder links or broken `<img>` tags (`naturalWidth > 0`).
- [ ] Zero horizontal overflow (`scrollWidth <= innerWidth`) verified at `1440×900`, `768×1024`, and `390×844` with collapsible sidebar drawer.

## 5. Brand Safety, Build & CLI Verification Gate
- [ ] Zero third-party brand names, competitor trademarks, or proprietary font names appear in any of the 27 files.
- [ ] All 27 files match `meta.json` `files` 1:1 and all 4 JSON files (`meta.json`, `lint.json`, `tokens/tokens.json`, `tokens/figma-variables.json`) parse cleanly.
- [ ] `npx uikits-md check inboxzero --dir .` returns `0` errors.
- [ ] `tsc --noEmit` exits `0` with strict TypeScript enabled.

## 6. Automated Browser Verification Assertion

```javascript
// Verify zero broken images, zero stuck reveals, and zero horizontal overflow
const ok = (() => {
  const broken = [...document.querySelectorAll("img")].filter(
    (img) => !img.complete || img.naturalWidth === 0
  );
  const stuck = [...document.querySelectorAll(".iz-reveal")].filter(
    (el) => getComputedStyle(el).opacity === "0"
  );
  const overflow = document.documentElement.scrollWidth > window.innerWidth;
  return broken.length === 0 && stuck.length === 0 && !overflow;
})();
if (!ok) throw new Error("Inboxzero pre-flight visual gate failed");
```

---

## 7. Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Inboxzero — Velocity Comms** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`inboxzero layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".iz-reveal"))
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

test("inboxzero honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".iz-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
