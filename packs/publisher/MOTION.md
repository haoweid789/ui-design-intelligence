# MOTION.md — Publisher — Independent Press

## 1. Motion Philosophy

Independent press motion feels like a heavy rag-paper galley proof settling onto a press table: **decisive, compositor-only, zero rubbery bounce, and respectful of reading focus**. Motion guides transitions between bands, clarifies live revenue slider recalculations, and confirms issue publishing without ever delaying keyboard workflows.

---

## 2. Easing Curves & Duration Scale

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--duration-fast` | `140ms` | 6px button press detent, access toggle switch, badge updates |
| `--duration-base` | `240ms` | Issue card hover lift, metric fade transitions, dropdown open |
| `--duration-slow` | `420ms` | Alternating editorial band scroll reveal (`pbBandEditorialRise`) |
| `--ease-editorial` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary decelerated curve for bands and cards |
| `--ease-crisp` | `cubic-bezier(0.4, 0, 0.2, 1)` | Direct studio response for buttons and toggles |
| `--ease-drawer` | `cubic-bezier(0.16, 1, 0.3, 1)` | Slide-over member detail drawer entry |
| `--ease-settle` | `cubic-bezier(0.25, 1, 0.5, 1)` | Live telemetry recalculation and modal fade |

---

## 3. Named Motion Profile & Keyframes

All 5 signature choreography patterns animate strictly GPU-composited properties (`opacity` and `transform` / `translate3d` / `scale`):

1. **`band-editorial-rise` (`pbBandEditorialRise`)**: `translate3d(0, 14px, 0)` + `opacity: 0` -> `translate3d(0, 0, 0)` + `opacity: 1` (`420ms var(--ease-editorial)`). Used on alternating white/slate/obsidian section intros.
2. **`btn-crisp-press` (`pbBtnCrispPress`)**: Immediate `scale(0.975)` active press on `.pb-btn-primary` (`140ms var(--ease-crisp)`), reinforcing tactile 6px controls.
3. **`issue-card-lift` (`pbIssueCardLift`)**: Subtle `-2px` upward translate on hover plus staggered `60ms` card entry (`260ms var(--ease-editorial)`).
4. **`metric-fade-in` (`pbMetricFadeIn`)**: `translate3d(0, 6px, 0)` settle (`220ms var(--ease-settle)`) when command palette items or calculated MRR blocks mount.
5. **`drawer-clean-slide` (`pbDrawerCleanSlide`)**: `translate3d(18px, 0, 0)` -> `0` (`260ms var(--ease-drawer)`) for the subscriber activity detail drawer.

---

## 4. Stagger Matrix

| Surface | Element | Stagger Interval | Max Cumulative Delay |
| :--- | :--- | :--- | :--- |
| Hero / Revenue Cards | 3 KPI metric cards | `60ms` | `120ms` |
| Publication Showcase Band | 4 independent press cards | `55ms` | `165ms` |
| Issue Ledger Rows | First 6 visible rows | `35ms` | `175ms` |
| Pricing Plan Grid | 4 audience tiers | `50ms` | `150ms` |

---

## 5. Mandatory Safety & Performance Guards

- **No-JS & Above-the-Fold Visibility**: Scroll reveals only hide elements when `html.js-ready` is present AND the element mounts below the viewport (`rect.top >= window.innerHeight - 24`). If scripts or `IntersectionObserver` are unavailable, `@media (scripting: none)` guarantees `opacity: 1; transform: none;`.
- **Offscreen Ambient Pause**: Any repeating animation (such as the live delivery pulse dot or SVG revenue highlight pulse) MUST sit inside a container tracked by `IntersectionObserver` toggling `data-offscreen="true"`, pausing animations immediately via `[data-offscreen="true"] * { animation-play-state: paused !important; }`.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` forces `opacity: 1`, `transform: none`, `transition: none`, and `animation: none` across all reveals, drawers, cards, and pulses.

---

## 6. Reference CSS Primitives & ScrollReveal Contract

Registered **Publisher — Independent Press** motion profiles: `band-editorial-rise`, `btn-crisp-press`, `issue-card-lift`, `metric-fade-in`, `drawer-clean-slide`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 140ms;
  --duration-base: 240ms;
  --duration-slow: 420ms;
  --ease-editorial: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-crisp: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-drawer: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-settle: cubic-bezier(0.25, 1, 0.5, 1);
}

@keyframes pbBandEditorialRise {
  from {
    opacity: 0;
    transform: translate3d(0, 14px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes pbBtnCrispPress {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(0.975);
  }
  100% {
    transform: scale(1);
  }
}

html.js-ready .pb-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--pb-delay, 0ms);
}

html.js-ready .pb-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .pb-signal-dot,
.pb-signal-dot[data-offscreen="true"] {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  html.js-ready .pb-reveal,
  html.js-ready .pb-reveal.is-in,
  .pb-reveal,
  .pb-reveal.is-in,
  .pb-card,
  .pb-card:hover,
  .pb-btn-primary,
  .pb-btn-outline,
  .pb-band-rise,
  .pb-issue-lift,
  .pb-metric-fade,
  .pb-drawer-slide,
  .pb-signal-dot {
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
      style={{ "--pb-delay": `${delayMs}ms` } as CSSProperties}
      className={`pb-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
