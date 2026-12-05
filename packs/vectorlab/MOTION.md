# MOTION.md — Vectorlab Motion Choreography & Physics (v2.2.0)

## 1. Motion Personality

Vectorlab's motion feels like a finely machined native desktop graphics tool: immediate under the pointer, crisp on snapping detents, and unhurried when revealing editorial chapters. Every animation uses **compositor-only properties** (`transform`, `opacity`) so 60–120fps artboard scrubbing remains smooth even in narrow drawer viewports.

---

## 2. Easing Curves & Duration Tokens

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--duration-fast` | `140ms` | Glossy pill press detent, toggle switch, swatch selection |
| `--duration-base` | `260ms` | Artboard preset snap, inspector drawer fade, dropdown menu pop |
| `--duration-reveal` | `460ms` | Scroll-triggered chapter & bento card entrance |
| `--duration-slow` | `640ms` | Ambient halo transition & large panel state shifts |
| `--ease-snap` | `cubic-bezier(0.22, 1, 0.36, 1)` | Precision snapping for artboards, tabs & inspector controls |
| `--ease-glide` | `cubic-bezier(0.16, 1, 0.3, 1)` | Editorial section reveals, slide-over release notes & Bezier transitions |
| `--ease-press` | `cubic-bezier(0.32, 0.72, 0, 1)` | Tactile `scale(0.97)` press response on glossy black pills |

---

## 3. Signature Motion Profile (`meta.json → motionProfile`)

1. **`pastel-halo-bloom`** (`vlPastelHaloBloom`, `4.6s` ambient loop): Gentle opacity (`0.72 → 0.96`) and micro-scale (`1 → 1.035`) breathing behind the hero artboard frame and primary halo CTA. Automatically paused via `[data-offscreen="true"]` when scrolled out of view.
2. **`gloss-pill-press`** (`140ms var(--ease-press)`): Tactile `scale(0.97)` compression on `:active` for `.vl-gloss-pill` actions with subtle elevation softening, giving immediate mechanical confirmation.
3. **`artboard-frame-snap`** (`vlArtboardSnap`, `260ms var(--ease-snap)`): `translate3d(0, 12px, 0) scale(0.99) → identity` settle when switching screens, opening `CommandPalette`, or swapping artboard geometry presets.
4. **`bezier-handle-glide`** (`vlBezierPulse`, `2.8s` ambient loop + `240ms` SVG attribute/transform glide): Active diamond amber Bezier anchor pulses softly (`scale(1) → scale(1.16)` around `transform-box: fill-box; transform-origin: center`) while inspector sliders smoothly morph corner radius, stroke width, and shadow halo.
5. **`inspector-fade`** (`vlInspectorFade`, `220ms var(--ease-glide)`): Crisp `translate3d(10px, 0, 0) → 0` slide-fade for right-hand release detail drawers and inspector panel updates.

---

## 4. Stagger Choreography Matrix

| Surface | Element Group | Base Delay | Step Delay | Max Total Spread |
| :--- | :--- | :--- | :--- | :--- |
| Landing Hero | Eyebrow → H1 → Lead → CTA Pill → Artboard | `0ms` | `55ms` | `220ms` |
| Bento Chapters | 3–4 Bento Cards in Grid | `0ms` | `60ms` | `240ms` |
| Plugin Releases | Release Cards in List | `0ms` | `40ms` | `200ms` |
| Pricing Glass | 3–4 Plan Tier Cards | `0ms` | `55ms` | `165ms` |

**Horizontal Track Guard**: Never wrap individual items inside horizontally scrollable containers (`overflow-x: auto`) in `<ScrollReveal>`. Wrap the outer section container so horizontal scrolling never traps invisible items.

---

## 5. Mandatory Safety & Accessibility Guards

### Reduced Motion (`prefers-reduced-motion: reduce`)
Every keyframe animation (`vlPastelHaloBloom`, `vlArtboardSnap`, `vlInspectorFade`, `vlBezierPulse`, `vlSkeletonShimmer`) is disabled (`animation: none`) and all `.vl-reveal` transitions collapse to instant visibility (`opacity: 1; transform: none; transition: none;`).

### Offscreen Animation Pause
Attach an `IntersectionObserver` (`threshold: 0.05`) to any container hosting ambient animations (`vl-halo-bloom`, `vl-bezier-pulse`) and toggle `data-offscreen="true"` when `!entry.isIntersecting`. CSS automatically applies `animation-play-state: paused` to preserve battery and GPU cycles.

### No-JS & Immediate Above-Fold Visibility
- `.vl-reveal` defaults to `opacity: 1; transform: none;` unless an ancestor explicitly opts into `.js-ready` AND the element starts below the fold.
- Inside `ScrollReveal.tsx`, elements whose `getBoundingClientRect().top < window.innerHeight - 24` immediately resolve to visible on mount, and `@media (scripting: none)` enforces full visibility unconditionally.

---

## 6. Reference CSS Primitives & ScrollReveal Contract

Registered **Vectorlab — Native Craft Tool** motion profiles: `pastel-halo-bloom`, `gloss-pill-press`, `artboard-frame-snap`, `bezier-handle-glide`, `inspector-fade`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 140ms;
  --duration-base: 260ms;
  --duration-reveal: 460ms;
  --duration-slow: 640ms;
  --ease-snap: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-glide: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-press: cubic-bezier(0.32, 0.72, 0, 1);
}

@keyframes vlPastelHaloBloom {
  0%,
  100% {
    opacity: 0.72;
    transform: scale(1) translate3d(0, 0, 0);
  }
  50% {
    opacity: 0.96;
    transform: scale(1.035) translate3d(0, -2px, 0);
  }
}

@keyframes vlArtboardSnap {
  from {
    opacity: 0;
    transform: translate3d(0, 12px, 0) scale(0.99);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
}

html.js-ready .vl-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--vl-delay, 0ms);
}

html.js-ready .vl-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .vl-halo-bloom,
[data-offscreen="true"] .vl-bezier-pulse,
[data-offscreen="true"] .vl-skeleton,
.vl-halo-bloom[data-offscreen="true"],
.vl-bezier-pulse[data-offscreen="true"],
.vl-skeleton[data-offscreen="true"] {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .vl-reveal,
  .js-ready .vl-reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }
  .vl-gloss-pill,
  .vl-floating-card {
    transition: none;
  }
  .vl-halo-bloom,
  .vl-artboard-snap,
  .vl-inspector-fade,
  .vl-bezier-pulse,
  .vl-skeleton {
    animation: none;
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
      style={{ "--vl-delay": `${delayMs}ms` } as CSSProperties}
      className={`vl-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
