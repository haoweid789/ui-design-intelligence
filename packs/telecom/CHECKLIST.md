# Telecom — Global Carrier · Pre-Flight Checklist (v2.2.0)

Verify every item below before shipping a `uikit-telecom` interface:

## Tokens & Geometry
- [ ] `tokens.css` and `tokens/tailwind.css` imported in root stylesheet.
- [ ] Fonts `Barlow Condensed`, `Inter`, and `JetBrains Mono` loaded via `next/font/google` and bound to `--font-barlow-condensed`, `--font-inter`, and `--font-jetbrains-mono`.
- [ ] Every button, card, input, badge, dropdown, table, and modal strictly enforces `0px` corners (`border-radius: 0px` / `rounded-none`).
- [ ] Zero hardcoded `#hex` color literals inside reusable `templates/*.tsx`.
- [ ] Both Light (`#ffffff` / `#f4f4f6` / `#121216` / `#d9001b`) and Dark (`#0d0d10` / `#18181d` / `#f6f6f8` / `#f43f5e` with `#0d0d10` ink) modes verified.

## Visual Craft & Brand Hygiene
- [ ] Hero Telemetry Card renders inside a specular charcoal frame with labeled axes, interactive region tabs, and opaque `0px` SVG callouts with zero text collisions.
- [ ] Zero cartoon clipart `<svg>` polygons used for physical cell towers, devices, or skylines.
- [ ] Zero external stock placeholder URLs or third-party telecom trademarks anywhere in code or copy.
- [ ] All large numbers, currencies, Gbps, and ms readouts formatted with `tabular-nums` and `.toLocaleString("en-US")`.

## Interaction, Motion & Accessibility
- [ ] All 5 motion primitives (`chapter-band-slide`, `signal-bar-calibrate`, `cta-invert-snap`, `accordion-crisp-open`, `metric-tick-in`) implemented and disabled under `@media (prefers-reduced-motion: reduce)`.
- [ ] Ambient status beacons pause offscreen via `IntersectionObserver` (`data-offscreen="true"`).
- [ ] Custom region dropdown handles `ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, `Space`, and capture-phase `Escape`.
- [ ] `Cmd/Ctrl+K` Command Palette traps modal semantics (`role="dialog" aria-modal="true"`) and restores focus on close.
- [ ] Settings controls produce observable live updates in `Plans`, `Network`, `Business SLA`, and `Home`.
- [ ] Header has zero overlap and `0px` horizontal overflow at `390px`, `768px`, `960px`, and `1440px`.

## Automated Gates
- [ ] `npx uikits-md check telecom --dir .` exits with `0` errors.
- [ ] TypeScript (`tsc --noEmit`) exits with `0` errors.
- [ ] ESLint exits with `0` errors and `0` warnings.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Telecom — Global Carrier** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`telecom layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".tc-reveal"))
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

test("telecom honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".tc-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
