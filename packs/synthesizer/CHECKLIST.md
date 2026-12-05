# CHECKLIST.md — Synthesizer (`uikit-synthesizer` v2.2.0)

Pre-flight verification gate before shipping any `Synthesizer — AI Voice Lab` surface:

- [ ] **Typography Loaded**: `Instrument Serif` (`400` only), `Plus Jakarta Sans` (`400–700`), and `JetBrains Mono` (`400–600`) loaded and bound via `--font-display`, `--font-sans`, `--font-mono`.
- [ ] **Dual-Mode Tokens Active**: Both default Dark (`#0c0c0e` / `#16161a` / `#f5f5f7` / `#38bdf8`) and Light companion (`#fafaf9` / `#ffffff` / `#101014` / `#0369a1`) render cleanly with zero hardcoded `#hex` inside reusable TSX templates.
- [ ] **Specular Hero Deck Present**: Flagship Hero Deck includes specular top hairline (`inset 0 1px 0 rgba(255, 255, 255, 0.14)`), voice sample tabs, live prompt textarea, Play/Pause pill, and procedural `<canvas>` waveform.
- [ ] **Contrast Verified**: Inverted ivory pill uses `#0c0c0e` ink (`18.63:1 AAA`); `#38bdf8` sky pills use `#0c0c0e` ink (`9.75:1 AAA`); Light mode sky uses `#0369a1` with `#ffffff` ink (`5.93:1 AA`).
- [ ] **Motion & Reduced Motion**: All 5 registered primitives active; offscreen canvas loops pause via `IntersectionObserver`; `prefers-reduced-motion: reduce` freezes waveforms into crisp static bars.
- [ ] **Keyboard & Overlays**: Skip link works, `Cmd/Ctrl+K` palette handles nested `Escape`, custom Select dropdown closes on capture-phase `Escape` without dismissing parent drawers.
- [ ] **Tabular Telemetry**: Every sample rate, latency ms, timecode, and character count uses `.sy-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
- [ ] **Brand-Safety & Lint**: `npx uikits-md check synthesizer --dir .` exits `0` with `0` errors and `0` warnings; zero third-party trademarks or external placeholder media URLs remain.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Synthesizer — AI Voice Lab** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`synthesizer layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".sy-reveal"))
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

test("synthesizer honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".sy-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
