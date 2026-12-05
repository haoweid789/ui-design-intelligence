# Kinetic — Motion Web Studio — Motion Specification (v2.2.0)

## 1. Motion Philosophy

Motion is Kinetic's primary subject and functional feedback medium. Every breakpoint resize, keyframe selection, and publish action expresses calibrated spring physics using GPU-composited `transform` and `opacity` properties—while remaining 100% respectful of `prefers-reduced-motion` and pausing ambient sweeps offscreen.

---

## 2. Timing Curves & Duration Scale

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--duration-fast` | `140ms` | Hover detents, keyframe highlight, inspector toggle feedback |
| `--duration-base` | `260ms` | Breakpoint stage resize, command palette entry, drawer reveal |
| `--duration-slow` | `420ms` | Spring transition card playback and scroll-reveal settle |
| `--ease-spring` | `cubic-bezier(0.22, 1.24, 0.36, 1)` | Signature Kinetic spring overshoot for stage resize & keyframes |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Silk deceleration for canvas pan and modal entrances |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Crisp inspector accordion and breakpoint segmented switches |

---

## 3. Registered Motion Profiles (5 Primitives)

1. **`stage-spring-resize` (`.kn-stage-resize` / `@keyframes knStageSpringResize`)**:
   - Elastic scale settle (`0.975 -> 1.012 -> 1`) over `340ms var(--ease-spring)` whenever switching breakpoints (`Desktop 1440px`, `Tablet 768px`, `Mobile 390px`) or triggering `Play Transition`.
2. **`keyframe-diamond-pop` (`.kn-diamond-pop` / `@keyframes knKeyframeDiamondPop`)**:
   - Rotated `45deg` diamond keyframe detent (`scale 0.72 -> 1.24 -> 1`) over `260ms var(--ease-spring)` when scrubbing or selecting timeline keyframes.
3. **`blue-beam-sweep` (`.kn-beam-sweep` / `@keyframes knBlueBeamSweep`)**:
   - Subtle ambient electric-blue top-edge shimmer (`translateX(-6% <-> 6%)`, `opacity 0.58 <-> 1`) over `4.8s ease-in-out infinite` on the hero workbench stage. Strictly paused offscreen via `IntersectionObserver` (`data-offscreen="true"`).
4. **`inspector-accordion` (`.kn-accordion-in` / `@keyframes knInspectorAccordion`)**:
   - Crisp `4px` downward reveal over `220ms var(--ease-snappy)` when expanding inspector property groups or diff panels.
5. **`canvas-pan-ease` (`.kn-canvas-pan` / `@keyframes knCanvasPanEase`)**:
   - Smooth `10px` upward settle over `300ms var(--ease-out)` for screen transitions and deploy drawer mounts.

---

## 4. Reduced Motion, Offscreen Pause & No-JS Safety

- **Offscreen Pause**: Hero blue-beam sweeps and live timeline playback observe visibility via `IntersectionObserver` and toggle `data-offscreen="true"` when outside the viewport, halting GPU work via `[data-offscreen="true"] * { animation-play-state: paused !important; }`.
- **In-App Reduced Motion Preview**: Settings includes an interactive `Reduced motion preview` switch that mirrors `@media (prefers-reduced-motion: reduce)` inside the Canvas stage so designers can inspect instant non-animated state transitions directly.
- **No-JS Visibility**: `@media (scripting: none)` keeps all `.kn-reveal` panels immediately visible (`opacity: 1; transform: none;`).
- **OS Reduced Motion**: `@media (prefers-reduced-motion: reduce)` collapses all durations to `0.01ms` while keeping interactive breakpoint widths, slider values, and timeline jumps functional.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Kinetic — Motion Web Studio** motion profiles: `stage-spring-resize`, `keyframe-diamond-pop`, `blue-beam-sweep`, `inspector-accordion`, `canvas-pan-ease`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 140ms;
  --duration-base: 260ms;
  --duration-slow: 420ms;
  --ease-spring: cubic-bezier(0.22, 1.24, 0.36, 1);
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-snappy: cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes knStageSpringResize {
  0% {
    transform: scale(0.975);
    opacity: 0.92;
  }
  65% {
    transform: scale(1.012);
    opacity: 1;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes knKeyframeDiamondPop {
  0% {
    transform: rotate(45deg) scale(0.72);
  }
  60% {
    transform: rotate(45deg) scale(1.24);
  }
  100% {
    transform: rotate(45deg) scale(1);
  }
}

html.js-ready .kn-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--kn-delay, 0ms);
}

html.js-ready .kn-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"],
[data-offscreen="true"] * {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }

  .js-ready .kn-reveal {
    opacity: 1 !important;
    transform: none !important;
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
      style={{ "--kn-delay": `${delayMs}ms` } as CSSProperties}
      className={`kn-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
