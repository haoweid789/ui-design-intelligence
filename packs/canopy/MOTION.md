# MOTION.md — Canopy Motion Choreography Specification (v2.2.0)

**Mandate:** Every page, preview, and console built with `uikit-canopy` MUST ship with deterministic, compositor-friendly motion wired on the first pass. Canopy motion expresses optical precision—crisp typewriter entry, chromatic lock-in, dashed telemetry contours, and 3D wireframe rotation—never bouncy playfulness or GPU-heavy per-card blur thrash.

---

## 1. Timing & Easing Physics

| Motion Primitive | Duration / Token | Easing Function | Compositor Properties | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Micro-Interaction** | `140ms` (`--duration-fast`) | `ease-out` | `transform`, `opacity` | Button press (`active:scale-[0.985]`), hover border transitions |
| **Chromatic Glitch Snap** | `180ms` / `240ms` (`--duration-base`) | `step-end` | `clip-path`, `transform` | `h2glitch` (post-typewriter snap) & `heroGlitch` (hero line mount) |
| **Accordion / Collapse** | `360ms` / `280ms` | `var(--ease-out)` (`cubic-bezier(0.22, 1, 0.36, 1)`) | `grid-template-rows`, `opacity` | Smooth FAQ & collapsible detail reveal without layout snap |
| **Scroll Reveal Settle** | `520ms` | `var(--ease-out)` | `transform: translate3d`, `opacity` | Below-the-fold heading chips, bento cards, and telemetry strips |
| **Cinematic Walkthrough** | `780ms` (`--duration-slow`) | `var(--ease-out)` | `transform`, `opacity` | Hero entrance stagger & sticky multi-step stage transitions |
| **Typewriter Cadence** | `24ms` / char | Linear timer | DOM text slice | Section `<h2>` character stream with `var(--accent)` block cursor |
| **Dashed Contour Flow** | `727ms` | `linear infinite` | `stroke-dashoffset` | `.cta-rule` SVG perimeter flow & architectural divider strokes |
| **Skeleton Shimmer** | `1600ms` | `ease-in-out infinite` | `opacity` (`0.42` ↔ `0.92`) | Sharp `.skeleton-shimmer` async loading placeholders |

---

## 2. Mandatory Element-to-Motion Mapping

| UI Element | Required Motion Behavior | Implementation Primitive |
| :--- | :--- | :--- |
| **Hero Stacked H1** | Chromatic glitch entry on mount (`120ms` & `240ms` line stagger) | `.hero-line` + `.hero-line-enter` per line span |
| **Hero Foreground Copy** | Subtle scroll-linked upward parallax & gentle fade (`0..480px`) | `requestAnimationFrame` `translate3d(0, -y * 0.14px, 0)` |
| **Floating Ask / Command Bar** | Hidden at hero top (`scrollY <= 420`), settles into view below fold | `opacity-0 translate-y-2 pointer-events-none` → `opacity-100 translate-y-0` |
| **Major Section `<h2>`** | Zero-CLS typewriter stream + accent block cursor + `.h2-glitch` finish | `<TypewriterHeading lines={[...]} />` |
| **Eyebrow Chips & Lead Copy** | Compositor-only vertical settle (`14px -> 0`) on scroll | `<ScrollReveal delayMs={0..100}>` |
| **Bento / Feature / KPI Grids** | Staggered sibling reveals (`+45ms` to `+80ms` per card index) | `<ScrollReveal delayMs={idx * 65}>` |
| **Horizontal Scroll Tracks** | Entire track reveals together—never individual off-screen right cards | `<ScrollReveal>` wrapping the outer `overflow-x-auto` track |
| **Multi-Step Walkthrough** | Sticky desktop scroll track (`220vh`) driving active step + 3D mesh | Normalized scroll progress `p` (`0..1`) + `<WireframeCanvas />` |
| **FAQs / Expandable Panels** | Smooth height & opacity transition without DOM jump | `.accordion-body[data-open="true"]` |
| **Modals, Drawers & `⌘K`** | Crisp backdrop blur + focus trap + nested `Esc` dismissal | `bg-[var(--backdrop)] backdrop-blur-sm` |
| **Ambient Telemetry / Shimmers** | Continuous motion when visible; paused automatically offscreen | `[data-offscreen="true"]` CSS pause + `WireframeCanvas` observer |

