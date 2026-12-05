# MOTION.md — Bedrock — Carbon Infra (v2.2.0)

## 1. Productive Architectural Motion Philosophy

Bedrock motion follows a rigid, productive enterprise cadence: swift (`110ms–320ms`), zero overshoot, zero spring wobble, and strictly compositor-driven (`transform` and `opacity`). Every animation mirrors mechanical alignment on an architectural `8px` grid—snapping tiles into view, expanding plan diff bars from left to right, sweeping active tab hairlines, pulsing live execution indicators, and sliding state drawers rigidly along the horizontal rail.

---

## 2. Easing Curves & Duration Scale

| Token | Value | Use |
| :--- | :--- | :--- |
| `--duration-fast` | `110ms` | Button fills, input focus rules, active tab underline shifts |
| `--duration-base` | `200ms` | Grid tile snap, plan bar expand, rigid drawer slide |
| `--duration-slow` | `320ms` | Structural hairline sweep and section band reveal |
| `--ease-out` | `cubic-bezier(0.2, 0, 0.38, 0.9)` | Productive enterprise deceleration for bars and tiles |
| `--ease-snappy` | `cubic-bezier(0.2, 0, 0.2, 1)` | Rigid mechanical slide for drawers and overlays |

---

## 3. Registered Motion Primitives (5 Keyframes)

All 5 motion primitives are defined in `tokens.css` and exposed in `tokens/tailwind.css`:

1. **`grid-tile-snap` (`bdGridTileSnap` / `.bd-tile-snap`)**:
   - `opacity: 0; translate3d(0, 6px, 0)` -> `opacity: 1; translate3d(0, 0, 0)` (`180ms var(--ease-out)`).
   - Used for KPI tiles, module rows, and filtered state ledger results.
2. **`plan-bar-expand` (`bdPlanBarExpand` / `.bd-plan-bar`)**:
   - `scaleX(0)` -> `scaleX(1)` (`transform-origin: left center`, `240ms var(--ease-out)`).
   - Animates `+ add`, `~ change`, and `- destroy` proportion meters whenever a plan or drift scan updates.
3. **`hairline-sweep` (`bdHairlineSweep` / `.bd-hairline-sweep`)**:
   - `scaleX(0)` -> `scaleX(1)` (`280ms var(--ease-out)`).
   - Sweeps active `2px` engineering-blue tab underlines and section dividers into place.
4. **`status-square-pulse` (`bdStatusSquarePulse` / `.bd-status-pulse`)**:
   - Gentle opacity cycle (`1` -> `0.35` -> `1`, `1.8s ease-in-out infinite`) on crisp `0px` status squares for live plan runners and drift watchers.
5. **`drawer-rigid-slide` (`bdDrawerRigidSlide` / `.bd-drawer-slide`)**:
   - `opacity: 0; translate3d(16px, 0, 0)` -> `opacity: 1; translate3d(0, 0, 0)` (`200ms var(--ease-snappy)`).
   - Used when opening the workspace state JSON inspector drawer.

---

## 4. Stagger Matrix

| Pattern | Delay per Item | Max Stagger Cap | Notes |
| :--- | :--- | :--- | :--- |
| Carbon grid KPI tiles | `35ms` | `140ms` | Immediate above-fold mount safety |
| Declarative plan diff rows | `20ms` | `160ms` | Crisp top-to-bottom scan |
| State ledger rows | `18ms` | `126ms` | Capped to keep search filtering instantaneous |

---

## 5. Offscreen Pause, Reduced Motion & No-JS Visibility

- **Offscreen Pause**: Any hero stage or runner container rendering `.bd-status-pulse` MUST wire an `IntersectionObserver` toggling `data-offscreen="true"` when scrolled out of view so `animation-play-state: paused !important;` eliminates background GPU cost.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` immediately cancels all transitions, transforms, pulses, and slides while forcing `opacity: 1 !important`.
- **No-JS Visibility**: `.bd-reveal` remains visible by default unless `html.js-ready` is set, and `@media (scripting: none)` guarantees immediate visibility without JavaScript.

---

## 6. Reference CSS Primitives & ScrollReveal Contract

Registered **Bedrock — Carbon Infra** motion profiles: `grid-tile-snap`, `plan-bar-expand`, `hairline-sweep`, `status-square-pulse`, `drawer-rigid-slide`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 110ms;
  --duration-base: 200ms;
  --duration-slow: 320ms;
  --ease-out: cubic-bezier(0.2, 0, 0.38, 0.9);
  --ease-snappy: cubic-bezier(0.2, 0, 0.2, 1);
}

@keyframes bdGridTileSnap {
  from {
    opacity: 0;
    transform: translate3d(0, 6px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes bdPlanBarExpand {
  from {
    opacity: 0.4;
    transform: scaleX(0);
  }
  to {
    opacity: 1;
    transform: scaleX(1);
  }
}

html.js-ready .bd-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--bd-delay, 0ms);
}

html.js-ready .bd-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .bd-status-pulse,
.bd-status-pulse[data-offscreen="true"] {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  html.js-ready .bd-reveal,
  html.js-ready .bd-reveal.is-in,
  .bd-reveal,
  .bd-reveal.is-in,
  .bd-btn-primary,
  .bd-btn-secondary,
  .bd-btn-tertiary,
  .bd-tile-snap,
  .bd-plan-bar,
  .bd-hairline-sweep,
  .bd-status-pulse,
  .bd-drawer-slide {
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
      style={{ "--bd-delay": `${delayMs}ms` } as CSSProperties}
      className={`bd-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
