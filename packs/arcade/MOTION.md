# MOTION.md — Arcade — Creator Commerce Motion Specification (v2.2.0)

**Mandate:** Every storefront, dashboard, and preview built with `uikit-arcade` MUST ship with crisp, tactile, compositor-only motion wired automatically on the first pass. Arcade motion channels physical cardstock stamps—snappy offset key-presses (`140ms`), hard-shadow card lifts, pausable category ticker marquees, subtle creator coin floats, and zero-blur scroll reveals—never sluggish spring bounce or GPU-heavy per-card `filter: blur()`.

---

## 1. Timing & Easing Physics

| Motion Primitive | Duration / Token | Easing Function | Compositor Properties | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Brutalist Press (`brutalist-press`)** | `140ms` (`--duration-fast`) | `var(--ease-standard)` (`cubic-bezier(0.4, 0, 0.2, 1)`) | `transform: translate3d`, `box-shadow` | Button hover lift (`-1px, -1px`) & active press stamp (`+1px, +1px`) |
| **Card Pop (`card-pop`)** | `140ms` (`--duration-fast`) | `var(--ease-standard)` | `transform: translate3d`, `box-shadow` | Interactive product card elevation (`-2px, -2px`, `6px 6px 0` shadow) |
| **Arrow CTA Nudge** | `180ms` | `var(--ease-out)` (`cubic-bezier(0, 0, 0.2, 1)`) | `transform: translate3d` | `.ar-arrow-cta` icon slide `+3px` right on hover |
| **Filter & Overlay Swap** | `240ms` (`--duration-base`) | `var(--ease-out)` | `opacity`, `transform` | Category pills, command palette highlight, & drawer transitions |
| **Stamp Reveal (`stamp-reveal`)** | `380ms` (`--duration-slow`) | `var(--ease-out)` | `opacity`, `transform: translate3d` | Below-the-fold `<ScrollReveal />` `.ar-reveal` vertical settle (`10px → 0`) |
| **Payout Sweep (`arSweep`)** | `1100ms` | `var(--ease-out)` | `transform: translate3d`, `opacity` | One-shot confirmation highlight sweep across settled payout headers |
| **Skeleton Pulse (`arSkeletonPulse`)** | `1500ms` | `ease-in-out infinite` | `opacity` (`0.45` ↔ `0.88`) | Bordered `.ar-skeleton` loading placeholders |
| **Coin Float (`coin-float`)** | `3600ms` | `ease-in-out infinite` | `transform: translate3d`, `rotate` | Gentle `-6px` float & `2deg` tilt on hero mascot / creator coin spot art |
| **Category Ticker (`ticker-marquee`)** | `26s` | `linear infinite` | `transform: translate3d(0 → -50%)` | Continuous storefront category ribbon (pauses on hover, focus, & offscreen) |

---

## 2. Mandatory Element-to-Motion Mapping

| UI Element | Required Motion Behavior | Implementation Primitive |
| :--- | :--- | :--- |
| **Primary & Payout CTAs** | Lift `-1px,-1px` on hover; stamp `+1px,+1px` on `:active` | `.ar-btn-primary` + `var(--ar-shadow-pill-hover)` / `var(--ar-shadow-pill-active)` |
| **Storefront Product Cards** | Lift `-2px,-2px` with expanded `6px 6px 0` offset shadow on hover | `.ar-card.ar-card-interactive` |
| **Category Marquee Ribbon** | Infinite constant-velocity horizontal loop; pauses on hover, focus-within, or offscreen | `.ar-marquee-track` (`@keyframes arMarquee`) |
| **Hero Coin / Mascot Spot Art** | Slow subtle vertical bob (`-6px`) with `2deg` rotation; paused offscreen | `.ar-coin-float` (`@keyframes arCoinFloat`) |
| **Below-the-Fold Sections & Grids** | Staggered zero-blur vertical settle (`+45ms` to `+75ms` per sibling card) | `<ScrollReveal delayMs={idx * 60}>` (`.ar-reveal`) |
| **Horizontal Product Rails** | Entire rail reveals together—never individual off-screen right cards | `<ScrollReveal>` wrapping the outer `overflow-x-auto` container |
| **CTA Directional Icons** | Crisp `+3px` horizontal slide on parent hover | `.ar-arrow-cta` wrapping `@phosphor-icons/react` arrow icon |
| **Async Loading Placeholders** | Bordered flat cards pulsing compositor `opacity` only | `.ar-skeleton` (`@keyframes arSkeletonPulse`) |
| **Modals, Drawers & `⌘K` Palette** | Instant crisp frame mount (`var(--backdrop)`), keyboard focus highlight, nested `Esc` | `<CommandPalette />` + `<CreatorStoreShell />` |

