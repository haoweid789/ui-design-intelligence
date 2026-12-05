# MOTION.md — Apex — Aerospace & Mobility (v2.2.0)

## 1. Motion Philosophy

Motion in **Apex — Aerospace & Mobility** behaves like calibrated aerospace instrumentation and showroom hydraulic actuators—never bouncy, elastic, or playful. Every transition accelerates immediately and decelerates decisively along exponential curves derived from live launch-site choreography (`cubic-bezier(0.19, 1, 0.22, 1)` and `cubic-bezier(0.25, 0.8, 0.25, 1)`).

All animations obey three engineering invariants:
1. **Compositor-Only Transforms**: Animate exclusively `transform`, `opacity`, and SVG `stroke-dashoffset` so telemetry pages hold `60fps` without layout reflow.
2. **Reduced-Motion Completeness**: Under `@media (prefers-reduced-motion: reduce)`, every curtain rise, trajectory sweep, counter roll, calibration fill, and ambient beacon resolves instantaneously into its crisp resting state.
3. **Offscreen Resource Suspension**: Ambient beacons and Canvas/SVG flight loops automatically pause when scrolled outside the viewport (`IntersectionObserver` + `[data-offscreen="true"]`) or when the browser tab becomes hidden (`document.visibilityState === "hidden"`).

---

## 2. Empirical Curve & Duration Tokens

| Token | Value | Physics Role |
| :--- | :--- | :--- |
| `--duration-fast` | `160ms` | Active button depress, trim selection snaps, unit switch toggles |
| `--duration-base` | `330ms` | Ghost button fill-sweep invert, telemetry counter roll, showroom hover transitions |
| `--duration-slow` | `620ms` | Stage curtain rise, below-the-fold scroll reveals, spec bar calibrations |
| `--duration-trace` | `2200ms` | SVG orbital trajectory arc stroke trace on stage entry or phase switch |
| `--ease-out` | `cubic-bezier(0.19, 1, 0.22, 1)` | Exponential deceleration for upward curtain entrances and ghost fill sweeps |
| `--ease-sweep` | `cubic-bezier(0.25, 0.8, 0.25, 1)` | Balanced showroom response for hairline border highlights and color inversions |
| `--ease-calibrate` | `cubic-bezier(0.22, 1, 0.36, 1)` | Instrument needle settle for spec calibration bars and orbital stroke draws |
| `--ease-curtain` | `cubic-bezier(0.16, 1, 0.3, 1)` | Cinematic title card arrival without overshoot |

---

## 3. Signature Motion Primitives (`motionProfile`)

### 1. `telemetry-counter-roll` (`.ax-counter-roll` / `axCounterRoll`)
- **Trigger**: Metric tier updates (switching vehicle trims, changing metric/imperial units, stepping orbital flight phases).
- **Mechanics**: `translate3d(0, 10px, 0)` + `opacity: 0` settling to `translate3d(0, 0, 0)` + `opacity: 1` over `330ms` (`--ease-out`), paired with `tabular-nums` so neighboring digits remain locked in horizontal alignment.
- **Reduced Motion**: Immediate numeric update with zero vertical displacement.

### 2. `ghost-cta-fill-sweep` (`.ax-ghost-btn`)
- **Trigger**: Pointer hover or keyboard `:focus-visible` on hairline `1px` ghost CTAs.
- **Mechanics**: `::before` pseudo-layer scales vertically (`transform: scaleY(0) -> scaleY(1)`, `transform-origin: bottom center`) over `330ms` (`--ease-out`) while foreground ink inverts from `var(--highlight)` to `var(--highlight-foreground)`.
- **Reduced Motion**: Instant color/background inversion with `transition: none`.

### 3. `trajectory-arc-trace` (`.ax-trajectory-path` / `OrbitalTrajectoryCanvas.tsx`)
- **Trigger**: Mounting the flight profile canvas, switching ascent/orbit/reentry stages, or scrubbing the mission timeline.
- **Mechanics**: SVG `stroke-dasharray: 480` animating `stroke-dashoffset: 480 -> 0` over `2200ms` (`--ease-calibrate`), synchronized with a `requestAnimationFrame` vehicle marker traveling along a cubic Bezier flight path.
- **Offscreen & Reduced Motion**: `IntersectionObserver` sets `data-offscreen="true"` and cancels `requestAnimationFrame` when offscreen or tab-hidden. Under `prefers-reduced-motion: reduce`, the full trajectory curve and active stage marker render immediately as a clean static schematic.

### 4. `stage-curtain-rise` (`.ax-stage-curtain` / `ScrollReveal.tsx`)
- **Trigger**: Hero title cards on initial paint and below-the-fold telemetry modules crossing the viewport threshold (`threshold: 0.10`, `rootMargin: "0px 0px -40px 0px"`).
- **Mechanics**: `translate3d(0, 22px, 0)` (hero) or `translate3d(0, 16px, 0)` (scroll modules) + `opacity: 0 -> 1` over `620ms` (`--ease-curtain` / `--ease-out`).
- **Stagger Matrix**:
  - 2-column split modules: `0ms`, `60ms`.
  - 3-column or 4-column spec grids: `0ms`, `50ms`, `100ms`, `150ms` (hard cap at `300ms` total stagger).
  - Horizontal scroll tracks (`overflow-x-auto`): always wrap the outer track in a single `<ScrollReveal>` so offscreen right-edge cards never freeze invisible.

