# MOTION.md — Aether Weightless Motion Choreography (v2.2.0)

**Mandate:** Every page, agent console, and preview built with `uikit-aether` MUST ship with calm, optical, compositor-only motion wired on the first pass. Aether motion expresses **buoyant frontier precision**—tactile pill snaps (`160ms`), spring-settled surface panels (`320ms`), smooth editorial expo lifts (`260ms–480ms`), and an `IntersectionObserver`-guarded procedural `<canvas>` orbital particle wave—never jerky jumps, bouncy toy physics, or layout-thrashing blur filters.

---

## 1. Timing & Easing Physics

| Motion Primitive | Duration / Token | Easing Function | Compositor Properties | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **DLS Pill Micro-Snap** | `160ms` (`--duration-fast` / `--ae-dur-fast`) | `var(--ae-ease-dls)` (`cubic-bezier(0.2, 0.8, 0.2, 1)`) | `transform`, `opacity`, `background-color` | Pill button hover, active press (`scale(0.98)`), hairline border response |
| **Surface Bar Glide** | `240ms` (`--duration-base`) | `var(--ae-ease-expo)` (`cubic-bezier(0.16, 1, 0.3, 1)`) | `transform: scaleX`, `opacity` | `@keyframes aeSurfaceGlide` bottom accent indicator on active surface tabs |
| **Chip Spring Settle** | `320ms` | `var(--ae-ease-spring)` (`cubic-bezier(0.34, 1.36, 0.64, 1)`) | `transform: translate3d, scale`, `opacity` | `@keyframes aeChipIn` workspace tab cross-fade & active pill entrance |
| **Card Hover Lift** | `260ms` (`--ae-dur-base`) | `var(--ae-ease-expo)` (`cubic-bezier(0.16, 1, 0.3, 1)`) | `transform`, `box-shadow` | `.ae-card` elevation transition from `--ae-shadow-card` to `--ae-shadow-float` |
| **Scroll Reveal Settle** | `480ms` (`--duration-slow` / `--ae-dur-settle`) | `var(--ae-ease-expo)` (`cubic-bezier(0.16, 1, 0.3, 1)`) | `transform: translate3d`, `opacity` | Below-the-fold headings, bento grids, pricing cards, and filter rails |
| **Orbital Halo Pulse** | `3600ms` | `ease-in-out infinite` | `transform: scale`, `opacity` | `@keyframes aeOrbitalPulse` calm ambient ring breath on editorial artwork & beacons |
| **Skeleton Shimmer** | `1600ms` | `ease-in-out infinite` | `opacity` (`0.45` ↔ `0.90`) | `@keyframes aeSkeletonPulse` loading skeletons matching `24px` card heights |

---

## 2. Mandatory Element-to-Motion Mapping

| UI Element | Required Motion Behavior | Implementation Primitive |
| :--- | :--- | :--- |
| **Hero & Auth Backdrop** | Radial dot-wave harmonic drift with subtle pointer repulsion | `<OrbitalParticleCanvas variant="radial" \| "arch" \| "spectrum" />` |
| **Below-the-Fold Sections & Cards** | Compositor-only vertical settle (`12px -> 0`) with `45ms`–`80ms` sibling stagger | `<ScrollReveal delayMs={idx * 60}>` |
| **Horizontal Scroll Tracks** | Entire rail reveals together—never individual off-screen right cards | `<ScrollReveal>` wrapping outer `overflow-x-auto` track |
| **4-Surface Switcher Tabs** | Bottom cobalt indicator expands smoothly from center on active selection | `.ae-surface-bar` (`@keyframes aeSurfaceGlide`) |
| **Switched Workspace Panel** | Crisp spring-settled entrance whenever the active surface key changes | `key={active}` + `.ae-chip-in` (`@keyframes aeChipIn`) |
| **Editorial Bento Media** | Gentle `scale(1.05)` artwork zoom (`500ms ease-out`), halo pulse, chevron nudge (`translateX(4px)`) | `EditorialBentoCard.tsx` + `.ae-orbital-pulse` |
| **Pill CTAs & Filter Chips** | Instant tactile hover tint and subtle `scale(0.98)` press depression | `.ae-pill` (`160ms` `--ae-ease-dls` / `--ae-ease-spring`) |
| **Ambient Rings & Loading Shimmers** | Continuous motion while onscreen; paused automatically when offscreen | `[data-offscreen="true"]` CSS pause rule + `OrbitalParticleCanvas` observer |

