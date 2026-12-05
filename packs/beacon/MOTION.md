# MOTION.md — Beacon Glass Launcher Motion Choreography (v2.2.0)

**Mandate:** Beacon motion feels like a **native zero-latency desktop utility**: crisp `150ms–200ms` tactile snap, subtle optical luminance breathing, and deterministic keyboard feedback—never sluggish bounce, gelatinous overshoot, or CPU-heavy layout thrashing. Every animation MUST stay compositor-only (`transform`, `opacity`, `stroke-dashoffset`) and respect `prefers-reduced-motion: reduce`.

---

## 1. Timing & Easing Physics

| Motion Class | Token | Duration | Easing Curve | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Snappy Utility Out** | `--bc-ease` / `--ease-out` | `150ms`–`200ms` | `cubic-bezier(0.2, 0.9, 0.3, 1)` | Command row highlight glide, filter tab switch, launcher settle |
| **Tactile Keycap Spring** | `--bc-ease-spring` | `150ms` (`--bc-dur-snap`) | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Physical `.bc-kbd` press rebound & extension install micro-confirm |
| **Smooth Panel Expo** | `--bc-ease-expo` | `200ms`–`320ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | Slide-over extension drawer, modal backdrop, inspector cross-fade |
| **Scroll Settle Reveal** | `--bc-dur-reveal` | `440ms` (`--duration-slow`: `540ms`) | `cubic-bezier(0.2, 0.9, 0.3, 1)` | Below-the-fold feature grids, extension rows, and pricing cards |
| **Ambient Optical Pulse** | `bcBeamPulse` | `6400ms` | `ease-in-out infinite` | Subtle atmospheric crimson beam breathing behind hero stage |
| **Skeleton Shimmer** | `bcSkeletonPulse` | `1500ms` | `ease-in-out infinite` | Opacity-only frosted loading row pulse (paused offscreen) |

---

## 2. CSS `@keyframes` Registry (`tokens.css`)

All four keyframes in `tokens.css` animate strictly on GPU compositor properties (`transform` and `opacity`):

1. **`@keyframes bcLauncherPop` (`.bc-launcher-pop`)**:
   - `0%`: `opacity: 0; transform: translate3d(0, 6px, 0) scale(0.985);`
   - `100%`: `opacity: 1; transform: translate3d(0, 0, 0) scale(1);`
   - Plays once (`200ms var(--bc-ease) both`) whenever `GlassLauncher`, a `⌘ K` overlay, or a modal mounts.
2. **`@keyframes bcBeamPulse` (`.bc-beam-pulse`)**:
   - `0%, 100%`: `opacity: 0.72; transform: translate3d(0, 0, 0) scale(1);`
   - `50%`: `opacity: 1; transform: translate3d(0, -4px, 0) scale(1.015);`
   - Ambient `6.4s` crimson beam breath layered on hero optical artwork; pauses immediately when `[data-offscreen="true"]`.
3. **`@keyframes bcKeycapSnap` (`.bc-keycap-snap`)**:
   - `0%`: `transform: translate3d(0, 0, 0) scale(1);`
   - `45%`: `transform: translate3d(0, 1px, 0) scale(0.95);`
   - `100%`: `transform: translate3d(0, 0, 0) scale(1);`
   - Triggered programmatically on `<HotkeyChord pressed />` when a user hits the matching live shortcut (`⌘ Space`, `⌘ K`, `↵`).
4. **`@keyframes bcSkeletonPulse` (`.bc-skeleton`)**:
   - `0%, 100%`: `opacity: 0.45;` -> `50%`: `opacity: 0.85;`
   - Zero layout-reflow shimmer for frosted loading lists and metric cards.

---

## 3. Mandatory Element-to-Motion Mapping

| UI Element | Required Motion Behavior | Implementation |
| :--- | :--- | :--- |
| **Hero Optical Crimson Beams** | Gentle ambient luminance drift, paused when scrolled offscreen | `.bc-beam-pulse` + `IntersectionObserver` toggling `data-offscreen="true"` |
| **Launcher Overlay (`GlassLauncher`)** | Crisp `200ms` pop-in (`0.985 -> 1`, `6px -> 0`) on mount/open | `.bc-launcher-pop` on outer `.bc-glass` dialog |
| **Command Row Selection** | Instant `150ms` surface highlight glide on `ArrowUp`/`ArrowDown` or hover | `transition-colors duration-150` between `--bc-surface-hover` and `--bc-surface-active` |
| **Live Inspector Preview** | Zero-lag synchronous filter with crisp `140ms` content swap | Synchronous React state filter + opacity transition on preview panel |
| **Physical Keycaps (`HotkeyChord`)** | Tactile `1px` downward depression (`scale(0.95)`) on pointer/key press | `active:translate-y-px active:scale-95` + `.bc-keycap-snap` on live chord press |
| **Extension Cards (`ExtensionCard`)** | `150ms` `-2px` hover lift + zero-width-shift `Install` -> `Installed` mint swap | `hover:-translate-y-0.5 hover:border-[var(--input)]` + fixed min-width toggle |
| **Below-the-Fold Sections & Grids** | Staggered fade-up settle (`+45ms` to `+75ms` between siblings) | `<ScrollReveal delayMs={idx * 55}>` |
| **Horizontal Extension Tracks** | Whole outer scroll container reveals together (never per off-screen card) | `<ScrollReveal>` wrapping the `overflow-x-auto` container |
| **Slide-Over Drawers & Modals** | Backdrop blur fade + panel pop/slide (`200ms var(--bc-ease-expo)`) | `.bc-launcher-pop` + `Esc` and backdrop click dismissal |

---

## 4. Technical Contracts & Edge-Case Guards

### A. Bulletproof `ScrollReveal` Contract (Zero Stuck Elements)
`templates/ScrollReveal.tsx` enforces four safety invariants:
1. **Progressive Enhancement (`html.js-ready`)**: Elements remain fully visible during SSR and when JavaScript is disabled (`@media (scripting: none)`). Hidden pre-reveal styling only activates once `document.documentElement.classList.add("js-ready")` runs on the client.
2. **Immediate Mount Viewport Check**: On mount, `ScrollReveal` evaluates `el.getBoundingClientRect().top < window.innerHeight - 24`. Any block already inside or above the viewport (initial fold, `#hash` jump, mid-page reload) reveals immediately with zero flicker.
3. **Trigger-Once Observer + Fallback**: If `typeof IntersectionObserver === "undefined"`, content reveals immediately. Otherwise, the observer fires on `entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight` and calls `observer.disconnect()` after the first reveal.
4. **Horizontal Overflow Track Rule**: NEVER wrap individual cards inside an `overflow-x-auto` carousel in `<ScrollReveal>`—off-screen right-edge cards will not intersect during vertical scroll and would remain stuck at `opacity: 0`. Always wrap the **outer horizontal track container**.

