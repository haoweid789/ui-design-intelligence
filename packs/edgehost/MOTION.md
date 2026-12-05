# MOTION.md — Edgehost — Web Edge Cloud Choreography Specification (v2.2.0)

Edgehost's motion language mirrors atomic edge delivery: decisive, low-latency, and strictly GPU-composited (`transform` and `opacity` only). Large rounded white deployment stages glide smoothly into place without bounce, electric-cyan action pills respond with a crisp tactile spring, build streams sweep smoothly across atomic tracks, and global PoP indicators pulse calmly without distracting from log text.

---

## 1. Motion Token & Cubic-Bezier Curve Table

| Token | Value | Character & Usage |
| :--- | :--- | :--- |
| `--ease-glide` | `cubic-bezier(0.16, 1, 0.3, 1)` | Exponential deceleration for `stage-card-glide` entrances and `<ScrollReveal>` sections |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Controlled micro-overshoot for `cyan-pill-spring` confirmations and button press recovery |
| `--ease-rail` | `cubic-bezier(0.22, 1, 0.36, 1)` | Crisp horizontal ease for `tab-rail-shift` environment tabs and PoP region switchers |
| `--ease-out` | `cubic-bezier(0.2, 0, 0, 1)` | Neutral deceleration for border tints, hover fills, and focus state transitions |
| `--duration-fast` | `150ms` | Pill hover color swaps, copy feedback toggles, badge state changes |
| `--duration-base` | `260ms` | Segmented tab panel shifts, pill spring settle, drawer/palette open |
| `--duration-slow` | `440ms` | Deployment stage scroll reveal and hero card entrance |

---

## 2. Five Registered Motion Profiles (`meta.json` `motionProfile`)

All 5 profiles are implemented as CSS `@keyframes` in `tokens.css` and bridged into `tokens/tailwind.css`:

| Profile Slug | CSS Keyframe & Class | Duration & Easing | Animated Properties | Target Surface |
| :--- | :--- | :--- | :--- | :--- |
| `stage-card-glide` | `@keyframes ehStageCardGlide` / `.eh-stage-glide` / `.eh-reveal` | `440ms` `var(--ease-glide)` | `opacity`, `translate3d(0, 14px, 0)` | Pure white deployment stages, KPI grids, pricing tiers |
| `cyan-pill-spring` | `@keyframes ehCyanPillSpring` / `.eh-pill-spring` | `240ms` `var(--ease-spring)` | `scale(0.95 → 1.03 → 1)` | Primary deploy pill confirmation, promote/invoke feedback |
| `deploy-progress-sweep` | `@keyframes ehDeployProgressSweep` / `.eh-deploy-sweep` | `1600ms` `cubic-bezier(0.4, 0, 0.2, 1)` infinite | `translate3d(-110% → 250%, 0, 0)` | Atomic build progress bars and loading skeleton tracks |
| `region-dot-pulse` | `@keyframes ehRegionDotPulse` / `.eh-region-dot::after` | `2200ms` `ease-in-out` infinite | `opacity`, `scale(1 → 1.42)` | Live PoP status beacons (`38 PoPs`, `iad1`, `fra1`, `sin1`) |
| `tab-rail-shift` | `@keyframes ehTabRailShift` / `.eh-tab-panel` | `220ms` `var(--ease-rail)` | `opacity`, `translate3d(6px → 0, 0, 0)` | Environment filter panels (`Production`/`Preview`/`Failed`) & PoP tabs |

---

## 3. Stagger Cadence & Scroll Reveal Rules

| Surface | Delay Step (`delayMs`) | Cap | Implementation Rule |
| :--- | :--- | :--- | :--- |
| **Hero Headline → Lead → Pill Pair** | `0ms` / `60ms` / `110ms` | `160ms` | Immediately visible on mount; never stall LCP hero text |
| **KPI Metric Row (3–4 Cards)** | `50ms` per card | `200ms` | Wrap each card in `<ScrollReveal delayMs={i * 50}>` |
| **Deployment Stage Grid (2–3 Cols)** | `60ms` per stage | `240ms` | Trigger once (`io.disconnect()` after reveal) |
| **Horizontal Overflow Rail (`overflow-x-auto`)** | `0ms` (outer track only) | `0ms` | **NEVER** wrap individual off-screen horizontal cards in `<ScrollReveal>`; wrap the outer track container instead |

---

## 4. Mandatory Safety Guarantees

1. **No-JS & Hydration Visibility (`html.js-ready`)**:
   `.eh-reveal` defaults to `opacity: 1; transform: none;` unless `html.js-ready` is present. `templates/ScrollReveal.tsx` runs an immediate mount bounding-rect check (`top < window.innerHeight - 24`), checks `typeof IntersectionObserver === "undefined"`, attaches a passive scroll fallback listener, and disconnects after revealing so zero elements ever get stuck at `opacity: 0`. Also guarded by `@media (scripting: none)`.
2. **Offscreen Ambient Animation Pause (`[data-offscreen="true"]`)**:
   Every container holding an infinite animation (`.eh-deploy-sweep` progress bars or `.eh-region-dot` beacons) MUST support `data-offscreen="true"` when scrolled outside the viewport (`animation-play-state: paused !important;`), preserving battery and main-thread frame budgets.
3. **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**:
   Collapses every `.eh-reveal`, `.eh-stage-glide`, `.eh-pill-spring`, `.eh-tab-panel`, `.eh-deploy-sweep`, and `.eh-region-dot::after` transition and keyframe to `none !important` with `opacity: 1 !important; transform: none !important;`.
4. **Zero Layout Thrash**:
   Never animate `width`, `height`, `top`, `left`, `margin`, `padding`, `box-shadow`, or `filter: blur()`. All 5 keyframes touch strictly `transform` and `opacity`.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Edgehost — Web Edge Cloud** motion profiles: `stage-card-glide`, `cyan-pill-spring`, `deploy-progress-sweep`, `region-dot-pulse`, `tab-rail-shift`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 150ms;
  --duration-base: 260ms;
  --duration-slow: 440ms;
  --ease-glide: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-rail: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-out: cubic-bezier(0.2, 0, 0, 1);
}

@keyframes ehStageCardGlide {
  from {
    opacity: 0;
    transform: translate3d(0, 14px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes ehCyanPillSpring {
  0% {
    transform: scale(0.95);
  }
  55% {
    transform: scale(1.03);
  }
  100% {
    transform: scale(1);
  }
}

html.js-ready .eh-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--eh-delay, 0ms);
}

html.js-ready .eh-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] *,
[data-offscreen="true"] *::before,
[data-offscreen="true"] *::after {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  html.js-ready .eh-reveal,
  html.js-ready .eh-reveal.is-in,
  .eh-reveal,
  .eh-reveal.is-in,
  .eh-stage,
  .eh-stage-glide,
  .eh-pill-primary,
  .eh-pill-electric,
  .eh-pill-spring,
  .eh-tab-panel,
  .eh-deploy-sweep,
  .eh-region-dot::after {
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
      style={{ "--eh-delay": `${delayMs}ms` } as CSSProperties}
      className={`eh-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
