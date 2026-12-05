# MOTION.md — Atelier — Luxury Gallery Choreography Specification (v2.2.0)

Motion in Atelier mimics the physical weight of tailored wool, gallery curtains, and machined anodized doors: slow, deliberate deceleration with zero bouncy overshoot and zero gratuitous spin. Every animation runs exclusively on GPU compositor properties (`transform`, `opacity`, and CSS `grid-template-rows` for accordions).

---

## 1. Timing & Easing Token Table

| Token | Value | Character | Assigned Interactions |
| :--- | :--- | :--- | :--- |
| `--duration-fast` | `180ms` | Immediate architectural settle | Primary/outline button polarity swap, input underline focus, swatch selection |
| `--duration-base` | `320ms` | Measured tactile reveal | Disclosure accordions, filter state updates, badge entrance |
| `--duration-drawer` | `380ms` | Weighted silk slide | Right-edge `<SlideOverBagDrawer />` and mobile menu entry |
| `--duration-slow` | `620ms` | Serene gallery unveil | `<ScrollReveal />` editorial curtain reveals on scroll |
| `--duration-zoom` | `700ms` | Optical lens creep | `4:5` packshot tile subtle hover scale (`1.00 -> 1.035`) |
| `--ease-silk` | `cubic-bezier(0.28, 0.11, 0.32, 1)` | Smooth frictionless glide | Packshot optical zoom, underline hairline draw, lookbook crossfade |
| `--ease-curtain` | `cubic-bezier(0.22, 1, 0.36, 1)` | Architectural exponential deceleration | Scroll-triggered curtain unveils (`editorial-curtain-reveal`) |
| `--ease-drawer` | `cubic-bezier(0.6, 0, 0.1, 1)` | Crisp release into calm stop | Slide-over bag drawer (`drawer-silk-slide`) |
| `--ease-settle` | `cubic-bezier(0.25, 0.1, 0.3, 1)` | Neutral calm transition | Button opacity feedback and ambient plinth skeleton pulse |

---

## 2. Five Signature Motion Profiles (`motionProfile`)

### 1. `editorial-curtain-reveal` (`.at-reveal` / `@keyframes atCurtainReveal`)
- **Behavior**: Content translates upward `16px` (`translate3d(0, 16px, 0) -> translate3d(0, 0, 0)`) while opacity rises `0 -> 1` over `620ms var(--ease-curtain)`.
- **Stagger Matrix**:
  - Hero campaign elements: `0ms` (eyebrow), `70ms` (`Cormorant Garamond` `<h1>`), `140ms` (subcopy + action).
  - Three-column packshot grid siblings: `60ms` column increment (`0ms`, `60ms`, `120ms` per row; cap total stagger at `240ms`).
  - Editorial monograph paragraphs & footers: `0ms`–`80ms` single block entrance.
- **Safety Rule**: For horizontal overflow rails (`overflow-x-auto`), always wrap the outer track in `<ScrollReveal>` rather than individual offscreen cards to the right.

### 2. `packshot-subtle-zoom` (`.at-packshot-tile` + `.at-packshot-media`)
- **Behavior**: Hovering or focusing inside `.at-packshot-tile` scales the interior `.at-packshot-media` (`overflow: hidden` parent) gently from `scale(1)` to `scale(1.035)` over `700ms var(--ease-silk)`.
- **Discipline**: Never lift the tile container with `translateY` or cast a hover drop shadow—motion stays wholly contained inside the sharp `0px` photographic aperture.

### 3. `drawer-silk-slide` (`.at-drawer-enter` / `@keyframes atDrawerSlide`)
- **Behavior**: Right-aligned `<SlideOverBagDrawer />` enters from `translate3d(100%, 0, 0)` to `translate3d(0, 0, 0)` over `380ms var(--ease-drawer)` above a calm `var(--backdrop)` veil.
- **Keyboard Sync**: Pressing `Escape` immediately dismisses only the topmost active overlay (`e.stopPropagation()`) and returns keyboard focus to the opening trigger control.

