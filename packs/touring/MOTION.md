# Touring — German Motorsport — Motion Specification (v2.2.0)

## 1. Motion Philosophy

Touring's motion is mechanical, damped, and exact—like a dual-clutch upshift or analog-digital tachometer needle snapping into place with zero spongy wobble. Every transition targets GPU-composited `transform`, `opacity`, or `stroke-dashoffset`.

---

## 2. Timing Curves & Duration Scale

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--duration-fast` | `150ms` | Trim swatch selection and `2px` button state snap |
| `--duration-base` | `280ms` | Tri-tone pinstripe draw, counter settle, drawer reveal |
| `--duration-slow` | `480ms` | Tachometer arc sweep and panel entrance (`ScrollReveal`) |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Fast initial torque with damped mechanical settle |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Crisp atelier option toggle and drive-mode switch |

---

## 3. Registered Motion Profiles (5 Primitives)

1. **`tachometer-sweep` (`.tr-tach-sweep`)**: Sweeps the semicircular RPM gauge stroke cleanly over `480ms var(--ease-out)` whenever drive mode switches (`Road 7,400 RPM`, `Sport 8,200 RPM`, `Track 8,800 RPM`).
2. **`tri-pinstripe-draw` (`.tr-pinstripe-draw`)**: Horizontal left-to-right `scaleX(0 -> 1)` draw over `340ms` revealing the `4px` tri-tone performance rule.
3. **`trim-swatch-snap` (`.tr-swatch-snap`)**: Rapid `180ms` vertical lock when selecting exterior paint, forged center-lock wheels, or brake packages.
4. **`spec-counter-roll` (`.tr-counter-roll`)**: Crisp `260ms` settle on recalculated curb weight (`kg`), downforce (`kg`), and build price cells.
5. **`panel-precision-rise` (`.tr-panel-rise`)**: Measured `10px` entrance over `360ms` for atelier and track-day panels.

---

## 4. Offscreen Pause, Reduced Motion & No-JS Safety

- Ambient redline indicator pulses pause automatically offscreen via `IntersectionObserver` (`[data-offscreen="true"] * { animation-play-state: paused !important; }`).
- `@media (scripting: none)` enforces full visibility on `.tr-reveal`.
- `@media (prefers-reduced-motion: reduce)` collapses all durations to `0.01ms` while keeping interactive tachometer readings, weight/downforce calculators, and unit switches instant.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Touring — German Motorsport** motion profiles: `tachometer-sweep`, `tri-pinstripe-draw`, `trim-swatch-snap`, `spec-counter-roll`, `panel-precision-rise`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 150ms;
  --duration-base: 280ms;
  --duration-slow: 480ms;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-snappy: cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes trTachometerSweep {
  from {
    stroke-dashoffset: 260;
  }
  to {
    stroke-dashoffset: var(--tr-tach-offset, 48);
  }
}

@keyframes trTriPinstripeDraw {
  from {
    transform: scaleX(0);
    transform-origin: left center;
  }
  to {
    transform: scaleX(1);
    transform-origin: left center;
  }
}

html.js-ready .tr-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--tr-delay, 0ms);
}

html.js-ready .tr-reveal.is-in {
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

  .js-ready .tr-reveal {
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
      style={{ "--tr-delay": `${delayMs}ms` } as CSSProperties}
      className={`tr-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
