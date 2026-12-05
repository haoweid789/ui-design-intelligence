# CHECKLIST.md — Edgehost Pre-Flight Anti-Vibecode Gate (v2.2.0)

Complete every check below before shipping any `uikit-edgehost` landing page, deployment console, or edge function workbench.

---

## 1. Tokens, Dual-Mode Semantic Binding & Geometry (`DESIGN.md`)
- [ ] `Plus_Jakarta_Sans` (`--font-plus-jakarta-sans`) and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded via `next/font/google`, attached to `<html>`, with `.eh-root` on `<body>`.
- [ ] `tokens.css` and `tokens/tailwind.css` imported immediately after your base stylesheet entry in `src/app/globals.css`.
- [ ] Zero hardcoded `#hex` colors or neutral pure-black utilities inside reusable TSX templates; every surface, contrast card, pill, badge, and sparkline consumes semantic `var(--...)` custom properties.
- [ ] Toggling `[data-theme="dark"]` / `.dark` flips cleanly to abyssal teal (`#071317` / `#0f2127` / `#edf7f9` / `#22d3ee` with `#071317` ink), and `[data-theme="light"]` / `.light` restores cool mist + pure white stages (`#f3f7f8` / `#ffffff` / `#0f2228` / `#0e7490` with `#ffffff` ink).
- [ ] Contrast verified: `#ffffff` ink over `#0e7490` primary (`5.36:1 AA`) and `#071317` ink over `#22d3ee` electric-cyan contrast/dark pills (`10.43:1 AAA`); zero white text over bright cyan or teal.
- [ ] `1rem` (`16px`) rounded stage geometry (`rounded-[var(--radius)]`, `rounded-[var(--radius-lg)]`, `rounded-full` pills) enforced with zero banned classes (`rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `bg-black`, `bg-zinc-950`, indigo/purple/fuchsia gradients).
- [ ] Every preview URL, commit SHA, PoP region code, build duration, cache-hit percentage, and latency figure renders in `font-mono tabular-nums`.

## 2. Motion Choreography, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] Below-the-fold stages wrap in `<ScrollReveal delayMs={...}>` with immediate mount viewport check, `IntersectionObserver` guard, passive scroll fallback, and **zero** nodes stuck at `opacity: 0`.
- [ ] Horizontal `overflow-x-auto` carousels wrap only the outer track in `<ScrollReveal>` (never individual horizontal cards).
- [ ] Active deploy rows run `.eh-deploy-sweep`, live PoP badges run `.eh-region-dot`, and environment/PoP tab panels transition cleanly with `.eh-tab-panel`.
- [ ] Ambient infinite animations pause automatically under `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` keep all content visible and static with zero `filter: blur()` scroll effects.

## 3. Full App UI, Interactive Controls & Keyboard Hygiene (`APP_PATTERNS.md`)
- [ ] `<EdgeDeployShell>`, `<AtomicPreviewList>`, `<EdgeFunctionInspector>`, and `<CommandPalette>` are bound to real interactive state.
- [ ] Atomic deploy list supports environment filters (`aria-pressed`), branch/commit search, live simulated atomic deploy progress (`queued` → `building` → `ready`), clipboard URL copy with safe fallback, promote/rollback, and empty-state filter reset.
- [ ] Edge function inspector supports route selection, PoP region toggling (`iad1`, `fra1`, `sin1`, `hnd1`, `sfo1`), live sparkline telemetry, and `"Invoke Edge Route"` log streaming inside the deep teal-slate contrast card.
- [ ] Keyboard map verified: skip link (`#main-content`) first in tab order, `Cmd/Ctrl+K` opens `<CommandPalette>`, `ArrowUp`/`ArrowDown`/`Enter` navigates actions, nested `Escape` closes only the topmost overlay, and mobile nav drawer restores focus to the trigger button.
- [ ] Styled Loading Skeleton, Empty State, Error Banner, and Toast (`role="status"`) ship for async data flows; saved settings update their target screens.

## 4. Media, Icons, Responsiveness & Brand Safety (`ASSETS.md`, `NOTICE.md`)
- [ ] All icons import solely from `@phosphor-icons/react` (`aria-hidden="true"` on decorative icons).
- [ ] All `<img>` slots load verified local assets (`complete === true && naturalWidth > 0`) with explicit dimensions and descriptive `alt`; zero external stock placeholder URLs or empty gray placeholder rectangles.
- [ ] Tested at `1440×900` and `390×844` with `0px` horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
- [ ] Zero third-party trademarks or competitor names exist across templates, fixtures, or docs; neutral names (`Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `edge.example.com`) used throughout.

---

## 5. Automated Playwright Verification Snippet

```python
# Verify 0 broken images, 0 stuck .eh-reveal nodes, 0 horizontal overflow, and active Edgehost CSS tokens
assert page.evaluate("""() => {
  const broken = Array.from(document.querySelectorAll('img')).filter(
    (img) => !img.complete || img.naturalWidth === 0
  );
  const stuck = Array.from(document.querySelectorAll('.eh-reveal')).filter(
    (el) => parseFloat(getComputedStyle(el).opacity) === 0
  );
  const overflow = document.documentElement.scrollWidth > window.innerWidth;
  const rootBg = getComputedStyle(document.documentElement).getPropertyValue('--background').trim();
  const rootPrimary = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
  const rootContrast = getComputedStyle(document.documentElement).getPropertyValue('--eh-contrast-card').trim();
  return broken.length === 0 && stuck.length === 0 && !overflow && Boolean(rootBg) && Boolean(rootPrimary) && Boolean(rootContrast);
}""")
```

---

## 6. Automated CLI & TypeScript Release Gate

```bash
npx uikits-md check edgehost --dir .
npx tsc --noEmit
npm run build
```
