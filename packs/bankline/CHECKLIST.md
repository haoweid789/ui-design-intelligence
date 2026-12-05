# Bankline — Pre-Flight Release Checklist (v2.2.0)

Verify every item before merging or deploying a Bankline consumer banking surface:

- [ ] **Tokens Loaded**: `tokens.css` and `tokens/tailwind.css` imported in root stylesheet; Light (`:root`, `[data-theme="light"]`, `.light`) and Dark (`[data-theme="dark"]`, `.dark`) modes both verified.
- [ ] **Two-Color Action Grammar**: Trust Blue (`var(--primary)`) used for navigation/sign-in/transfers; Forest Green (`var(--highlight)`) reserved exclusively for account-opening commit CTAs.
- [ ] **Typography & Tabular Numerals**: `Inter` (`300/400/500/600/700`) and `JetBrains Mono` loaded; every currency figure, APY rate, and account suffix uses `.bk-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
- [ ] **Modest Radius Discipline**: Cards stay at `6px` (`0.375rem`), buttons at `4px–5px`, modals at `8px`, bands and disclosures at `0px`; zero `rounded-2xl` / `rounded-3xl` / `shadow-2xl` classes.
- [ ] **Hero Card Craft**: Interactive balance deck + APY yield calculator rendered with specular hairline framing, labeled SVG axes, opaque `rx="4"` callout pills, and zero text collisions.
- [ ] **Motion & Offscreen Pause**: All 5 motion primitives (`balance-count-settle`, `card-hover-elevate`, `transfer-confirm-pop`, `tab-bar-glide`, `alert-slide-in`) implemented; repeating pulses pause offscreen (`[data-offscreen="true"]`); `prefers-reduced-motion: reduce` and `@media (scripting: none)` active.
- [ ] **Keyboard & Focus Safety**: Skip link to `#main-content`, custom dropdown capture-phase `Escape`, `⌘K` nested `Escape`, and drawer focus restoration verified.
- [ ] **Live Settings Effect**: Masking digits, switching USD/GBP, and changing default Statements account filter visibly update their target screens.
- [ ] **Brand-Safety & Hygiene**: Zero third-party bank or fintech brand names, zero external stock placeholder URLs, and 100% `@phosphor-icons/react` icons.
- [ ] **CLI & TypeScript Gates**: `npx uikits-md check bankline --dir .` passes with `0` errors and `tsc --noEmit` exits `0`.

---

## Automated Playwright + WCAG 2.2 AA Verification

Run this Playwright + `@axe-core/playwright` check against your running **Bankline — Consumer Bank** app to verify responsive layout (`390px`, `768px`, `1440px`), image integrity, zero WCAG 2.2 AA violations, semantic token loading, and `prefers-reduced-motion`:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test(`bankline layout, media, tokens & WCAG 2.2 AA (${vp.name})`, async ({ page }) => {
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
      const stuckReveals = Array.from(document.querySelectorAll(".bk-reveal"))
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

test("bankline honors prefers-reduced-motion: reduce", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(process.env.APP_URL ?? "http://localhost:3000", { waitUntil: "networkidle" });

  const hiddenReveals = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".bk-reveal"))
      .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length
  );
  expect(hiddenReveals).toBe(0);
});
```
