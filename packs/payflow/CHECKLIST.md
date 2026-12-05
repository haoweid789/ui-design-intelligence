# Payflow — Pre-Flight Release Checklist (v2.2.0)

Verify every item before merging or shipping a Payflow digital payments experience:

- [ ] **Tokens Loaded**: `tokens.css` and `tokens/tailwind.css` imported in root stylesheet; Light warm-cream (`:root`, `[data-theme="light"]`, `.light`) and Dark espresso (`[data-theme="dark"]`, `.dark`) modes verified.
- [ ] **Colossal Display & Tabular Mono**: `Plus Jakarta Sans` (`400/500/600/700/800`) and `JetBrains Mono` loaded; hero display set at weight `800` (`-0.035em` tracking); all balances, split totals, and fees formatted via `.toLocaleString("en-US")` inside `.pf-mono`.
- [ ] **Monochrome Capsule Grammar**: Jet-black `.pf-btn-pill` primary CTAs and `2px`-ring `.pf-btn-ring` secondary pills used cleanly; zero neon gradients or banned `rounded-2xl` / `rounded-3xl` / `shadow-2xl` classes.
- [ ] **Accessible Orange & Amber Pairing**: Highlight `#ea580c` and dark `#f59e0b` fills always use dark ink (`#111111` / `#121110`); inline orange text uses `--pf-signal-text` (`#c2410c` light / `#fb923c` dark).
- [ ] **Hero Orbital Wallet Craft**: Interactive 3-card wallet fan + freeze toggle + precision SVG global orbital arcs with opaque `rx="4"` hub pills and zero text collisions.
- [ ] **Motion & Offscreen Pause**: All 5 motion primitives (`orbital-pill-slide`, `headline-bold-rise`, `wallet-card-fan`, `send-confirm-pop`, `band-color-reveal`) implemented; repeating orbital pulses pause offscreen (`[data-offscreen="true"]`); `prefers-reduced-motion: reduce` and `@media (scripting: none)` active.
- [ ] **Keyboard & Nested Escape**: Skip link to `#main-content`, custom dropdown capture-phase `Escape`, `⌘K` nested `Escape`, and receipt drawer focus restoration verified.
- [ ] **Live Settings Effect**: Default currency (`USD`/`EUR`), `Show instant fee preview`, and default Wallet type filter visibly propagate to `Send & Split` and `Wallet`.
- [ ] **Brand-Safety & Hygiene**: Zero third-party payment or card brand names, zero external stock placeholder URLs, and 100% `@phosphor-icons/react` icons.
- [ ] **CLI & TypeScript Gates**: `npx uikits-md check payflow --dir .` exits with `0` errors and `tsc --noEmit` exits `0`.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Payflow — Global Payments** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`payflow layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".pf-reveal"))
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

test("payflow honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".pf-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