---

## 3. Technical Contracts & Edge-Case Guards

### A. `ScrollReveal` Contract (Zero Stuck Invisible Elements)
Implement via `templates/ScrollReveal.tsx`:
1. **No-JS & Pre-Hydration Safety**: `tokens.css` hides `.ae-reveal` ONLY under `html.js-ready .ae-reveal`, and `@media (scripting: none)` forces `opacity: 1 !important; transform: none !important;`. Content stays visible if JavaScript or observers are unavailable.
2. **Reduced-Motion & Observer Guard**: Immediately inside `useEffect`, check `window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof IntersectionObserver === "undefined"`. If true, set `visible = true` synchronously and return.
3. **Immediate Mount Viewport Check**: Before attaching `IntersectionObserver`, test `el.getBoundingClientRect().top < window.innerHeight - 24`. If the element is already inside or above the viewport (e.g., initial fold, deep anchor jump, or mid-page reload), reveal immediately (`setVisible(true)`) so nothing ever stalls at `opacity: 0`.
4. **Trigger-Once Disconnect**: Observe with `{ threshold: 0.08, rootMargin: "0px 0px -24px 0px" }`, check `entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight`, reveal, and call `observer.disconnect()`.
5. **Horizontal-Track Outer-Wrapper Rule**: NEVER wrap individual cards inside a horizontal `overflow-x-auto` carousel or rail in `<ScrollReveal>`—cards positioned beyond the right edge of the viewport never intersect during vertical scroll and remain invisible. Always wrap the **outer horizontal track container**.

### B. `OrbitalParticleCanvas` 60fps & Offscreen Contract
Implement via `templates/OrbitalParticleCanvas.tsx`:
- **HiDPI Scaling**: Caps `devicePixelRatio` at `2` (`Math.min(window.devicePixelRatio || 1, 2)`) and updates dimensions cleanly via both `ResizeObserver` and `window.resize`.
- **Harmonic Rings + Pointer Repulsion**: Draws 10–12 concentric rings of rotated rounded-capsule particles (`ctx.roundRect`) oscillating smoothly with subtle `110px` pointer repulsion (`14px` max displacement).
- **Offscreen & Hidden-Tab Pause**: Attaches an `IntersectionObserver` that toggles `canvas.dataset.offscreen = visibleNow ? "false" : "true"` and cancels `requestAnimationFrame` the moment the canvas scrolls out of view. Also listens to `document.visibilitychange` to halt rendering while the browser tab is backgrounded, and cleans up every listener and `rafId` on unmount.

### C. Offscreen Ambient CSS Pause (`[data-offscreen="true"]`)
For any section containing looping `.ae-orbital-pulse` halos or `.ae-skeleton` shimmers, toggle `data-offscreen="true"` on the container (or element) when an `IntersectionObserver` reports it outside the viewport. `tokens.css` automatically suspends GPU work with:
```css
[data-offscreen="true"] .ae-orbital-pulse,
[data-offscreen="true"] .ae-skeleton,
.ae-orbital-pulse[data-offscreen="true"],
.ae-skeleton[data-offscreen="true"] {
  animation-play-state: paused;
}
```

---

## 4. Accessibility (`prefers-reduced-motion: reduce`)

Both CSS and React hooks enforce reduced motion automatically:
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` forces `opacity: 1 !important; transform: none !important; transition: none !important; animation: none !important;` across `.ae-reveal`, `.ae-chip-in`, `.ae-surface-bar`, `.ae-orbital-pulse`, `.ae-skeleton`, `.ae-card`, and `.ae-pill`.
- **React Hooks**: `ScrollReveal` reveals instantaneously on mount without transform or delay; `OrbitalParticleCanvas` renders a single calm static orbital constellation frame (`drawFrame(0)`) without scheduling `requestAnimationFrame` or pointer displacement.
