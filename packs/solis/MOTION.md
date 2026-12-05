# MOTION.md — Solis — Biometric Wellness Motion Choreography (v2.2.0)

**Mandate:** Every biometric dashboard, sleep architecture panel, and editorial wellness landing built with `uikit-solis` MUST include calm, respiratory, GPU-composited motion on the first pass. Solis motion mirrors physiological rhythm — measured ring sweeps, unhurried parchment reveals, slow respiratory halo pulses, and gentle tactile button presses — with strict `prefers-reduced-motion` safety, automatic offscreen pausing, and zero-JS content visibility.

---

## 1. Timing Curves & Duration Scale

| Motion Profile | Token / Duration | Easing Function | Composited Properties | Biometric Surface Usage |
| :--- | :--- | :--- | :--- | :--- |
| **`ring-arc-sweep`** | `--duration-ring` (`780ms`) | `--ease-out` (`cubic-bezier(0.22, 1, 0.36, 1)`) | `stroke-dashoffset`, `transform`, `opacity` | `<BiometricScoreRing>` radial readiness, sleep, and activity arc fill on mount or score update |
| **`parchment-drift-in`** | `--duration-reveal` (`520ms`) | `--ease-parchment` (`cubic-bezier(0.25, 0.46, 0.45, 0.94)`) | `transform: translate3d`, `opacity` | `<ScrollReveal>` below-the-fold editorial sections, journal cards, and research strips |
| **`breath-halo-pulse`** | `--duration-breath` (`4200ms`) | `ease-in-out infinite` | `transform: scale`, `opacity` | Ambient breathing ring aura behind active score rings and live sensor sync indicators (paused offscreen) |
| **`card-gentle-settle`** | `--duration-base` (`280ms`) | `--ease-settle` (`cubic-bezier(0.4, 0, 0.2, 1)`) | `transform: translate3d`, `scale`, `opacity` | Command palette entrance, mobile drawer reveal, sleep stage insight card swaps, hover card lift (`-2px`) |
| **`metric-count-ease`** | `360ms` (CSS) / `620ms` (rAF) | `--ease-out` (`cubic-bezier(0.22, 1, 0.36, 1)`) | `transform: translate3d`, `opacity`, numeric ease | Tabular biometric score interpolation (`0 -> 88`) inside `<BiometricScoreRing>` without layout shift |
| **Tactile Pill Press** | `--duration-fast` (`160ms`) | `--ease-press` (`cubic-bezier(0.32, 1.35, 0.64, 1)`) | `transform: scale(0.95)` | All primary cobalt (`.sl-btn-primary`) and stone (`.sl-btn-stone`) pill CTAs on `:active` |

---

## 2. Stagger Matrix & Element-to-Motion Mapping

| UI Element | Stagger / Delay Rule | Required Behavior | Implementation Primitive |
| :--- | :--- | :--- | :--- |
| **Hero Triad (`Readiness`, `Sleep`, `Activity`)** | `0ms`, `90ms`, `180ms` | Score rings sweep sequentially (`ring-arc-sweep`) while tabular numerals count smoothly upward | `<BiometricScoreRing>` wrapped in `<ScrollReveal delayMs={idx * 90}>` |
| **Editorial Grid Cards** | `60ms` per column (max `180ms` cap) | Calm `12px -> 0` vertical settle (`520ms --ease-parchment`) | `<ScrollReveal delayMs={(idx % 3) * 60}>` |
| **Horizontal Carousels / Tag Rails** | `0ms` on outer track only | Wrap ONLY the outer `overflow-x-auto` container — never individual horizontally scrolled cards | `<ScrollReveal>` on rail wrapper |
| **Interactive Sleep Stage Bar** | `0ms` immediate response | Clicking a sleep stage (`Deep`, `REM`, `Light`, `Awake`) smoothly emphasizes matching hypnogram bands and settles the insight panel (`280ms`) | `SleepStagesPanel.tsx` + `.sl-card-settle` |
| **Ambient Respiratory Halo** | Continuous `4.2s` inhale/exhale cycle | Slow `0.985 -> 1.035` breathing scale on active biometric ring backdrop; immediately paused offscreen | `.sl-breath-halo` + `IntersectionObserver` toggling `data-offscreen="true"` |
| **Link & Action Arrows** | `160ms --ease-out` | Trailing Phosphor `ArrowRight` glides `+3px` horizontally on hover | `.sl-arrow-cta` |
| **Loading Parchment Skeletons** | `1800ms ease-in-out infinite` | Soft opacity pulse (`0.52 <-> 0.92`) on `--sl-surface-muted` blocks; paused offscreen | `.sl-skeleton` |

