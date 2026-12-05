# Showcase — Masonry Gallery — Motion Specification (v2.2.0)

## 1. Motion Philosophy

Showcase treats motion as tactile editorial choreography: quiet at rest so artwork stays uninterrupted, and spring-responsive on intentional curation actions (liking a shot, switching discipline filters, inspecting a color palette). Every animation operates exclusively on GPU-composited `transform` and `opacity` properties.

---

## 2. Timing Curves & Duration Scale

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--duration-fast` | `150ms` | Hover scrim fade, swatch copy confirmation, filter pill press |
| `--duration-base` | `240ms` | Shot card lift, modal scale settle, talent drawer entrance |
| `--duration-slow` | `380ms` | Scroll-triggered gallery band entrance (`ScrollReveal`) |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Silk deceleration for shot cards and inspector dialogs |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Playful elastic detent for heart appreciation bounces |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Crisp scrim fades and active tab pill transitions |

---

## 3. Registered Motion Profiles (5 Primitives)

1. **`shot-card-lift` (`.sh-shot-lift` / `@keyframes shShotCardLift`)**:
   - Gentle `10px` upward settle with `0.985 -> 1` scale over `240ms var(--ease-out)` as masonry batches appear or re-sort.
   - Stagger cadence: `35ms` per card, capped at `210ms` total so grids remain snappy.
2. **`like-heart-bounce` (`.sh-heart-bounce` / `@keyframes shLikeHeartBounce`)**:
   - Tactile appreciation micro-spring (`1 -> 1.32 -> 0.9 -> 1`) over `320ms var(--ease-spring)` triggered whenever a user toggles Like on a shot card or inside `ShotInspectorModal`.
3. **`filter-pill-slide` (`.sh-pill-slide` / `@keyframes shFilterPillSlide`)**:
   - Horizontal `6px` crisp entry over `200ms var(--ease-snappy)` for active filter chips and discipline selection transitions.
4. **`overlay-scrim-fade` (`.sh-scrim-fade` / `@keyframes shOverlayScrimFade`)**:
   - Fast `180ms` opacity fade for hover action overlays (`Heart` / `Bookmark` / shot title) and modal backdrop scrims.
5. **`modal-scale-settle` (`.sh-modal-settle` / `@keyframes shModalScaleSettle`)**:
   - Subtle `10px` rise and `0.97 -> 1` scale over `240ms var(--ease-out)` when opening `ShotInspectorModal` or `CommandPalette`.

---

## 4. Scroll Reveal, Offscreen Pause & Reduced Motion

- **Mount-Safe Progressive Reveal**: `ScrollReveal.tsx` inspects `getBoundingClientRect().top < window.innerHeight - 24` immediately on mount so hero exhibition artwork and above-the-fold masonry rows are visible on frame 1 without waiting for scroll events.
- **No-JS Fallback**: `@media (scripting: none)` forces `.sh-reveal` to `opacity: 1; transform: none;` so server-rendered portfolios never render blank.
- **Offscreen Animation Pause**: Ambient visual loops (such as subtle curated swatch pulse or exhibition showcase rotation) attach an `IntersectionObserver` that sets `data-offscreen="true"` when scrolled out of view, pausing CSS animations via `[data-offscreen="true"] * { animation-play-state: paused !important; }`.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` collapses all animation and transition durations to `0.01ms` while preserving instant state feedback (liked heart fill, active filter contrast, modal open/close).

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Showcase — Masonry Gallery** motion profiles: `shot-card-lift`, `like-heart-bounce`, `filter-pill-slide`, `overlay-scrim-fade`, `modal-scale-settle`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 150ms;
  --duration-base: 240ms;
  --duration-slow: 380ms;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-snappy: cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes shShotCardLift {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes shLikeHeartBounce {
  0% {
    transform: scale(1);
  }
  38% {
    transform: scale(1.32);
  }
  70% {
    transform: scale(0.9);
  }
  100% {
    transform: scale(1);
  }
}

html.js-ready .sh-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--sh-delay, 0ms);
}

html.js-ready .sh-reveal.is-in {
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

  .js-ready .sh-reveal {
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
      style={{ "--sh-delay": `${delayMs}ms` } as CSSProperties}
      className={`sh-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
