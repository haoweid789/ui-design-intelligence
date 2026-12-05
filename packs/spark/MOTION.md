# MOTION.md — Spark Build Framework Motion Choreography (v2.2.0)

**Mandate:** A build tool promising sub-15ms Hot Module Replacement must feel instantaneous in every hover, tab switch, benchmark bar race, and command palette invocation. All Spark motion runs strictly on **compositor-only properties** (`transform`, `opacity`) using empirically calibrated cubic-bezier curves—zero sluggish blur reveals, zero layout-thrashing width animations, and full reduced-motion and offscreen pause compliance.

---

## 1. Timing, Cubic-Bezier Curves & Keyframe Registry

| Motion ID / Keyframe | Token / Class | Duration | Easing Curve | Target Surface & Feel |
| :--- | :--- | :--- | :--- | :--- |
| **`cell-hairline-glow`** (`@keyframes spCellHairlineGlow`) | `.sp-cell-glow::after` | `4200ms` `infinite` | `ease-in-out` | Optical electric-violet to mint `1px` hairline glint gliding gently along focal cell top edges |
| **`hmr-bar-race`** (`@keyframes spHmrBarRace`) | `.sp-hmr-bar` | `540ms` (`--sp-duration-race`) | `cubic-bezier(0.22, 1, 0.36, 1)` (`--sp-ease-race`) | `scaleX(0 -> 1)` calibrated benchmark race bars inside `<HmrBenchmarkPanel />` |
| **`code-tab-glide`** (`@keyframes spCodeTabGlide`) | `.sp-code-tab[data-active="true"]::after` | `190ms` | `cubic-bezier(0.23, 1, 0.32, 1)` (`--sp-ease-out`) | Active `2px` mint-violet indicator bar gliding into place across CLI & config tabs |
| **`pill-spring-snap`** (`@keyframes spPillSpringSnap`) | `.sp-pill-snap` | `170ms` | `cubic-bezier(0.34, 1.56, 0.64, 1)` (`--sp-ease-spring`) | Crisp spring-overshoot settle (`scale(0.94 -> 1)`) for version badges, active filter pills, and `"Copied"` confirmations |
| **`hero-halo-breathe`** (`@keyframes spHeroHaloBreathe`) | `.sp-hero-halo` | `7200ms` `infinite` | `ease-in-out` | Subtle ambient opacity (`0.84 <-> 1.0`) and `scale(1 <-> 1.025)` breathe on the top violet-mint stage halo |
| **Scroll Reveal** | `.sp-reveal` / `.is-in` | `420ms` (`--sp-duration-slow`) | `cubic-bezier(0.23, 1, 0.32, 1)` (`--sp-ease-out`) | Below-the-fold `translate3d(0, 12px, 0) -> 0` vertical settle |
| **Drawer / Overlay Glide** | `--sp-ease-glide` | `220ms` (`--sp-duration-base`) | `cubic-bezier(0.32, 0.72, 0, 1)` | Mobile docs drawer, inspector panel, and `⌘K` palette entrance |
| **Control Snap** | `.sp-btn-primary`, `.sp-ruled-cell` | `150ms` (`--sp-duration-fast`) | `cubic-bezier(0.25, 1, 0.5, 1)` (`--sp-ease-snap`) | Button press (`scale(0.98)`), hairline border highlight, row hover |
| **Skeleton Pulse** (`@keyframes spSkeletonShimmer`) | `.sp-skeleton` | `1500ms` `infinite` | `ease-in-out` | Calm opacity shimmer (`0.42 <-> 0.86`) during async module/doc loads |

---

## 2. Stagger Matrix & Element Mapping

| Surface / Element | Choreography | Delay Step | Implementation Rule |
| :--- | :--- | :--- | :--- |
| **Above-the-Fold Hero & Install Tabs** | Immediate paint (`opacity: 1`) | `0ms` | Never gate above-the-fold hero H1 or install commands behind scroll observers |
| **Ruled Feature Cells (`2×2`)** | `<ScrollReveal delayMs={idx * 65}>` | `65ms` | Cap cumulative stagger under `260ms` so grids settle crisply |
| **HMR Benchmark Bars** | `.sp-hmr-bar` with per-row delay | `55ms` | Remount keyed container when user switches scenario tab or clicks `Re-run benchmark` |
| **Module Graph Cards (`3-col`)** | `<ScrollReveal delayMs={(idx % 3) * 55}>` | `55ms` | Wrap individual vertical grid cards or row groups; never individual cards inside `overflow-x-auto` |
| **Horizontal Carousels / Overflow Tracks** | Single outer `<ScrollReveal>` wrapper | `0ms` | Wrapping the outer horizontal track prevents right-overflowing siblings from remaining stuck at `opacity: 0` |
| **Package Manager / Config Tabs** | `.sp-code-tab` + `data-active="true"` | `0ms` | Triggers `spCodeTabGlide` automatically on tab change |
| **Copy Confirmation & Filter Chips** | `.sp-pill-snap` | `0ms` | Provides crisp `170ms` spring tactile feedback |

---

## 3. Offscreen Ambient Pause Contract (`[data-offscreen="true"]`)

Every ambient infinite animation (`.sp-hero-halo`, `.sp-cell-glow::after`, `.sp-skeleton`) MUST pause whenever its enclosing section scrolls out of the viewport so GPU frame time stays at zero while reading documentation below the fold:

```tsx
useEffect(() => {
  const el = sectionRef.current;
  if (!el || typeof IntersectionObserver === "undefined") return;
  const io = new IntersectionObserver(
    ([entry]) => {
      el.setAttribute("data-offscreen", entry.isIntersecting ? "false" : "true");
    },
    { threshold: 0 }
  );
  io.observe(el);
  return () => io.disconnect();
}, []);
```

In `tokens.css`, `[data-offscreen="true"] .sp-hero-halo`, `[data-offscreen="true"] .sp-cell-glow::after`, and `[data-offscreen="true"] .sp-skeleton` enforce `animation-play-state: paused !important;`.

---

## 4. No-JS Visibility & `prefers-reduced-motion` Safety

1. **Progressive Enhancement (`html.js-ready` + `@media (scripting: none)`)**:
   - `.sp-reveal` elements default to `opacity: 1; transform: none;` in raw HTML/CSS.
   - Only after `ScrollReveal.tsx` hydrates on the client (`document.documentElement.classList.add("js-ready")`) do below-the-fold `.sp-reveal:not(.is-in)` containers start translated `+12px`.
   - On mount, `ScrollReveal` synchronously checks `el.getBoundingClientRect().top < window.innerHeight - 24` and immediately flips `visible = true` for elements already in or above the viewport, with an explicit fallback when `IntersectionObserver` is unavailable.
2. **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**:
   - `tokens.css` forces `opacity: 1 !important; transform: none !important; transition: none !important; animation: none !important;` across `.sp-reveal`, `.sp-hero-halo`, `.sp-cell-glow::after`, `.sp-hmr-bar`, `.sp-code-tab`, `.sp-pill-snap`, `.sp-btn-primary`, `.sp-btn-outline`, `.sp-ruled-cell`, and `.sp-skeleton`.
   - `ScrollReveal.tsx` checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` before constructing an observer and sets `visible = true` immediately.
