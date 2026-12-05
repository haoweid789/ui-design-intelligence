# Neobank — Metal Banking Motion Specification (`MOTION.md`)

## 1. Kinetic Character

Neobank's motion language mirrors milled titanium and instant interbank settlement: **crisp, weighted, and immediately responsive**, never bouncy or sluggish. Every animation runs exclusively on GPU-composited properties (`transform`, `opacity`) and obeys `prefers-reduced-motion: reduce`.

---

## 2. Easing Curves & Duration Ladder

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--duration-fast` | `150ms` | Pill hover/active press, Freeze Card switch, tab change |
| `--duration-base` | `240ms` | FX rate tick update, currency swap transition, badge settle |
| `--duration-slow` | `400ms` | Transfer trace sheet entrance, progressive scroll reveal |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary deceleration for drawers, reveals, FX ticks |
| `--ease-decel` | `cubic-bezier(0.2, 0.7, 0.3, 1)` | Slow specular sheen sweep across brushed metal surfaces |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Toggle switches, focus rings, filter selection |
| `--ease-spring` | `cubic-bezier(0.34, 1.48, 0.64, 1)` | Subtle tactile rebound on sharp pill CTA confirmation |

---

## 3. Registered Motion Profiles (5 Kit Primitives + Skeleton)

| Profile ID | CSS Class / Keyframe | Duration & Curve | Trigger & Behavior |
| :--- | :--- | :--- | :--- |
| `metal-card-shimmer` | `.nb-metal-sheen` / `nbMetalCardShimmer` | `5.6s var(--ease-decel) infinite` | Diagonal specular gleam sweeping across the brushed metal card; pauses offscreen (`[data-offscreen="true"]`) and when card is frozen. |
| `fx-rate-tick` | `.nb-fx-tick` / `nbFxRateTick` | `220ms var(--ease-out)` | Crisp `4px` upward settle whenever base/quote currencies swap or live interbank rate refreshes. |
| `pill-press-spring` | `.nb-pill-spring` / `nbPillPressSpring` | `240ms var(--ease-spring)` | Tactile detent spring applied to pill confirmation states (`Converted`, `Card Frozen`, `Copied`). |
| `sheet-rise-smooth` | `.nb-sheet-rise` / `nbSheetRiseSmooth` | `320ms var(--ease-out)` | `14px` upward entrance + opacity fade for the `⌘K` Command Palette and Transfer Trace Drawer. |
| `badge-glow-settle` | `.nb-badge-settle` / `nbBadgeGlowSettle` | `200ms var(--ease-out)` | Crisp scale (`0.95 → 1`) settle when a status chip transitions (`Active → Frozen`, `Pending → Settled`). |
| `skeleton-pulse` | `.nb-skeleton` / `nbSkeletonPulse` | `1.5s ease-in-out infinite` | Opacity-only (`0.44 ↔ 0.88`) pulse for loading balances and live telemetry dots (`.nb-live-dot`). |

---

## 4. Stagger Budgets & Viewport Safety

- **Scroll Reveal Stagger**: Cap sequential tile staggers at `45ms` increments with a maximum cumulative delay of `240ms` (`--nb-delay`), ensuring cards settle briskly inside narrow slide-over panels.
- **Immediate Above-the-Fold Visibility**: `<ScrollReveal />` inspects `getBoundingClientRect().top < window.innerHeight - 24` synchronously on mount so hero content and top KPI tiles NEVER flash invisible.
- **No-JS Fallback**: `tokens.css` gates `.nb-reveal` opacity hiding behind `html.js-ready` and explicitly restores `opacity: 1; transform: none;` inside `@media (scripting: none)`.

---

## 5. Offscreen Pause & Reduced-Motion Contract

1. **Offscreen Pause**: Wrap repeating ambient elements (the brushed-metal sheen layer, live FX pulse dots, and SVG telemetry curves) inside an `IntersectionObserver`-tracked container setting `data-offscreen={isVisible ? "false" : "true"}`. `tokens.css` forces `animation-play-state: paused !important;` whenever `[data-offscreen="true"]` is active.
2. **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` zeroes all transitions and animations, locks `.nb-reveal` at `opacity: 1`, and freezes `.nb-metal-sheen` and `.nb-live-dot` cleanly without hiding content.

---

## 6. Reference CSS Primitives & ScrollReveal Contract

Registered **Neobank — Metal Banking** motion profiles: `metal-card-shimmer`, `fx-rate-tick`, `pill-press-spring`, `sheet-rise-smooth`, `badge-glow-settle`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 150ms;
  --duration-base: 240ms;
  --duration-slow: 400ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-decel: cubic-bezier(0.2, 0.7, 0.3, 1);
  --ease-snappy: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.34, 1.48, 0.64, 1);
}

@keyframes nbMetalCardShimmer {
  0% {
    transform: translate3d(-125%, 0, 0) skewX(-18deg);
    opacity: 0;
  }
  20% {
    opacity: 0.42;
  }
  50% {
    transform: translate3d(165%, 0, 0) skewX(-18deg);
    opacity: 0;
  }
  100% {
    transform: translate3d(165%, 0, 0) skewX(-18deg);
    opacity: 0;
  }
}

@keyframes nbFxRateTick {
  0% {
    opacity: 0.55;
    transform: translate3d(0, 4px, 0);
  }
  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

html.js-ready .nb-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--nb-delay, 0ms);
}

html.js-ready .nb-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .nb-metal-sheen,
[data-offscreen="true"] .nb-skeleton,
[data-offscreen="true"] .nb-live-dot,
.nb-metal-sheen[data-offscreen="true"],
.nb-skeleton[data-offscreen="true"],
.nb-live-dot[data-offscreen="true"] {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  html.js-ready .nb-reveal,
  html.js-ready .nb-reveal.is-in,
  .nb-reveal,
  .nb-reveal.is-in,
  .nb-btn-primary,
  .nb-btn-contrast,
  .nb-btn-outline,
  .nb-metal-sheen,
  .nb-fx-tick,
  .nb-pill-spring,
  .nb-sheet-rise,
  .nb-badge-settle,
  .nb-skeleton,
  .nb-live-dot {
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
      style={{ "--nb-delay": `${delayMs}ms` } as CSSProperties}
      className={`nb-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