---

## 3. CSS Keyframes Specification (`tokens.css`)

All keyframes animate strictly GPU-composited properties (`transform` and `opacity`) with zero layout thrash and zero expensive `filter: blur()` animations:

```css
@keyframes slRingArcSweep {
  from { opacity: 0.4; transform: rotate(-16deg) scale(0.97); }
  to { opacity: 1; transform: rotate(0deg) scale(1); }
}

@keyframes slParchmentDriftIn {
  from { opacity: 0; transform: translate3d(0, 12px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}

@keyframes slBreathHaloPulse {
  0%, 100% { opacity: 0.36; transform: scale(0.985); }
  50% { opacity: 0.72; transform: scale(1.035); }
}

@keyframes slCardGentleSettle {
  from { opacity: 0; transform: translate3d(0, 8px, 0) scale(0.992); }
  to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}

@keyframes slMetricCountEase {
  from { opacity: 0; transform: translate3d(0, 6px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}
```

---

## 4. Resilience, Offscreen Pause & No-JS Visibility Contracts

### A. No-JS & Pre-Hydration Visibility Guarantee (`ScrollReveal.tsx`)
1. `tokens.css` ONLY hides `.sl-reveal` when `html.js-ready` is present on `<html>` (`html.js-ready .sl-reveal { opacity: 0; ... }`), and `@media (scripting: none)` explicitly forces `opacity: 1; transform: none;`. Server-rendered snapshots and JS-disabled browsers render every biometric card at full visibility.
2. On mount, `<ScrollReveal>` adds `js-ready`, checks `el.getBoundingClientRect().top < window.innerHeight - 24`, and immediately marks above-the-fold elements `.is-in` with zero delay.
3. If `IntersectionObserver` is unavailable or `prefers-reduced-motion: reduce` is active, `<ScrollReveal>` reveals immediately.
4. A trigger-once `IntersectionObserver` disconnects immediately upon entry, reinforced by a passive `scroll` fallback listener (`{ passive: true }`) that cleans itself up on reveal or unmount.

### B. Offscreen Ambient Pause (`[data-offscreen="true"]`)
- `<BiometricScoreRing>` and any container hosting `.sl-breath-halo`, `.sl-breath-dot`, or `.sl-skeleton` attach an `IntersectionObserver` that writes `data-offscreen="true"` whenever the element exits the viewport.
- `tokens.css` pauses all matching animations immediately:
  ```css
  [data-offscreen="true"] .sl-breath-halo,
  [data-offscreen="true"] .sl-breath-dot,
  [data-offscreen="true"] .sl-skeleton {
    animation-play-state: paused !important;
  }
  ```
- This prevents idle GPU consumption during long reading sessions or multi-section biometric histories.

### C. Reduced Motion Policy (`@media (prefers-reduced-motion: reduce)`)
- **CSS**: Forces `opacity: 1 !important; transform: none !important; transition: none !important; animation: none !important;` across every `.sl-*` reveal, ring sweep, breathing halo, button press, and skeleton class.
- **TypeScript**: Both `<ScrollReveal>` and `<BiometricScoreRing>` inspect `window.matchMedia("(prefers-reduced-motion: reduce)").matches` — skipping `requestAnimationFrame` count-up interpolation and immediately displaying the final tabular score and full SVG arc offset while retaining all interactive hover, focus, and stage selection feedback.
