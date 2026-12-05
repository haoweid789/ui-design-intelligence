# MOTION.md — Silicon Kinetic Hardware Choreography (v2.2.0)

## 1. Motion Philosophy

Silicon's motion language mirrors **high-frequency compute telemetry and precision-machined hardware detents**: fast initial acceleration, calibrated mechanical deceleration, and zero bouncy or playful overshoot. Every animation executes strictly on GPU-composited properties (`transform`, `opacity`).

---

## 2. Timing Curves & Duration Scale

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--duration-fast` | `140ms` | Button press detent, tab highlight switch, hover border lock |
| `--duration-base` | `240ms` | Release inspector slide-over drawer, custom select reveal, palette mount |
| `--duration-slow` | `520ms` | `benchmark-bar-surge` bar sweeps and below-fold `rack-tile-rise` reveals |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary deceleration for TFLOPS bars and scroll-revealed module tiles |
| `--ease-snap` | `cubic-bezier(0.25, 0.8, 0.25, 1)` | Crisp numeric snap on precision/workload switch (`FP4` ↔ `FP8` ↔ `FP16`) |
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | Smooth symmetric traversal for the ambient `lime-edge-scan` beam |

---

## 3. Five Signature Motion Primitives (`motionProfile`)

1. **`benchmark-bar-surge` (`@keyframes siBenchmarkSurge`)**:
   - Trigger: Initial mount of TFLOPS stage or whenever workload / precision changes.
   - Mechanics: `transform: scaleX(0)` → `scaleX(1)` (`transform-origin: left center`), `opacity: 0.45` → `1` over `480ms var(--ease-out)`.
   - Stagger: `70ms` incremental delay per generation row (`0ms`, `70ms`, `140ms`, `210ms`).
2. **`lime-edge-scan` (`@keyframes siLimeEdgeScan`)**:
   - Trigger: Ambient status beam traversing the top `2px` chamfer of the hero hardware frame and flagship benchmark container.
   - Mechanics: `translate3d(-100%, 0, 0)` → `translate3d(260%, 0, 0)` over `4.2s var(--ease-standard) infinite`.
   - Offscreen Discipline: Automatically paused via `[data-offscreen="true"] .si-edge-scan-beam::after { animation-play-state: paused; }` driven by `IntersectionObserver`.
3. **`metric-counter-snap` (`@keyframes siMetricSnap`)**:
   - Trigger: Switching workloads (`LLM Training`, `Inference`, `Ray Tracing`, `Physics`) or precision modes (`FP4`, `FP8`, `FP16`).
   - Mechanics: `translate3d(0, 6px, 0)` + `opacity: 0` → `translate3d(0, 0, 0)` + `opacity: 1` over `180ms var(--ease-snap)`.
4. **`rack-tile-rise` (`@keyframes siRackTileRise` & `.si-reveal`)**:
   - Trigger: Below-the-fold architectural cards, cluster pricing tiers, and SDK specification blocks entering the viewport via `<ScrollReveal />`.
   - Mechanics: `translate3d(0, 12px, 0)` + `opacity: 0` → settled `0` over `520ms var(--ease-out)`.
   - Stagger Matrix: `50ms` between sibling cards in 3-up / 4-up grids (capped at `200ms` so the final card finishes crisply).
5. **`tab-block-shift` (`@keyframes siTabBlockShift`)**:
   - Trigger: Switching active navigation screens, benchmark workloads, or driver branch tabs.
   - Mechanics: Active underline bar scales `scaleX(0.35)` → `scaleX(1)` over `180ms var(--ease-snap)`.

---

## 4. Mandatory Accessibility, Offscreen & No-JS Guards

Every consumer of `uikit-silicon` MUST enforce three non-negotiable safety nets:

1. **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**:
   - Immediately sets `animation: none` on `.si-bar-surge`, `.si-edge-scan-beam::after`, `.si-metric-snap`, `.si-tab-indicator`, and `.si-skeleton`.
   - Forces `.si-reveal` to `opacity: 1; transform: none; transition: none;`.
   - `<ScrollReveal />` checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` on mount and skips observer hiding completely.
2. **Offscreen Animation Pause**:
   - Attach an `IntersectionObserver` to hero stages and ambient telemetry panels to toggle `data-offscreen="true"` when outside the viewport, pausing CSS `siLimeEdgeScan` and any `<canvas>` loop so background tabs and scrolled-past heroes consume zero GPU cycles.
3. **No-JS & Above-the-Fold Visibility Guarantee**:
   - Hide `.si-reveal` ONLY under `html.js-ready .si-reveal` and restore `opacity: 1` inside `@media (scripting: none)`.
   - Never hide above-the-fold hero headlines, primary CTAs, or hero studio photography behind scroll observers.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Silicon — GPU Compute** motion profiles: `benchmark-bar-surge`, `lime-edge-scan`, `metric-counter-snap`, `rack-tile-rise`, `tab-block-shift`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 140ms;
  --duration-base: 240ms;
  --duration-slow: 520ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-snap: cubic-bezier(0.25, 0.8, 0.25, 1);
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes siBenchmarkSurge {
  from {
    transform: scaleX(0);
    opacity: 0.45;
  }
  to {
    transform: scaleX(1);
    opacity: 1;
  }
}

@keyframes siLimeEdgeScan {
  0% {
    transform: translate3d(-100%, 0, 0);
    opacity: 0;
  }
  18% {
    opacity: 0.95;
  }
  82% {
    opacity: 0.95;
  }
  100% {
    transform: translate3d(260%, 0, 0);
    opacity: 0;
  }
}

html.js-ready .si-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--reveal-delay, 0ms);
}

html.js-ready .si-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .si-edge-scan-beam::after,
[data-offscreen="true"] .si-skeleton,
.si-edge-scan-beam[data-offscreen="true"]::after,
.si-skeleton[data-offscreen="true"] {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .si-bar-surge,
  .si-edge-scan-beam::after,
  .si-metric-snap,
  .si-tab-indicator,
  .si-skeleton {
    animation: none;
  }

  html.js-ready .si-reveal,
  .si-reveal {
    opacity: 1;
    transform: none;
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
      style={{ "--reveal-delay": `${delayMs}ms` } as CSSProperties}
      className={`si-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
