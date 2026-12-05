# MOTION.md — Aperture Generative Cinema Choreography (v2.2.0)

**Mandate:** Aperture motion emulates **precision cinema camera hardware and editing-suite optics**: crisp shutter arrivals (`280ms`), buttery playhead scrubbing (`160ms`), subtle translucent glass luminance breath, tactile `-2px` aspect-tile lift, and smooth render-pass progress sweeps. Every animation stays strictly compositor-only (`transform`, `opacity`), pauses automatically when scrolled offscreen, remains visible without JavaScript, and degrades instantaneously under `prefers-reduced-motion: reduce`.

---

## 1. Timing & Cubic-Bezier Physics

| Motion Class | CSS Token | Duration | Cubic-Bezier Curve | Cinema Role |
| :--- | :--- | :--- | :--- | :--- |
| **Film Shutter Out** | `--ap-ease-shutter` / `--ease-out` | `280ms` (`--ap-dur-shutter`) | `cubic-bezier(0.16, 1, 0.3, 1)` | Hero frame shutter entrance, command palette dialog open, shot tile settle |
| **Playhead Scrub Glide** | `--ap-ease-scrub` | `160ms` (`--ap-dur-snap`) | `cubic-bezier(0.22, 1, 0.36, 1)` | Storyboard clip focus shift, playhead scrubbing tick, inspector cross-fade |
| **Glass Pill Response** | `--ap-ease-pill` | `160ms` (`--ap-dur-snap`) | `cubic-bezier(0.2, 0.8, 0.2, 1)` | `.ap-pill` hover elevation, aspect-ratio chip toggle, border rim highlight |
| **Seed & Keyframe Spring** | `--ap-ease-spring` | `220ms` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Seed shuffle roll, keyframe lock click, toggle knob settle |
| **Editorial Scroll Reveal** | `--ap-dur-reveal` | `480ms` (`--duration-slow`) | `cubic-bezier(0.16, 1, 0.3, 1)` | Below-the-fold showreel bands, storyboard rows, pricing cards |
| **Render Progress Sweep** | `--ap-dur-sweep` | `2200ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Translucent shimmer sweeping across active rendering timeline clips |

---

## 2. Stagger Matrix

| Surface Group | Delay Increment | Maximum Stagger Cap | Implementation |
| :--- | :---: | :---: | :--- |
| **Hero Title -> Subcopy -> Glass Pill Tray** | `+70ms` | `210ms` | Sequential `.ap-shutter-reveal` with `animation-delay` |
| **Contact-Sheet Shot Grid (`3–4` cols)** | `+45ms` | `270ms` | `<ScrollReveal delayMs={Math.min(index * 45, 270)}>` |
| **Render Metric KPI Row (`4` cards)** | `+55ms` | `165ms` | `<ScrollReveal delayMs={index * 55}>` |
| **Pricing & Plan Tiers (`3` cards)** | `+65ms` | `130ms` | `<ScrollReveal delayMs={index * 65}>` |
| **Horizontal Storyboard Rail** | `0ms` (whole track) | `0ms` | Wrap outer `overflow-x-auto` container in one `<ScrollReveal>`—never individual off-screen clips |

---

## 3. Motion Profile & `@keyframes` Registry (`tokens.css`)

All five named motion profiles map directly to GPU-composited rules in `tokens.css`:

1. **`frame-shutter-reveal` -> `@keyframes apShutterReveal` (`.ap-shutter-reveal`)**:
   - `0%`: `opacity: 0; transform: translate3d(0, 10px, 0) scale(0.985);`
   - `100%`: `opacity: 1; transform: translate3d(0, 0, 0) scale(1);`
   - Fires once (`280ms var(--ap-ease-shutter) both`) on hero frames, shot detail drawers, and `CommandPalette` mount.
2. **`timeline-scrub-glide` -> `@keyframes apScrubGlide` (`.ap-scrub-glide`)**:
   - `0%`: `opacity: 0.72; transform: translate3d(-4px, 0, 0);`
   - `100%`: `opacity: 1; transform: translate3d(0, 0, 0);`
   - Animates active clip metadata badges and timecode readout transitions (`160ms var(--ap-ease-scrub)`), paired with smooth `transform: translate3d(...)` playhead positioning.
3. **`glass-pill-glow` -> `@keyframes apPillGlow` (`.ap-pill-glow`)**:
   - `0%, 100%`: `opacity: 0.78; transform: translate3d(0, 0, 0) scale(1);`
   - `50%`: `opacity: 1; transform: translate3d(0, -1px, 0) scale(1.01);`
   - Ambient `5.6s` subtle luminance pulse on hero glass pill trays and primary synthesis badges; auto-pauses when `[data-offscreen="true"]`.
4. **`aspect-tile-lift` -> `.ap-tile` hover transition**:
   - `transform: translate3d(0, -2px, 0)` + `border-color: var(--ap-border-strong)` over `280ms var(--ap-ease-shutter)`. Zero shadow bloat, zero layout reflow.
5. **`render-progress-sweep` -> `@keyframes apRenderSweep` (`.ap-render-sweep`)**:
   - `0%`: `transform: translate3d(-100%, 0, 0);` -> `100%`: `transform: translate3d(200%, 0, 0);`
   - Sweeps an indigo-to-rose translucent band across active `synthesizing` timeline clips and queue progress bars; pauses automatically when `[data-offscreen="true"]`.
6. **Loading State Shimmer -> `@keyframes apSkeletonPulse` (`.ap-skeleton`)**:
   - Opacity-only `0.45 -> 0.85 -> 0.45` (`1.5s ease-in-out infinite`) for aspect-matched frame skeletons; pauses when `[data-offscreen="true"]`.

---

## 4. Technical Contracts & Visibility Guarantees

### A. Progressive No-JS Visibility & Zero Stuck Reveals
`templates/ScrollReveal.tsx` guarantees content is always visible even when JavaScript or `IntersectionObserver` is unavailable:
1. **Default Visible in CSS**: `.ap-reveal` has full `opacity: 1` by default. Pre-reveal hidden styles ONLY apply under `html.js-ready .ap-reveal`, and `@media (scripting: none)` explicitly forces `opacity: 1; transform: none;`.
2. **Immediate Mount Viewport Check**: On mount, `ScrollReveal` reads `el.getBoundingClientRect().top < window.innerHeight - 24` and immediately flips `visible = true` for elements already in or above the viewport (initial fold, `#hash` navigation, reload scroll restore).
3. **Trigger-Once Observer & Fallback**: If `IntersectionObserver` is undefined, `visible` becomes `true` immediately. Otherwise it fires on `entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight` and disconnects immediately.

### B. Offscreen Ambient Animation Pause
Attach an `IntersectionObserver` to any hero pill glow wrapper, render queue progress sweep, or skeleton list container to toggle `el.dataset.offscreen = entry.isIntersecting ? "false" : "true"`. `tokens.css` pauses GPU work automatically:
```css
[data-offscreen="true"] .ap-pill-glow,
.ap-pill-glow[data-offscreen="true"],
[data-offscreen="true"] .ap-render-sweep,
.ap-render-sweep[data-offscreen="true"],
[data-offscreen="true"] .ap-skeleton,
.ap-skeleton[data-offscreen="true"] {
  animation-play-state: paused;
}
```

### C. Reduced Motion Compliance (`prefers-reduced-motion: reduce`)
- `@media (prefers-reduced-motion: reduce)` disables all five `@keyframes` (`animation: none !important`), clears `.ap-pill` and `.ap-tile` transitions/transforms, and forces `.ap-reveal` to `opacity: 1 !important; transform: none !important; transition: none !important;`.
- `ScrollReveal.tsx` and `StoryboardTimelineRail.tsx` inspect `window.matchMedia("(prefers-reduced-motion: reduce)").matches` so auto-scrubbing and reveal choreography respect OS accessibility settings immediately.
