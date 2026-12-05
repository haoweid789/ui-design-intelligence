# MOTION.md — Workgrid — Multi-Status OS (v2.2.0)

## 1. Motion Philosophy

A relational Work OS should feel **immediate, tactile, and joyful without ever slowing down rapid data entry**. Clicking a status cell gives a crisp micro-spring confirmation (`220ms`), inserting a new item slides the row cleanly into place, switching between Table and Kanban glides the active tab (`140ms`), and the bottom stacked progress bar smoothly recalculates proportions (`360ms`). All animations use compositor-safe `transform` and `opacity` (plus deliberate progress width transitions).

---

## 2. Physics Curves & Duration Tokens

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--duration-fast` | `140ms` | View tab glide, cell focus outline snap, hover elevation |
| `--duration-base` | `220ms` | Status pill cycle flip, inline row insert, modal entrance |
| `--duration-slow` | `360ms` | Stacked progress rollup bar fill and mount-safe section reveals |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary deceleration for row inserts, drawers, and progress fills |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Instant view switching and spreadsheet cell focus snaps |
| `--ease-spring` | `cubic-bezier(0.34, 1.44, 0.64, 1)` | Tactile micro-pop when cycling a status column cell |

---

## 3. Registered 5-Profile Motion Matrix

| Profile ID | Keyframe | CSS Class | Duration & Curve | Trigger & Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `status-pill-flip` | `wgStatusPillFlip` | `.wg-pill-flip` | `220ms var(--ease-spring)` | Micro-scale pulse (`0.92 -> 1.04 -> 1`) confirming a live click-to-cycle status change (`Working -> Stuck -> Done -> Review`) |
| `grid-row-insert` | `wgGridRowInsert` | `.wg-row-insert` | `220ms var(--ease-out)` | Smooth `translateY(-6px) -> 0` entrance when adding a new item inline to a board group |
| `view-tab-glide` | `wgViewTabGlide` | `.wg-tab-glide` | `140ms var(--ease-snappy)` | Crisp horizontal settle when switching between `Main Table`, `Kanban`, and `Timeline` views |
| `cell-focus-snap` | `wgCellFocusSnap` | `.wg-cell-snap` | `140ms var(--ease-snappy)` | Immediate `2px` electric-indigo focus ring highlight around focused editable cells |
| `progress-bar-fill` | `wgProgressBarFill` | `.wg-progress-fill` | `360ms var(--ease-out)` | Smoothly fills and recalculates stacked Done / Working / Review / Stuck progress segments |

---

## 4. Stagger Cadence

- **Card Grid Stagger**: Landing feature cards and pricing tiers stagger by `45ms` (`--wg-delay: 0ms, 45ms, 90ms`), capped at `160ms`.
- **Table Rows**: Never delay table rows on initial render — data grids render instantaneously so operators can click status cells immediately.
- **Above-the-Fold Guarantee**: Elements visible inside `window.innerHeight - 24` on mount receive `.is-in` immediately.

---

## 5. Offscreen Pause, Reduced Motion & No-JS Guarantees

1. **Offscreen Pause**: Any ambient shimmer or pulsing badge inside `[data-offscreen="true"]` pauses via `animation-play-state: paused !important`.
2. **Reduced Motion (`prefers-reduced-motion: reduce`)**: Collapses durations to `0.01ms`, disables pill bounce and row slide transforms, updates progress bars instantaneously, and forces `.wg-reveal` to `opacity: 1; transform: none`.
3. **No-JS Visibility**: `.wg-reveal` stays visible (`opacity: 1`) without `.js-ready`, reinforced by `@media (scripting: none)`.

---

## 6. Reference CSS Primitives & ScrollReveal Contract

Registered **Workgrid — Multi-Status OS** motion profiles: `status-pill-flip`, `grid-row-insert`, `view-tab-glide`, `cell-focus-snap`, `progress-bar-fill`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 140ms;
  --duration-base: 220ms;
  --duration-slow: 360ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-snappy: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.34, 1.44, 0.64, 1);
}

@keyframes wgStatusPillFlip {
  0% {
    transform: scale(0.92);
    opacity: 0.7;
  }
  65% {
    transform: scale(1.04);
    opacity: 1;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes wgGridRowInsert {
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

html.js-ready .wg-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--wg-delay, 0ms);
}

html.js-ready .wg-reveal.is-in {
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
  .wg-reveal,
  .js-ready .wg-reveal {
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
      style={{ "--wg-delay": `${delayMs}ms` } as CSSProperties}
      className={`wg-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
