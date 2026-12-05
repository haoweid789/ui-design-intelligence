# MOTION.md — Dealpulse — Community Deals (v2.2.0)

## 1. Motion Philosophy

Community deal voting thrives on **instant, crisp tactile feedback**. Upvoting a hot deal snaps the temperature meter (`220ms` spring), posting a fresh deal slides the card to the top of the feed (`220ms`), switching category filters clicks cleanly (`140ms`), and the `HOT` flame indicator pulses gently without competing with reading speed.

---

## 2. Physics Curves & Duration Tokens

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--duration-fast` | `140ms` | Filter pill snap, sort toggle, category focus |
| `--duration-base` | `220ms` | Hot/Cold vote temperature pop, new deal insert, alert drawer open |
| `--duration-slow` | `360ms` | Mount-safe section scroll reveals |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary deceleration for feed rows and drawers |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Crisp category filter snaps |
| `--ease-spring` | `cubic-bezier(0.34, 1.48, 0.64, 1)` | Tactile scale pop when clicking Hot (+10°) or Cold (-10°) |

---

## 3. Registered 5-Profile Motion Matrix

| Profile ID | Keyframe | CSS Class | Duration & Curve | Trigger & Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `vote-temp-pop` | `dpVoteTempPop` | `.dp-vote-pop` | `220ms var(--ease-spring)` | Tactile scale pop (`0.92 -> 1.08 -> 1`) confirming a community Hot/Cold temperature vote |
| `deal-row-insert` | `dpDealRowInsert` | `.dp-row-insert` | `220ms var(--ease-out)` | Crisp `translateY(-8px) -> 0` entrance when posting a new community deal |
| `badge-hot-pulse` | `dpBadgeHotPulse` | `.dp-hot-pulse` | `2000ms ease-in-out infinite` | Subtle rhythmic pulse on trending `+300°` hot-deal flames (paused offscreen!) |
| `filter-pill-snap` | `dpFilterPillSnap` | `.dp-pill-snap` | `140ms var(--ease-snappy)` | Immediate micro-settle when switching category pills or sort orders |
| `drawer-fast-open` | `dpDrawerFastOpen` | `.dp-drawer-open` | `220ms var(--ease-out)` | Fast reveal for price-history sparkline drawers and Post Deal modal |

---

## 4. Stagger Cadence & Safeguards

- **Feed Rows**: Render immediately with `0ms` delay so dense deal lists never feel sluggish; stagger landing highlights by `45ms` capped at `150ms`.
- **Offscreen Pause**: Wrap repeating `.dp-hot-pulse` badges inside `IntersectionObserver`-watched containers setting `data-offscreen="true"` when outside the viewport.
- **Reduced Motion (`prefers-reduced-motion: reduce`)**: Collapses durations to `0.01ms`, halts `.dp-hot-pulse`, and forces `.dp-reveal` to `opacity: 1; transform: none`.
- **No-JS Visibility**: `.dp-reveal` stays visible without `.js-ready` and under `@media (scripting: none)`.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Dealpulse — Community Deals** motion profiles: `vote-temp-pop`, `deal-row-insert`, `badge-hot-pulse`, `filter-pill-snap`, `drawer-fast-open`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 140ms;
  --duration-base: 220ms;
  --duration-slow: 360ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-snappy: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.34, 1.48, 0.64, 1);
}

@keyframes dpVoteTempPop {
  0% { transform: scale(0.92); }
  55% { transform: scale(1.08); }
  100% { transform: scale(1); }
}

@keyframes dpDealRowInsert {
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
}

html.js-ready .dp-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--dp-delay, 0ms);
}

html.js-ready .dp-reveal.is-in {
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
  .dp-reveal,
  .js-ready .dp-reveal {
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
      style={{ "--dp-delay": `${delayMs}ms` } as CSSProperties}
      className={`dp-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
