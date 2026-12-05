# MOTION.md — Horizon Gimbal & Telemetry Choreography (v2.2.0)

Horizon's motion system mimics a 3-axis stabilized cinema gimbal: zero bouncy overshoot, silky deceleration into level lock, crisp mechanical detents on buttons, and calm telemetry pulses that immediately pause when scrolled out of view.

---

## 1. Signature Motion Profile

| Identifier | Role | Mechanism | Duration & Curve |
| :--- | :--- | :--- | :--- |
| `horizon-level-glide` | Section & card entrance | Compositor `opacity` + `translate3d(0, 14px, 0) -> 0` | `460ms` `cubic-bezier(0.22, 1, 0.36, 1)` |
| `tile-studio-lift` | Product plinth hover | `translate3d(0, -3px, 0)` + hairline border focus | `280ms` `cubic-bezier(0.22, 1, 0.36, 1)` |
| `spec-bar-calibrate` | Spec & bitrate bars | `scaleX(0) -> scaleX(1)` (`transform-origin: left`) | `460ms` `cubic-bezier(0.22, 1, 0.36, 1)` |
| `pill-blue-press` | Primary pill CTA feedback | `scale(0.97)` tactile shutter press + glow settle | `160ms` `cubic-bezier(0.215, 0.61, 0.355, 1)` |
| `telemetry-pulse` | GNSS / downlink indicator | Opacity `1 -> 0.45 -> 1` + gentle `scale(0.86)` | `2400ms` `ease-in-out` infinite (pauses offscreen) |

---

## 2. Easing Curves & Duration Ladder

```css
--duration-fast: 160ms;  /* Pill press, focus rings, chip selection */
--duration-base: 280ms;  /* Tile hover lift, drawer/select transitions, tab shift */
--duration-slow: 460ms;  /* Horizon glide reveals, calibrated spec bar sweeps */

--ease-gimbal: cubic-bezier(0.22, 1, 0.36, 1);      /* Stabilized deceleration */
--ease-shutter: cubic-bezier(0.25, 0.39, 0.25, 1);  /* Optical iris hover settle */
--ease-snap: cubic-bezier(0.215, 0.61, 0.355, 1);   /* Crisp detent feedback */
```

---

## 3. Stagger Matrix

| Surface | Element Group | Base Delay | Step Increment | Cap |
| :--- | :--- | :--- | :--- | :--- |
| Hero Telemetry Strip | 4 optical spec cells | `40ms` | `55ms` | `205ms` |
| Studio Product Plinths | 3 flagship aircraft tiles | `0ms` | `70ms` | `210ms` |
| Spec Comparator Rows | Calibration bars (`hzSpecCalibrate`) | `20ms` | `45ms` | `245ms` |
| Firmware Changelog | Release list items | `0ms` | `40ms` | `200ms` |

---

## 4. Compositor-Only Discipline & Offscreen Pause

1. **GPU Properties Only**: Animate strictly `transform` and `opacity` (plus `border-color` / `background-color` on short `160ms` hover states). Never animate `width`, `height`, `top`, `left`, or `box-shadow` blur radii in infinite loops.
2. **Offscreen Pause Mandate**: Attach an `IntersectionObserver` to any section hosting ambient animations (`hzTelemetryPulse`, `hzGimbalScan`, `hzReticleLevel`) and toggle `data-offscreen="true"` when `entry.isIntersecting === false`. CSS immediately suspends all offscreen animations via:
   ```css
   [data-offscreen="true"] .hz-telemetry-dot,
   [data-offscreen="true"] .hz-gimbal-scan,
   [data-offscreen="true"] .hz-reticle-level {
     animation-play-state: paused !important;
   }
   ```
3. **No-JS & First-Paint Safety**: `.hz-reveal` defaults to `opacity: 1; transform: none;`. Elements only start offset when JavaScript sets `.js-ready` and verifies the node is strictly below the initial fold (`rect.top >= window.innerHeight - 24`). Hero imagery and primary CTAs are ALWAYS visible at `t = 0ms`.

---

## 5. `prefers-reduced-motion: reduce` Contract

When the user prefers reduced motion, all durations collapse to `0.01ms`, infinite pulses halt at full opacity (`1`), calibration bars lock at full calibrated width (`scaleX(1)`), and smooth scrolling switches to `auto`:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