---

## 3. Technical Contracts & Edge-Case Guards

### A. `ScrollReveal` Contract (Zero Stuck Invisible Elements)
Implement via `templates/ScrollReveal.tsx`:
1. **No-JS & Pre-Hydration Safety**: `tokens.css` hides `.scroll-reveal` ONLY under `html.js-ready .scroll-reveal`, and `@media (scripting: none)` explicitly forces `opacity: 1; transform: none;`. Content stays visible if JavaScript or observers are unavailable.
2. **Immediate Mount Viewport Check**: Immediately inside `useEffect`, test `el.getBoundingClientRect().top < window.innerHeight - 24`. If already inside or above the viewport (e.g., hash-anchor jump or mid-page reload), reveal immediately (`setShown(true)`).
3. **IntersectionObserver Fallback & Trigger-Once Disconnect**: If `typeof IntersectionObserver === "undefined"`, reveal immediately. Otherwise observe with `{ rootMargin: "0px 0px -48px 0px", threshold: 0.12 }` and call `obs.disconnect()` the moment the element enters or sits above the viewport.
4. **Horizontal-Track Outer-Wrapper Rule**: NEVER wrap individual cards inside an `overflow-x-auto` rail in `<ScrollReveal>`—cards positioned beyond the right viewport boundary do not intersect during vertical scroll and would remain stuck at `opacity: 0`. Always wrap the **outer horizontal track container**.

### B. Zero-CLS `TypewriterHeading` Contract
Implement via `templates/TypewriterHeading.tsx`:
1. **Layout Height Reservation**: Render the complete `lines` array inside `<span className="invisible select-none block" aria-hidden="true">` in normal document flow so exact height and line wraps are locked before the first character types (`CLS === 0`).
2. **Screen-Reader Clean Text**: Render `<span className="sr-only">{lines.join(" ")}</span>` inside the heading element (`<h2>` or `<h3>`); never place `aria-label` on a bare `<span>`.
3. **Visual Overlay & Glitch Lock-In**: Render typed lines in `<span className="absolute inset-0 block">` with an active `bg-[var(--accent)]` block cursor while `charCount < totalLen`, applying `.h2-glitch` once typing finishes.

### C. Sticky Scroll-Driven Step Track (`HowItWorks`)
- **Desktop (`>= 1024px`)**: Outer `<section>` height `lg:h-[220vh]`; inner stage `lg:sticky lg:top-20 lg:min-h-[calc(100svh-80px)]`.
- **Throttled `rAF` Progress**:
  - `p = clamp(0, 1, -rect.top / (rect.height - window.innerHeight))`
  - `activeIndex = p < 0.34 ? 0 : p < 0.68 ? 1 : 2`
- **Click-to-Scroll Sync**: Clicking any step on desktop smoothly scrolls to `secTop + scrollable * targetProgress` (`0.08`, `0.50`, `0.88`) so manual clicks and scroll state never fight.
- **Mobile (`< 1024px`)**: Collapses to natural flow (`h-auto`) where tapping any step immediately switches the active wireframe topology.

### D. Offscreen Ambient Pause & `WireframeCanvas` 60fps Contract
- **CSS Ambient Pause (`[data-offscreen="true"]`)**: Attach an `IntersectionObserver` to any section housing looping `.cta-rule` strokes or `.skeleton-shimmer` elements and toggle `data-offscreen="true"` when outside the viewport. `tokens.css` automatically sets `animation-play-state: paused` on all ambient loops inside `[data-offscreen="true"]`.
- **Canvas 3D Mesh (`templates/WireframeCanvas.tsx`)**:
  - Caps `devicePixelRatio` at `2` (`Math.min(window.devicePixelRatio || 1, 2)`).
  - Supports 6 procedural dashed topologies (`"prism"`, `"hyperboloid"`, `"torus"`, `"sphere"`, `"helix"`, `"saddle"`).
  - Reads computed `--accent` and `--ink-rgb` so Light and Dark modes render high-contrast strokes seamlessly.
  - Pauses `requestAnimationFrame` whenever offscreen (`IntersectionObserver` + sets `data-offscreen="true"`) or when `document.hidden === true` (`visibilitychange`), redraws cleanly on `ResizeObserver`, and cancels animation frames on unmount.