### 4. `underline-hairline-draw` (`.at-hairline-link` / `@keyframes atHairlineDraw`)
- **Behavior**: Navigation links, one-word editorial links (`DISCOVER`, `ARCHIVE`, `VIEW`), and active filter tabs reveal a `1px` `currentColor` underline scaling `scaleX(0) -> scaleX(1)` from `transform-origin: left center` over `260ms var(--ease-silk)`.
- **Active Persistence**: Setting `data-active="true"` locks the `1px` hairline at `scaleX(1)` so current route context remains unmistakable without pill fills.

### 5. `lookbook-crossfade` (`.at-lookbook-fade` / `@keyframes atLookbookFade`)
- **Behavior**: Switching edition colorway swatches, toggling Light/Dark gallery themes, or swapping detail angles crossfades cleanly (`opacity: 0 -> 1`, `420ms var(--ease-silk)`).
- **Ambient Skeletons**: Loading plinths use `.at-skeleton-plinth` (`@keyframes atPlinthPulse`, `opacity: 0.45 <-> 0.90` over `1.8s var(--ease-settle)` infinite) with zero harsh band sweeps.

---

## 3. Reduced Motion, Offscreen Pause & No-JS Policy

1. **`prefers-reduced-motion: reduce`**:
   - CSS media block disables all keyframe animations, transitions, hover zooms, and curtain transforms (`opacity: 1 !important; transform: none !important; transition: none !important; animation: none !important;`).
   - `templates/ScrollReveal.tsx` checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` on mount and resolves to visible immediately without observing scroll.
2. **Offscreen Ambient Animation Pause**:
   - Any section containing ambient `.at-skeleton-plinth` pulses attaches an `IntersectionObserver` setting `data-offscreen="true"` when outside the viewport (`[data-offscreen="true"] * { animation-play-state: paused !important; }`), eliminating offscreen GPU wakeups.
3. **No-JS & Hydration Visibility Guarantee**:
   - `.at-reveal` defaults to `opacity: 1; transform: none;` unless `html.js-ready` is applied by `ScrollReveal` on client mount.
   - `@media (scripting: none)` explicitly pins `.at-reveal` visible.
   - `ScrollReveal` performs an immediate bounding-rect check (`top < window.innerHeight - 24`), pairs `IntersectionObserver` with a passive `scroll` fallback listener, and disconnects after its first reveal so zero elements ever stall at `opacity: 0`.

---

## 4. Reference CSS Primitives & ScrollReveal Contract

Registered **Atelier — Luxury Gallery** motion profiles: `editorial-curtain-reveal`, `packshot-subtle-zoom`, `drawer-silk-slide`, `underline-hairline-draw`, `lookbook-crossfade`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 180ms;
  --duration-base: 320ms;
  --duration-drawer: 380ms;
  --duration-slow: 620ms;
  --duration-zoom: 700ms;
  --ease-silk: cubic-bezier(0.28, 0.11, 0.32, 1);
  --ease-curtain: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-drawer: cubic-bezier(0.6, 0, 0.1, 1);
  --ease-settle: cubic-bezier(0.25, 0.1, 0.3, 1);
  --ease-out: var(--ease-curtain);
}

@keyframes atCurtainReveal {
  from {
    opacity: 0;
    transform: translate3d(0, 16px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes atDrawerSlide {
  from {
    transform: translate3d(100%, 0, 0);
  }
  to {
    transform: translate3d(0, 0, 0);
  }
}

html.js-ready .at-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--at-delay, 0ms);
}

html.js-ready .at-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] *,
[data-offscreen="true"] *::before,
[data-offscreen="true"] *::after,
.at-skeleton-plinth[data-offscreen="true"] {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  html.js-ready .at-reveal,
  html.js-ready .at-reveal.is-in,
  .at-reveal,
  .at-reveal.is-in,
  .at-packshot-media,
  .at-btn-primary,
  .at-btn-outline,
  .at-hairline-link::after,
  .at-accordion-body,
  .at-curtain-enter,
  .at-drawer-enter,
  .at-hairline-draw,
  .at-lookbook-fade,
  .at-skeleton-plinth {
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
      style={{ "--at-delay": `${delayMs}ms` } as CSSProperties}
      className={`at-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