### 5. `spec-bar-calibrate` (`.ax-spec-bar-fill` / `axSpecCalibrate`)
- **Trigger**: Vehicle configurator mount or trim/powertrain selection change.
- **Mechanics**: `2px`–`4px` calibration meter bars animate `transform: scaleX(0) -> scaleX(1)` (`transform-origin: left center`) over `620ms` (`--ease-calibrate`), smoothly adjusting width percentage when comparing trims (e.g., `Dual-Motor Endurance` vs `Tri-Motor Track`).
- **Reduced Motion**: Width snaps cleanly with zero sweep animation.

### Supporting Primitives
- **Live Telemetry Beacon (`.ax-beacon`)**: `1.8s ease-in-out infinite` opacity pulse (`1 -> 0.28 -> 1`) on `6px × 6px` square crimson/emerald telemetry flags. Strictly paused when `[data-offscreen="true"]` or reduced motion is active.
- **Accordion Reveal (`.ax-accordion-body`)**: Smooth `grid-template-rows: 0fr -> 1fr` + opacity transition over `330ms` (`--ease-out`) for collapsible flight telemetry logs and technical FAQs.
- **Loading Skeleton (`.ax-skeleton`)**: `1.5s ease-in-out infinite` opacity shimmer (`0.36 -> 0.82`) on sharp `0px` placeholder blocks matching final card layout.

---

## 4. Progressive Enhancement & No-JS Visibility Policy

Content MUST NEVER remain hidden if JavaScript fails to load, hydrates slowly, or runs without `IntersectionObserver`:
- `html.js-ready .ax-reveal:not(.is-in)` scopes hidden pre-reveal opacity strictly behind the `.js-ready` root marker applied by `ScrollReveal.tsx`.
- `@media (scripting: none)` explicitly forces `.ax-reveal` to `opacity: 1; transform: none;`.
- Inside `ScrollReveal.tsx`, elements already above `window.innerHeight - 24` on mount flip to `is-in` immediately without waiting for scroll events.

---

## 5. Verification Rules

1. Confirm ghost button hover sweep completes smoothly in `330ms` with readable inverted text contrast (`>= 19:1`).
2. Toggle OS reduced motion (`prefers-reduced-motion: reduce`) and confirm zero looping beacons, zero moving canvas markers, and immediate visibility of all `.ax-reveal` blocks.
3. Scroll `OrbitalTrajectoryCanvas` completely out of view and verify `data-offscreen="true"` pauses CSS animations and halts the `requestAnimationFrame` telemetry loop.

---

## 6. Reference CSS Primitives & ScrollReveal Contract

Registered **Apex — Aerospace & Mobility** motion profiles: `telemetry-counter-roll`, `ghost-cta-fill-sweep`, `trajectory-arc-trace`, `stage-curtain-rise`, `spec-bar-calibrate`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 160ms;
  --duration-base: 330ms;
  --duration-slow: 620ms;
  --duration-trace: 2200ms;
  --ease-out: cubic-bezier(0.19, 1, 0.22, 1);
  --ease-sweep: cubic-bezier(0.25, 0.8, 0.25, 1);
  --ease-calibrate: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-curtain: cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes axCounterRoll {
  0% {
    opacity: 0;
    transform: translate3d(0, 10px, 0);
  }
  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes axStageCurtain {
  0% {
    opacity: 0;
    transform: translate3d(0, 22px, 0);
  }
  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

html.js-ready .ax-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--ax-delay, 0ms);
}

html.js-ready .ax-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .ax-beacon,
.ax-beacon[data-offscreen="true"],
[data-offscreen="true"] .ax-trajectory-path,
.ax-trajectory-path[data-offscreen="true"],
[data-offscreen="true"] .ax-skeleton,
.ax-skeleton[data-offscreen="true"] {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ax-reveal,
  html.js-ready .ax-reveal,
  html.js-ready .ax-reveal:not(.is-in),
  html.js-ready .ax-reveal.is-in {
    opacity: 1;
    transform: none;
    transition: none;
    animation: none;
  }

  .ax-counter-roll,
  .ax-stage-curtain,
  .ax-trajectory-path,
  .ax-spec-bar-fill,
  .ax-beacon,
  .ax-skeleton {
    animation: none;
  }

  .ax-ghost-btn,
  .ax-ghost-btn::before,
  .ax-crimson-btn,
  .ax-module,
  .ax-accordion-body {
    transition: none;
  }
}
```

### B. Progressive `ScrollReveal` & Offscreen Pause (`IntersectionObserver`)

```tsx
"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export function ScrollReveal({
  children,
  delayMs = 0,
  className = "",
}: {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("js-ready");
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    // Reveal immediately if already inside or above the initial viewport
    if (el.getBoundingClientRect().top < window.innerHeight - 24) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ "--ax-delay": `${delayMs}ms` } as CSSProperties}
      className={`ax-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
```

```tsx
// Toggle data-offscreen="true" on ambient containers to pause repeating keyframes offscreen
useEffect(() => {
  const el = ambientRef.current;
  if (!el || typeof IntersectionObserver === "undefined") return;
  const io = new IntersectionObserver(
    ([entry]) => el.setAttribute("data-offscreen", entry.isIntersecting ? "false" : "true"),
    { threshold: 0 }
  );
  io.observe(el);
  return () => io.disconnect();
}, []);
```
