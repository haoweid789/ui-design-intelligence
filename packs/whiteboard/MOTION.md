# MOTION.md — Whiteboard — Infinite Canvas (v2.2.0)

Whiteboard motion captures the tactile snap of pinning sticky notes onto a sunlit studio wall—snappy spring entrance, smooth connector drawing, strictly GPU-composited (`transform`, `opacity`, `stroke-dashoffset`), and completely still under `prefers-reduced-motion: reduce`.

---

## 1. Easing Curves & Duration Scale

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--wb-ease-spring` | `cubic-bezier(0.24, 1.38, 0.44, 1)` | Sticky note placement tilt, `+1` vote pop, floating dock mount |
| `--wb-ease-glide` (`--ease-out`) | `cubic-bezier(0.22, 1, 0.36, 1)` | Connector curve draw, drawer slide, scroll reveal |
| `--wb-ease-snap` | `cubic-bezier(0.16, 1, 0.3, 1)` | Zoom step settle (`75%`/`100%`/`125%`), tool toggle, Select open |
| `--duration-fast` | `150ms` | Zoom switch, tool select, vote increment |
| `--duration-base` | `240ms` | Sticky note tilt entrance, floating toolbar reveal |
| `--duration-slow` | `420ms` | Below-fold section reveal |

---

## 2. Signature Motion Profile

1. **`sticky-note-tilt` (`@keyframes wbStickyNoteTilt`)**: Newly added sticky notes enter from `translate3d(0, 10px, 0) rotate(-1.8deg) scale(0.96)` to rest in `240ms` using `--wb-ease-spring`. Hover lifts `-3px` with a subtle `-0.6deg` tilt.
2. **`tool-dock-spring` (`@keyframes wbToolDockSpring`)**: Floating tool dock settles cleanly into place over `240ms`.
3. **`connector-curve-draw` (`@keyframes wbConnectorCurveDraw`)**: Studio cobalt SVG Bezier connectors draw along `stroke-dashoffset: 220 -> 0` over `640ms` on mount.
4. **`cursor-tag-glide` (`@keyframes wbCursorTagGlide`)**: Ambient collaborator presence tag gently drifts `10px, -6px` over `5.2s ease-in-out infinite`, paused automatically whenever `[data-offscreen="true"]`.
5. **`zoom-panel-settle` (`@keyframes wbZoomPanelSettle`)**: Changing canvas zoom (`75%`, `100%`, `125%`) settles cleanly over `150ms`.

---

## 3. Stagger Matrix

| Group | Step Delay | Max Cap | Rule |
| :--- | :--- | :--- | :--- |
| Hero copy -> CTA -> interactive board stage | `50ms` | `150ms` | Above-fold hero renders immediately visible |
| Sticky cluster cards (grid) | `45ms` | `180ms` | Wrap cluster container in `<ScrollReveal>` |
| Horizontal template rails (`overflow-x-auto`) | `0ms` | `0ms` | Wrap outer rail only—never individual cards |

---

## 4. Accessibility, Offscreen Pause & No-JS Safety

- **`prefers-reduced-motion: reduce`**: Cancels all `@keyframes` including `wbCursorTagGlide`, sticky hover tilt, and connector draws; keeps all `.wb-reveal` nodes visible at `opacity: 1`.
- **Offscreen Pause**: `IntersectionObserver` sets `data-offscreen="true"` on the preview root when scrolled out of view; `tokens.css` pauses every animation via `[data-offscreen="true"] * { animation-play-state: paused !important; }`.
- **No-JS Visibility**: Progressive `html.js-ready .wb-reveal` + `@media (scripting: none)` guarantees every element remains visible without JavaScript.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Whiteboard — Infinite Canvas** motion profiles: `sticky-note-tilt`, `tool-dock-spring`, `connector-curve-draw`, `cursor-tag-glide`, `zoom-panel-settle`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 150ms;
  --duration-base: 240ms;
  --duration-slow: 420ms;
  --ease-out: var(--wb-ease-glide);
}

@keyframes wbStickyNoteTilt {
  0% {
    opacity: 0;
    transform: translate3d(0, 10px, 0) rotate(-1.8deg) scale(0.96);
  }
  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
  }
}

@keyframes wbToolDockSpring {
  0% {
    opacity: 0;
    transform: translate3d(0, 8px, 0) scale(0.96);
  }
  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
}

html.js-ready .wb-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--wb-delay, 0ms);
}

html.js-ready .wb-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] *,
[data-offscreen="true"] *::before,
[data-offscreen="true"] *::after {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  .wb-sticky-enter,
  .wb-dock-enter,
  .wb-connector-draw,
  .wb-cursor-glide,
  .wb-zoom-settle,
  .wb-sticky {
    animation: none !important;
    transition: none !important;
    transform: none !important;
  }

  .wb-reveal,
  html.js-ready .wb-reveal,
  html.js-ready .wb-reveal.is-in {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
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
      style={{ "--wb-delay": `${delayMs}ms` } as CSSProperties}
      className={`wb-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
