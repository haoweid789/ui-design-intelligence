# MOTION.md — Sportline — Athletic Retail (v2.2.0)

## 1. Motion Philosophy

Athletic retail motion should feel **explosive yet tightly disciplined — like a carbon sprint plate snapping off the track**. Campaign headlines land decisively (`420ms` impact curve), studio product frames scale subtly on hover (`1.03`), size tiles snap cleanly (`140ms`), black pill CTAs give a physical press detent (`120ms`), and the shopping bag glides in smoothly (`240ms`).

---

## 2. Physics Curves & Duration Tokens

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--duration-fast` | `140ms` | Size chip snap, US/EU toggle, black pill press detent |
| `--duration-base` | `240ms` | Bag drawer glide, product tile zoom, spec drawer reveal |
| `--duration-slow` | `420ms` | Monumental uppercase headline slam and scroll reveals |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Deceleration for slide-over bag and drawers |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Instant size tile and filter selection |
| `--ease-impact` | `cubic-bezier(0.16, 1, 0.3, 1)` | Decisive athletic deceleration for display lockups |

---

## 3. Registered 5-Profile Motion Matrix

| Profile ID | Keyframe | CSS Class | Duration & Curve | Trigger & Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `headline-impact-slam` | `sp2HeadlineImpactSlam` | `.sp2-headline-slam` | `420ms var(--ease-impact)` | Tight `translateY(14px) scale(0.985) -> 1` arrival for uppercase campaign titles |
| `drop-tile-zoom` | `sp2DropTileZoom` | hover transform | `240ms var(--ease-out)` | Crisp `scale(1 -> 1.03)` studio frame zoom inside `overflow: hidden` plinth |
| `size-chip-snap` | `sp2SizeChipSnap` | `.sp2-size-snap` | `140ms var(--ease-snappy)` | Tactile micro-snap when selecting a `US` or `EU` shoe size tile |
| `pill-black-press` | `sp2PillBlackPress` | `.sp2-pill-press` | `120ms var(--ease-snappy)` | Confident `scale(0.97 -> 1)` click detent on black full-pill CTAs |
| `bag-drawer-glide` | `sp2BagDrawerGlide` | `.sp2-bag-glide` | `240ms var(--ease-out)` | Smooth `translateX(16px) -> 0` entrance for slide-over shopping bag drawer |

---

## 4. Safeguards (Offscreen Pause, Reduced Motion, No-JS)

- **Offscreen Pause**: Pause repeating drop countdown dot pulses inside `[data-offscreen="true"]` via `IntersectionObserver`.
- **Reduced Motion (`prefers-reduced-motion: reduce`)**: Collapses durations to `0.01ms`, disables hover image scaling and headline slams, and guarantees immediate `.sp2-reveal` visibility.
- **No-JS Visibility**: `.sp2-reveal` remains fully visible without `.js-ready` and under `@media (scripting: none)`.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Sportline — Athletic Retail** motion profiles: `headline-impact-slam`, `drop-tile-zoom`, `size-chip-snap`, `pill-black-press`, `bag-drawer-glide`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 140ms;
  --duration-base: 240ms;
  --duration-slow: 420ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-snappy: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-impact: cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes sp2HeadlineImpactSlam {
  from { opacity: 0; transform: translateY(14px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes sp2DropTileZoom {
  from { transform: scale(1); }
  to { transform: scale(1.03); }
}

html.js-ready .sp2-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--sp2-delay, 0ms);
}

html.js-ready .sp2-reveal.is-in {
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
  .sp2-reveal,
  .js-ready .sp2-reveal {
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
      style={{ "--sp2-delay": `${delayMs}ms` } as CSSProperties}
      className={`sp2-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
