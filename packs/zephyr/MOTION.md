# MOTION.md — Zephyr — Inference Cloud Choreography & Timing Spec (v2.2.0)

Zephyr's motion system behaves like a calibrated laboratory oscilloscope and bare-metal GPU rack telemetry console: fast, crisp, zero-overshoot, and 100% compositor-only (`transform` and `opacity`). Every animation reinforces state confirmation—blueprint scans locking into place, rack cells snapping into inspection focus, throughput meters calibrating to measured `tok/s`, and active tabs drawing razor orange datum lines.

---

## 1. Empirically Calibrated Easing Curves & Durations

| Token | Value | Physical Character | Primary Use |
| :--- | :--- | :--- | :--- |
| `--zp-ease-out` | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Crisp cubic deceleration, zero bounce | `.zp-reveal` and `.zp-scan-in` section entrances |
| `--zp-ease-calibrate` | `cubic-bezier(0.625, 0.05, 0, 1)` | Precision instrument acceleration -> tight lock | `.zp-bar-calibrate` / `.zp-meter-fill` throughput bars |
| `--zp-ease-snap` | `cubic-bezier(0.4, 0, 0.2, 1)` | Mechanical click-lock snap | `.zp-cell-snap`, button press, sort toggle, metric ticks |
| `--zp-ease-glide` | `cubic-bezier(0.22, 1, 0.36, 1)` | Rapid exponential settle | `.zp-tab[data-active="true"]::after` underline draw |

| Duration Token | Value | Scope |
| :--- | :--- | :--- |
| `--zp-duration-fast` | `140ms` | Hover border sharpen, cluster cell click snap, press feedback |
| `--zp-duration-base` | `210ms` | Tab underline draw (`190ms`), command palette open, mobile drawer slide |
| `--zp-duration-slow` | `440ms` | Below-the-fold blueprint scan reveal (`440ms`), calibration meter sweep (`480ms`) |

---

## 2. Five Signature Motion Primitives (`meta.json` `motionProfile`)

### 1. `blueprint-scan-in` (`@keyframes zpBlueprintScanIn`, `.zp-scan-in`, `.zp-reveal`)
- **Behavior**: Above-the-fold hero modules enter with a `10px` upward `translate3d(0, 10px, 0) -> translate3d(0, 0, 0)` and `opacity: 0 -> 1` over `440ms` (`--zp-ease-out`). Below-the-fold panels use `<ScrollReveal delayMs={...}>` with `.zp-reveal` gated behind `html.js-ready`.
- **Stagger Matrix**: Sibling KPI cards and cluster panels stagger at `45ms`–`65ms` increments (capped at `260ms` total group stagger so dense dashboards never feel sluggish).

### 2. `cluster-cell-snap` (`@keyframes zpClusterCellSnap`, `.zp-cell-snap`)
- **Behavior**: When selecting a GPU rack slot in `<GpuClusterMatrix>` or switching active inspector telemetry, the focused inspector panel snaps in from `opacity: 0.72; transform: scale(0.96)` to `opacity: 1; transform: scale(1)` over `160ms` (`--zp-ease-snap`).
- **Why**: Gives tactile bare-metal switch confirmation without bouncy distortion.

### 3. `bar-calibrate-ease` (`@keyframes zpBarCalibrate`, `.zp-bar-calibrate`, `.zp-meter-fill`)
- **Behavior**: Throughput (`tok/s`), VRAM occupancy, and KV-cache calibration bars draw left-to-right via GPU-composited `transform: scaleX(0) -> scaleX(1)` (`transform-origin: left center`) over `480ms` (`--zp-ease-calibrate`).
- **Rule**: NEVER animate `width` directly; bind width statically via inline style (`style={{ width: `${pct}%` }}`) and animate `scaleX` so zero layout reflow occurs.

### 4. `tab-underline-draw` (`@keyframes zpTabUnderlineDraw`, `.zp-tab[data-active="true"]::after`)
- **Behavior**: Precision filter tabs (`ALL`, `FP8`, `BF16`, `FP4`) and CLI SDK language tabs render a `2px` bottom rule in `var(--primary)` that sweeps left-to-right via `scaleX(0.2) -> scaleX(1)` over `190ms` (`--zp-ease-glide`).

