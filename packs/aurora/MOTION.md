# Aurora — Electric Mobility — Motion Specification (v2.2.0)

## 1. Motion Philosophy

Aurora's motion language mirrors electric powertrain delivery: silent, instant, and zero-overshoot. Every calibration bar, trim switch, and button inversion moves along composed `0.33s` automotive timing curves using GPU-composited `transform` and `opacity`.

---

## 2. Timing Curves & Duration Scale

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--duration-fast` | `160ms` | `0px` ghost-to-solid button inversion and trim highlight |
| `--duration-base` | `330ms` | Signature `0.33s` range bar calibration and drawer reveal |
| `--duration-slow` | `520ms` | Minimal showroom stage entrance (`ScrollReveal`) |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Composed deceleration for WLTP range and kW bars |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Instantaneous `0px` control inversion and trim switches |
| `--ease-smooth` | `cubic-bezier(0.25, 0.1, 0.25, 1)` | Subtle overhead aurora light ribbon drift |

---

## 3. Registered Motion Profiles (5 Primitives)

1. **`aurora-ribbon-drift` (`.au-ribbon-drift`)**: Gentle horizontal shimmer (`translateX(-4% <-> 4%)`) over `6.4s` on the showroom horizon glow, paused automatically offscreen via `IntersectionObserver` (`data-offscreen="true"`) and toggleable in Settings.
2. **`range-bar-calibrate` (`.au-range-calibrate`)**: Left-origin `scaleX(0.35 -> 1)` horizontal fill over `330ms var(--ease-out)` whenever the user switches trim, wheel aero package, or km/mi units.
3. **`btn-zero-invert` (`.au-btn-ghost`)**: Crisp `160ms` polarity inversion (`transparent/white` -> `white/obsidian`) on architectural `0px` ghost controls.
4. **`stage-minimal-fade` (`.au-stage-fade`)**: Quiet `10px` vertical settle over `420ms` as screens and specification panels enter.
5. **`trim-switch-snap` (`.au-trim-snap`)**: Rapid `220ms` metric snap when toggling between `Standard RWD`, `Long Range AWD`, and `Performance Dual`.

---

## 4. Offscreen Pause, Reduced Motion & No-JS Fallback

- Ambient aurora ribbon drift halts immediately when outside the viewport via `[data-offscreen="true"] * { animation-play-state: paused !important; }`.
- `@media (scripting: none)` guarantees all `.au-reveal` modules remain at `opacity: 1; transform: none;`.
- `@media (prefers-reduced-motion: reduce)` collapses all animation durations to `0.01ms` while keeping interactive trim calculations and unit switches instantaneous.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Aurora — Electric Mobility** motion profiles: `aurora-ribbon-drift`, `range-bar-calibrate`, `btn-zero-invert`, `stage-minimal-fade`, `trim-switch-snap`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 160ms;
  --duration-base: 330ms;
  --duration-slow: 520ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-snappy: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-smooth: cubic-bezier(0.25, 0.1, 0.25, 1);
}

@keyframes auAuroraRibbonDrift {
  0%,
  100% {
    opacity: 0.56;
    transform: translateX(-4%);
  }
  50% {
    opacity: 0.94;
    transform: translateX(4%);
  }
}

@keyframes auRangeBarCalibrate {
  from {
    transform: scaleX(0.35);
    transform-origin: left center;
  }
  to {
    transform: scaleX(1);
    transform-origin: left center;
  }
}

html.js-ready .au-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--au-delay, 0ms);
}

html.js-ready .au-reveal.is-in {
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

  .js-ready .au-reveal {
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
      style={{ "--au-delay": `${delayMs}ms` } as CSSProperties}
      className={`au-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