---

## 4. Accessibility (`prefers-reduced-motion: reduce`)

Both CSS and React hooks MUST enforce reduced motion automatically:
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` sets `animation: none` on `.h2-glitch`, `.hero-line-enter`, `.cta-rule`, and `.skeleton-shimmer`; forces `.scroll-reveal` to `opacity: 1; transform: none; transition: none;`; and disables `.accordion-body` transitions.
- **React Hooks**: `ScrollReveal` and `TypewriterHeading` inspect `window.matchMedia("(prefers-reduced-motion: reduce)").matches` on mount and immediately jump to `shown = true` / `charCount = totalLen` without typing delay or glitch animation. `WireframeCanvas` renders a single crisp static frame (`time = 0.6`) and never schedules `requestAnimationFrame`.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Canopy — Forest Technical** motion profiles: `scroll-blur-reveal`, `typewriter-glitch`, `sticky-3d-wireframe`, `css-grid-accordion`, `dashed-contour`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 140ms;
  --duration-base: 240ms;
  --duration-slow: 780ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes h2glitch {
  0% { clip-path: inset(0 0 62%); text-shadow: -2px 0 #ff005a99, 2px 0 #00dcff99; transform: translate3d(3px, 0, 0); }
  25% { clip-path: inset(38% 0 22%); text-shadow: 1.5px 0 #ff005a99, -1.5px 0 #00dcff99; transform: translate3d(-3px, 0, 0); }
  50% { clip-path: inset(74% 0 0); text-shadow: -1.5px 0 #ff005a80, 1.5px 0 #00dcff80; transform: translate3d(2px, 0, 0); }
  75% { clip-path: inset(10% 0 45%); text-shadow: 2px 0 #ff005a80, -2px 0 #00dcff80; transform: translate3d(-1px, 0, 0); }
  to { clip-path: none; text-shadow: none; transform: translate3d(0, 0, 0); }
}

@keyframes heroGlitch {
  0% { clip-path: inset(0 0 58%); text-shadow: -6px 0 #ff005ae6, 6px 0 #00dcffe6; transform: translate3d(5px, 0, 0); }
  20% { clip-path: inset(30% 0); text-shadow: 5px 0 #ff005ae6, -5px 0 #00dcffe6; transform: translate3d(-5px, 0, 0); }
  40% { clip-path: inset(66% 0 0); text-shadow: -4px 0 #ff005ad9, 4px 0 #00dcffd9; transform: translate3d(3px, 0, 0); }
  60% { clip-path: inset(12% 0 50%); text-shadow: 4px 0 #ff005acc, -4px 0 #00dcffcc; transform: translate3d(-3px, 0, 0); }
  80% { clip-path: inset(44% 0 8%); text-shadow: -2px 0 #ff005ab3, 2px 0 #00dcffb3; transform: translate3d(2px, 0, 0); }
  to { clip-path: none; text-shadow: 0 -2px 2px rgba(255, 26, 29, 0.55), 0 2px 2px rgba(51, 99, 255, 0.55); transform: translate3d(0, 0, 0); }
}

html.js-ready .scroll-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--reveal-delay, 0ms);
}

html.js-ready .scroll-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .cta-rule,
[data-offscreen="true"] .skeleton-shimmer,
.cta-rule[data-offscreen="true"],
.skeleton-shimmer[data-offscreen="true"] {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .h2-glitch,
  .hero-line-enter,
  .cta-rule,
  .skeleton-shimmer {
    animation: none;
  }

  html.js-ready .scroll-reveal,
  .scroll-reveal {
    opacity: 1;
    filter: none;
    transform: none;
    transition: none;
  }

  .accordion-body {
    transition: none;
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
      style={{ "--reveal-delay": `${delayMs}ms` } as CSSProperties}
      className={`scroll-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