### 5. `metric-tick-flash` (`@keyframes zpMetricTickFlash`, `.zp-metric-tick`, `.zp-beacon-pulse`)
- **Behavior**:
  - **Discrete sample impulse (`.zp-metric-tick`)**: Brief `280ms` opacity dip (`1 -> 0.42 -> 1`) triggered when live benchmark sampling or cluster polling refreshes a numerical KPI cell.
  - **Ambient status beacon (`.zp-beacon-pulse`)**: Slow `2.2s` ease-in-out pulse on live `ACTIVE` / `SCALING` / `HOT` status beacons inside `<StatusBadge>`.

Plus **`.zp-skeleton` (`@keyframes zpSkeletonPulse`)**: Calm `1.5s` opacity shimmer (`0.38 <-> 0.84`) on sharp `2px` placeholder bars matching final benchmark row height.

---

## 3. Stagger & Horizontal Scroll Safety

| Context | Delay Rule | Wrapper Target |
| :--- | :--- | :--- |
| Hero headline -> CLI strip -> Cluster bay | `0ms` / `60ms` / `120ms` | Direct children with `.zp-scan-in` |
| 4-column KPI strip | `0ms`, `50ms`, `100ms`, `150ms` | Individual `<ScrollReveal delayMs={idx * 50}>` |
| 3-column pricing / feature grid | `0ms`, `55ms`, `110ms` | Individual `<ScrollReveal delayMs={idx * 55}>` |
| Horizontal scroll tables / strips (`overflow-x-auto`) | `0ms` | **ALWAYS wrap the outer container**, never individual off-screen right cards |

---

## 4. Mandatory Safety Guards: Reduced Motion, Offscreen Pause & No-JS

1. **`prefers-reduced-motion: reduce`**:
   `@media (prefers-reduced-motion: reduce)` in `tokens.css` forces `opacity: 1 !important`, `transform: none !important`, `transition: none !important`, and `animation: none !important` across `.zp-reveal`, `.zp-scan-in`, `.zp-cell-snap`, `.zp-bar-calibrate`, `.zp-meter-fill`, `.zp-tab::after`, `.zp-metric-tick`, `.zp-beacon-pulse`, and `.zp-skeleton`. `<ScrollReveal>` also checks `window.matchMedia("(prefers-reduced-motion: reduce)")` on mount and immediately sets `shown = true`.
2. **Offscreen Ambient Animation Pause**:
   Attach `data-offscreen="true"` (via `IntersectionObserver`) to scrolled-past panels hosting `.zp-beacon-pulse` or `.zp-skeleton`. `tokens.css` enforces `animation-play-state: paused !important` whenever `[data-offscreen="true"]` is active, saving GPU/battery cycles in long telemetry views.
3. **No-JS & Hydration Visibility Guarantee**:
   `.zp-reveal` starts hidden ONLY when `html.js-ready` is appended inside `ScrollReveal`'s client `useEffect`, and `@media (scripting: none)` explicitly forces `opacity: 1; transform: none`. In addition, `<ScrollReveal>` performs an immediate viewport check on mount, attaches a passive `scroll` fallback listener, and disconnects its `IntersectionObserver` immediately upon reveal so zero elements ever stall at `opacity: 0`.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Zephyr — Inference Cloud** motion profiles: `blueprint-scan-in`, `cluster-cell-snap`, `bar-calibrate-ease`, `tab-underline-draw`, `metric-tick-flash`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: var(--zp-duration-fast);
  --duration-base: var(--zp-duration-base);
  --duration-slow: var(--zp-duration-slow);
  --ease-out: var(--zp-ease-out);
}

@keyframes zpBlueprintScanIn {
  from {
    opacity: 0;
    transform: translate3d(0, 10px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes zpClusterCellSnap {
  0% {
    opacity: 0.72;
    transform: scale(0.96);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

html.js-ready .zp-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--zp-delay, 0ms);
}

html.js-ready .zp-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .zp-beacon-pulse,
[data-offscreen="true"] .zp-skeleton,
.zp-beacon-pulse[data-offscreen="true"],
.zp-skeleton[data-offscreen="true"] {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  html.js-ready .zp-reveal,
  html.js-ready .zp-reveal.is-in,
  .zp-reveal,
  .zp-reveal.is-in,
  .zp-btn-primary,
  .zp-btn-secondary,
  .zp-tab,
  .zp-tab[data-active="true"]::after,
  .zp-meter-fill,
  .zp-scan-in,
  .zp-cell-snap,
  .zp-bar-calibrate,
  .zp-metric-tick,
  .zp-beacon-pulse,
  .zp-skeleton {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
    animation: none !important;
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
      style={{ "--zp-delay": `${delayMs}ms` } as CSSProperties}
      className={`zp-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