### B. Offscreen Ambient Animation Pause (`[data-offscreen="true"]`)
To protect laptop battery and GPU frames on long pages, attach an `IntersectionObserver` to hero optical beam wrappers and infinite shimmer stages that sets `el.dataset.offscreen = entry.isIntersecting ? "false" : "true"`. `tokens.css` automatically suspends execution via:
```css
[data-offscreen="true"] .bc-beam-pulse,
.bc-beam-pulse[data-offscreen="true"] {
  animation-play-state: paused;
}
```

### C. Zero Input Lag on Launcher Filter
Never debounce local command filtering in `GlassLauncher`. Keystrokes update the filtered list synchronously on the same frame while `ArrowUp` / `ArrowDown` wraps cleanly modulo `filtered.length` and `Escape` resets active filters before bubbling out to close any parent modal.

---

## 5. Accessibility (`prefers-reduced-motion: reduce`)

Both CSS and React hooks strictly honor user motion preferences:
- `@media (prefers-reduced-motion: reduce)` sets `animation: none !important` on `.bc-launcher-pop`, `.bc-beam-pulse`, `.bc-keycap-snap`, and `.bc-skeleton`, disables `.bc-kbd` transforms, and forces `.bc-reveal` to `opacity: 1 !important; transform: none !important; transition: none !important;`.
- `ScrollReveal.tsx` checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` synchronously in `useEffect` and jumps straight to `visible = true`.
