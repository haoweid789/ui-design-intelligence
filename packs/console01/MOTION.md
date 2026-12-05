# MOTION.md — Console01 — Y2K Chrome Web (v2.2.0)

## 1. Motion Personality

Console01 motion mimics **precision turn-of-the-millennium console hardware**: crisp mechanical button detents (`110ms`), decisive amber LED indicator ticks, steady PCB circuit signal pulses, and firm cartridge-slot insertion slides. Zero floaty inertia or muddy blurs.

---

## 2. Easing Curves & Duration Scale

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--duration-fast` | `110ms` | Mechanical bevel detent (`translateY(1px)`), hover switch highlight |
| `--duration-base` | `210ms` | Cartridge slot slide-in, drawer open, tab focus transition |
| `--duration-slow` | `340ms` | Progressive deck reveals and memory meter transitions |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Crisp hardware deceleration for slots and modals |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | State toggles and bevel border shifts |
| `--ease-detent` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Tactile physical push-switch click compression |

---

## 3. Registered Motion Profile (5 Primitives)

| Primitive | Keyframe / Mechanism | Duration & Curve | Target Element |
| :--- | :--- | :--- | :--- |
| `bevel-press-detent` | `c1-bevel-press-detent` + `:active` shadow invert | `110ms var(--ease-detent)` | Primary amber switches and chrome toolbar buttons |
| `amber-led-blink` | `c1-amber-led-blink` (`opacity 1 -> 0.42`) | `1.8s steps(2, end) infinite` | Active console power & saved-slot amber LED indicator |
| `circuit-trace-flow` | `c1-circuit-trace-flow` (`stroke-dashoffset: 36 -> 0`) | `2.4s ease-in-out infinite` | PCB hero telemetry traces (paused offscreen) |
| `cartridge-slot-slide` | `c1-cartridge-slot-slide` (`translateY(10px) -> 0`) | `210ms var(--ease-out)` | Active cartridge inspector swap & strategy drawer |
| `marquee-pixel-scroll` | `c1-marquee-pixel-scroll` (`translateX(0) -> -50%`) | `24s steps(120, end) infinite` | Optional compact ticker ribbon (paused offscreen) |

---

## 4. Stagger, Offscreen Pause & Reduced Motion

1. **Above-the-Fold Hero Unblocked**: Never hide the Hero headline or Circuit HUD behind an observer delay; immediate paint guarantees fast LCP.
2. **Offscreen Animation Pause**: Every container running `c1-led-pulse`, `c1-circuit-flow`, or `c1-marquee-track` binds an `IntersectionObserver` writing `data-offscreen="true"` when outside the viewport so `[data-offscreen="true"] * { animation-play-state: paused !important; }` stops idle GPU/CPU work.
3. **No-JS Visibility**: `.c1-reveal` stays `opacity: 1; transform: none;` unless `.js-ready` is set on `<html>`, backed by `@media (scripting: none)`.
4. **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Freezes LED blinks, circuit dash motion, marquee scrolls, and detent shifts cleanly while keeping LEDs lit and panels visible.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Console01 — Y2K Chrome Web** motion profiles: `bevel-press-detent`, `amber-led-blink`, `circuit-trace-flow`, `cartridge-slot-slide`, `marquee-pixel-scroll`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 110ms;
  --duration-base: 210ms;
  --duration-slow: 340ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-snappy: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-detent: cubic-bezier(0.2, 0.8, 0.2, 1);
}

@keyframes c1-bevel-press-detent {
  0% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(1.5px);
  }
  100% {
    transform: translateY(0);
  }
}

@keyframes c1-amber-led-blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.42;
  }
}

html.js-ready .c1-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--c1-delay, 0ms);
}

html.js-ready .c1-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"],
[data-offscreen="true"] * {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  .c1-led-pulse,
  .c1-circuit-flow,
  .c1-slot-enter,
  .c1-marquee-track {
    animation: none !important;
  }

  .c1-reveal,
  .js-ready .c1-reveal {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }

  .c1-btn-bevel {
    transition: none !important;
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
      style={{ "--c1-delay": `${delayMs}ms` } as CSSProperties}
      className={`c1-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