---

## 3. Technical Contracts & Edge-Case Guards

### A. Bulletproof `ScrollReveal` Contract (`templates/ScrollReveal.tsx`)
1. **No-JS & Pre-Hydration Visibility**: `tokens.css` hides `.ar-reveal` ONLY when `html.js-ready` is present, and `@media (scripting: none)` explicitly forces `opacity: 1; transform: none;`. Content is always readable if JavaScript or observers fail to run.
2. **Immediate Mount Viewport Check**: Immediately inside `useEffect`, inspect `el.getBoundingClientRect().top < window.innerHeight - 24`. If the node is already inside or above the viewport (including hash-anchor deep links and mid-page reloads), call `setVisible(true)` synchronously without waiting for an intersection callback.
3. **Observer Availability Fallback & Trigger-Once Disconnect**: If `typeof IntersectionObserver === "undefined"`, reveal immediately. Otherwise observe with `{ threshold: 0.08, rootMargin: "0px 0px -24px 0px" }`, reveal when `entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight`, and immediately call `io.disconnect()` so revealed blocks never flicker back out.
4. **Horizontal-Track Outer-Wrapper Rule**: NEVER wrap individual cards inside a horizontal `overflow-x-auto` product shelf in `<ScrollReveal>`—cards positioned beyond the right edge of the viewport never intersect during vertical scrolling and would stay permanently invisible at `opacity: 0`. Always wrap the **outer horizontal scroll container** in a single `<ScrollReveal>`.

### B. Offscreen Ambient Pause Contract (`[data-offscreen="true"]`)
Any section containing continuous ambient loops (`.ar-marquee-track`, `.ar-coin-float`, or `.ar-skeleton`) MUST attach an `IntersectionObserver` (`threshold: 0`) that sets `section.dataset.offscreen = entry.isIntersecting ? "false" : "true"`. `tokens.css` automatically suspends GPU work with `animation-play-state: paused` whenever `[data-offscreen="true"]` is active, and `.ar-marquee-track:hover` / `:focus-within` additionally pauses the ticker whenever a user inspects or tabs into a category link.

### C. Zero-Blur Brutalist Discipline
Never animate `filter: blur(...)`, `width`, `height`, `top`, or `left` on product cards or scroll reveals. Keep every `@keyframes` block (`arFadeRise`, `arMarquee`, `arCoinFloat`, `arSweep`, `arSkeletonPulse`) strictly on compositor-friendly `transform: translate3d(...)`, `rotate(...)`, and `opacity`.

---

## 4. Accessibility (`prefers-reduced-motion: reduce`)

Both CSS and React hooks enforce reduced motion automatically:
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` forces `opacity: 1; transform: none; transition: none; animation: none;` across `.ar-reveal`, `.ar-card`, `.ar-btn-primary`, `.ar-arrow-cta`, `.ar-marquee-track`, `.ar-coin-float`, and `.ar-skeleton`. Buttons retain instant color inversion (`bg-[var(--primary)]` → `bg-[var(--highlight)]`) and clear `:focus-visible` rings so tactile affordance stays unmistakable without motion.
- **React (`ScrollReveal.tsx`)**: Checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` on mount and immediately sets `visible = true` with zero observer delay.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Arcade — Creator Commerce** motion profiles: `brutalist-press`, `card-pop`, `ticker-marquee`, `coin-float`, `stamp-reveal`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 140ms;
  --duration-base: 240ms;
  --duration-slow: 380ms;
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
}

@keyframes arFadeRise {
  from {
    opacity: 0;
    transform: translate3d(0, 10px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes arMarquee {
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(-50%, 0, 0);
  }
}

html.js-ready .ar-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--ar-delay, 0ms);
}

html.js-ready .ar-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .ar-marquee-track,
[data-offscreen="true"] .ar-coin-float,
[data-offscreen="true"] .ar-skeleton,
.ar-marquee-track[data-offscreen="true"],
.ar-coin-float[data-offscreen="true"],
.ar-skeleton[data-offscreen="true"] {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  html.js-ready .ar-reveal,
  .ar-reveal,
  .ar-card,
  .ar-card-interactive:hover,
  .ar-btn-primary,
  .ar-btn-primary:hover,
  .ar-btn-primary:active,
  .ar-arrow-cta svg,
  .ar-arrow-cta .ar-chevron,
  .ar-marquee-track,
  .ar-coin-float,
  .ar-skeleton {
    opacity: 1;
    transform: none;
    transition: none;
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
      style={{ "--ar-delay": `${delayMs}ms` } as CSSProperties}
      className={`ar-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
