# MOTION.md — Workstation Precision Hardware Motion Spec (v2.2.0)

## 1. Motion Philosophy

Motion in **Workstation — Tech Retail** mirrors precision machined hardware detents: immediate actuation, crisp deceleration, and zero spongy bounce. Every animation is strictly compositor-only (`transform` and `opacity`).

## 2. Easing Curves & Duration Scale

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--ease-chevron` | `cubic-bezier(0.22, 1, 0.36, 1)` | Directional blue chevron slides (`+4px`), pill CTA feedback |
| `--ease-tile` | `cubic-bezier(0.16, 1, 0.3, 1)` | Hardware plinth elevation, scroll reveals, spec drawer entrance |
| `--ease-snap` | `cubic-bezier(0.25, 1, 0.5, 1)` | Configurator price settles, radio tier selections, dropdown toggles |
| `--duration-fast` | `150ms` | Button hover states, chevron shifts, focus transitions |
| `--duration-base` | `260ms` | Card lift, configurator price & wattage recalculation settle |
| `--duration-slow` | `440ms` | Below-the-fold band & device tile reveals |

## 3. Five Signature Motion Profiles

1. **`chevron-slide-right`**: Hovering any `.ws-chevron-cta` shifts its `CaretRight` icon `translate3d(4px, 0, 0)` over `150ms var(--ease-chevron)`.
2. **`device-tile-rise`**: Hardware plinth tiles reveal with `wsDeviceTileRise` (`translate3d(0, 14px, 0) -> 0`, `440ms var(--ease-tile)`) staggered at `60ms` intervals (capped at `240ms`).
3. **`config-price-settle`**: Selecting CPU, RAM, NVMe, or Display tiers triggers `wsConfigPriceSettle` (`opacity 0.45 -> 1`, `translate3d(0, 4px, 0) -> 0`, `220ms`) on the recalculated price total so buyers immediately see live price telemetry respond.
4. **`band-polarity-fade`**: Transitions between white gallery bands and dark studio contrast slabs use `wsBandPolarityFade` (`10px` vertical slide + opacity settle).
5. **`pill-cta-snap`**: Primary signal-blue pill buttons depress subtly (`scale(0.985)`) on `:active` and lift cleanly with `--ws-shadow-pill` on `:hover`.

## 4. Ambient Telemetry & Offscreen Pausing

Live thermal/stock status indicators (`.ws-live-dot`) run `wsTelemetryPulse` (`2.4s ease-in-out infinite`). Containers track viewport intersection via `IntersectionObserver` and set `data-offscreen="true"` when outside the viewport, forcing `animation-play-state: paused !important` so zero offscreen GPU work occurs.

## 5. Reduced-Motion & No-JS Safety

- **No-JS Visibility**: `.ws-reveal` defaults to `opacity: 1; transform: none;`. Elements only begin hidden when `.js-ready` is explicitly attached AND the node starts below the initial fold. Above-the-fold hero content is NEVER gated behind scroll observers.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` forces `animation-duration: 0.01ms !important`, `transition-duration: 0.01ms !important`, and `opacity: 1; transform: none` on all `.ws-reveal` blocks.

---

## 6. Reference CSS Primitives & ScrollReveal Contract

Registered **Workstation — Tech Retail** motion profiles: `chevron-slide-right`, `device-tile-rise`, `config-price-settle`, `band-polarity-fade`, `pill-cta-snap`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 150ms;
  --duration-base: 260ms;
  --duration-slow: 440ms;
  --ease-chevron: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-tile: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-snap: cubic-bezier(0.25, 1, 0.5, 1);
  --ease-out: var(--ease-chevron);
}

@keyframes wsChevronSlide {
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(4px, 0, 0);
  }
}

@keyframes wsDeviceTileRise {
  from {
    opacity: 0;
    transform: translate3d(0, 14px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

html.js-ready .ws-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--ws-delay, 0ms);
}

html.js-ready .ws-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .ws-live-dot {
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

  .js-ready .ws-reveal:not(.is-in),
  .ws-reveal {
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
      style={{ "--ws-delay": `${delayMs}ms` } as CSSProperties}
      className={`ws-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
