# MOTION.md — Coffeehouse — Craft Retail (v2.2.0)

## 1. Motion Personality

Coffeehouse motion is **warm, tactile, and unhurried**—inspired by ceramic cups settling on oak tables, espresso tampers locking cleanly, and loyalty star meters filling with steady poise. Every transition animates compositor-friendly properties (`transform`, `opacity`, `clip-path`) with zero layout thrash.

---

## 2. Easing Curves & Duration Scale

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--duration-fast` | `150ms` | Pill button press (`scale(0.95)`), hover elevation, chip focus |
| `--duration-base` | `260ms` | Modifier toggle spring, bag badge pop, warm tab crossfade |
| `--duration-slow` | `400ms` | Menu card scroll reveal, FAQ accordion expansion |
| `--ease-out` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Measured café deceleration for reveals, drawers, and meters |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Clean color/border shifts on interactive controls |
| `--ease-spring` | `cubic-bezier(0.32, 1.56, 0.61, 1)` | Friendly overshoot bounce on checked pills and bag counter pops |
| `--ease-press` | `cubic-bezier(0.2, 0, 0, 1)` | Tactile detent press compression (`scale(0.95)`) |

---

## 3. Registered Motion Profile (5 Primitives)

| Primitive | Keyframe / Mechanism | Duration & Curve | Target Element |
| :--- | :--- | :--- | :--- |
| `star-meter-fill` | `cf-star-meter-fill` (`scaleX(0) -> scaleX(1)`) | `560ms var(--ease-out)` | Loyalty star progress track on load & tier unlock |
| `menu-card-rise` | `cf-menu-card-rise` / `.cf-reveal.is-in` (`translateY(12px) -> 0`) | `400ms var(--ease-out)` | Staggered menu & subscription cards (`45ms` stagger, max `225ms`) |
| `pill-toggle-spring` | `cf-pill-toggle-spring` (`scale(0.92) -> 1.04 -> 1`) | `260ms var(--ease-spring)` | Size (`Tall/Grande/Venti`) and milk modifier selection pills |
| `bag-badge-pop` | `cf-bag-badge-pop` (`scale(0.76) -> 1.16 -> 1`) | `280ms var(--ease-spring)` | Header pickup bag item counter when adding a beverage |
| `warm-fade-in` | `cf-warm-fade-in` (`opacity 0, translateY(6px) -> 1, 0`) | `260ms var(--ease-out)` | Screen switches, customizer feedback toasts, and receipt drawers |

---

## 4. Stagger Matrix

- **Menu Grid Cards**: `45ms` per visible column index, capped at `225ms` so rows below index 5 enter promptly.
- **Rewards Tier Cards**: `60ms` across the 3 status tiers (`Green Leaf`, `Roasted Gold`, `Reserve Roaster`).
- **Above-the-Fold Hero**: Never delay hero typography or `/images/hero-pour.webp` behind an `IntersectionObserver`; hero content renders visibly on initial paint (`LCP` unblocked).

---

## 5. Offscreen Pause, No-JS & Reduced-Motion Guarantees

1. **Offscreen Pause**: Any repeating ambient SVG/canvas progress ring or steam shimmer MUST attach an `IntersectionObserver` toggling `data-offscreen="true"` when outside the viewport so `[data-offscreen="true"] * { animation-play-state: paused !important; }` saves CPU/battery.
2. **No-JS Safety**: `.cf-reveal` defaults to `opacity: 1; transform: none;` unless `.js-ready` is applied by hydrated JS, backed by `@media (scripting: none)` forcing immediate visibility.
3. **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Disables all keyframe animations, removes `scale(0.95)` / hover translate shifts, snaps star meters directly to target width, and ensures every panel and reveal renders immediately at full opacity.

---

## 6. Reference CSS Primitives & ScrollReveal Contract

Registered **Coffeehouse — Craft Retail** motion profiles: `star-meter-fill`, `menu-card-rise`, `pill-toggle-spring`, `bag-badge-pop`, `warm-fade-in`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 150ms;
  --duration-base: 260ms;
  --duration-slow: 400ms;
  --ease-out: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --ease-snappy: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.32, 1.56, 0.61, 1);
  --ease-press: cubic-bezier(0.2, 0, 0, 1);
}

@keyframes cf-star-meter-fill {
  from {
    transform: scaleX(0);
    opacity: 0.65;
  }
  to {
    transform: scaleX(1);
    opacity: 1;
  }
}

@keyframes cf-menu-card-rise {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

html.js-ready .cf-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--cf-delay, 0ms);
}

html.js-ready .cf-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"],
[data-offscreen="true"] * {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  .cf-star-fill,
  .cf-pill-spring,
  .cf-bag-pop,
  .cf-warm-enter,
  .cf-skeleton {
    animation: none !important;
  }

  .cf-reveal,
  .js-ready .cf-reveal {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }

  .cf-card,
  .cf-btn-pill {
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
      style={{ "--cf-delay": `${delayMs}ms` } as CSSProperties}
      className={`cf-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
