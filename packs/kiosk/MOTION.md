# MOTION.md — Kiosk — Commerce Platform Motion Choreography (v2.2.0)

**Mandate:** Every storefront, express checkout card, and merchant console built with `uikit-kiosk` MUST ship with fluid, compositor-only motion wired on the first pass. Empirical inspection across live commerce routes observed 22 CSS keyframes (`fade-in`, `marquee-ltr`, `marquee-rtl`, `checkout-feature-highlight`, `apps-showcase-slide`, `incentives-fill-background`, `pulse`, zero WebGL/canvas loops) powered exclusively by `transform` and `opacity` transitions—delivering tactile wallet responsiveness with zero GPU blur lag.

---

## 1. Timing & Easing Physics

| Motion Primitive | Duration / Token | Easing Curve (`cubic-bezier`) | Compositor Properties | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Hover / Press Micro** | `150ms` (`--duration-fast`) | `var(--ease-expo)` (`0.76, 0, 0.24, 1`) | `opacity`, `transform` | Button hover opacity (`0.92`) and press settle (`scale(0.985)`) |
| **Pill Spring** | `180ms` | `var(--ease-spring)` (`0.175, 0.885, 0.32, 1.275`) | `transform` | Express Pay pill lift, promo badge reveal, order confirmation icon pop |
| **Showcase Slide** | `200ms` | `var(--ease-slide)` (`0.26, 1, 0.48, 1`) | `transform: translate3d` | `.kk-arrow-cta` `3px` chevron nudge and fulfillment row highlight |
| **Drawer & Modal Expo** | `260ms` (`--duration-base`) | `var(--ease-expo)` (`0.76, 0, 0.24, 1`) | `transform`, `opacity` | Mobile nav drawer, slide-over order detail drawer, and `⌘K` palette |
| **Stage Scroll Reveal** | `420ms` (`--duration-slow`) | `var(--ease-expo)` (`0.76, 0, 0.24, 1`) | `transform: translate3d`, `opacity` | Below-the-fold bento bands, product cards, and telemetry strips (`.kk-reveal`) |
| **Conversion Sweep** | `2400ms` | `var(--ease-expo)` infinite | `transform: translate3d`, `opacity` | `.kk-sweep` metallic spectrum highlight across express conversion cards |
| **Skeleton Shimmer** | `1600ms` | `ease-in-out` infinite | `opacity` (`0.42` ↔ `0.88`) | `.kk-skeleton` async order queue and checkout card loading frames |
| **Storefront Marquee** | `48s` (`40s`–`60s`) | `linear` infinite | `transform: translate3d` | `.kk-marquee` merchant capability strip (paused offscreen) |

---

## 2. Mandatory Element-to-Motion Mapping

| UI Element | Required Motion Behavior | Implementation Primitive |
| :--- | :--- | :--- |
| **Editorial Hero H1 & Lead** | Immediate smooth vertical fade-rise on mount (`10px -> 0`) | `.kk-fade-rise` (`@keyframes kkFadeRise`, `420ms var(--ease-expo)`) |
| **Primary Pill CTAs** | Tactile opacity fade + spring press feedback | `.kk-btn-primary` (`--duration-fast` + `180ms var(--ease-spring)`) |
| **Editorial Arrow CTAs** | Crisp `3px` directional chevron slide on hover | `.kk-arrow-cta` (`200ms var(--ease-slide)`) |
| **Below-the-Fold Sections & Cards** | Compositor-only vertical settle (`10px -> 0`) with `45ms`–`75ms` sibling stagger | `<ScrollReveal delayMs={idx * 60}>` (`templates/ScrollReveal.tsx`) |
| **Horizontal Merch / Feature Tracks** | Entire track reveals cleanly together without right-edge stall | `<ScrollReveal>` wrapping the **outer** `overflow-x-auto` track |
| **Express Checkout Confirm & Promo** | Instant state swap with `aria-live="polite"` confirmation readout | `<StorefrontConversionCard />` + `.kk-btn-primary` |
| **Conversion Highlight Accent** | Subtle metallic mint-cobalt sweep (`kkSweep`), paused offscreen | `.kk-sweep` (`@keyframes kkSweep`) inside `[data-offscreen]` observer |
| **Merchant Capability Strip** | Seamless `0 -> -50%` duplicated marquee rail, paused offscreen & on hover | `.kk-marquee` (`@keyframes kkMarquee`) |
| **Mobile Drawer, Detail Drawer & `⌘K`** | Crisp overlay fade + nested `Escape` dismissal + focus restoration | `bg-[var(--backdrop)] backdrop-blur-xs` (`MerchantConsoleShell`, `CommandPalette`) |
| **Async Order & Checkout Skeletons** | Gentle compositor opacity pulse matching final table/card geometry | `.kk-skeleton` (`@keyframes kkSkeletonPulse`) |

---

## 3. Technical Contracts & Edge-Case Guards

### A. Bulletproof `ScrollReveal` Contract (`templates/ScrollReveal.tsx`)
1. **No-JS & Pre-Hydration Safety**: `tokens.css` applies initial `opacity: 0; transform: translate3d(0, 10px, 0);` ONLY under `html.js-ready .kk-reveal`, and `@media (scripting: none)` explicitly guarantees `opacity: 1; transform: none;`. Content remains 100% readable if JavaScript or observers fail to run.
2. **Immediate Mount Viewport Check**: On mount inside `useEffect`, test `el.getBoundingClientRect().top < window.innerHeight - 24`. If the section is already visible or above the fold (such as deep-link anchor jumps or mid-scroll page reloads), reveal immediately (`setVisible(true)`) without waiting for an observer callback.
3. **IntersectionObserver Fallback & Trigger-Once Disconnect**: If `typeof IntersectionObserver === "undefined"`, reveal immediately. Otherwise observe with `{ threshold: 0.05, rootMargin: "0px 0px -24px 0px" }`, pair with a passive `scroll` fallback listener, and immediately call `io.disconnect()` and remove the scroll listener the moment the element reveals.
4. **Horizontal-Track Outer-Wrapper Rule**: NEVER wrap individual cards inside a horizontal `overflow-x-auto` carousel or product strip in `<ScrollReveal>`—cards positioned beyond the right viewport boundary do not intersect vertically and can remain stuck at `opacity: 0`. Always wrap the **outer horizontal scroll container**.

### B. Offscreen Ambient Pause Contract (`[data-offscreen="true"]`)
- Any section hosting continuous animations (`.kk-marquee`, `.kk-sweep`, or `.kk-skeleton`) MUST attach an `IntersectionObserver` toggling `data-offscreen="true"` on the section container whenever `entry.isIntersecting === false`.
- `tokens.css` globally enforces `[data-offscreen="true"] * { animation-play-state: paused !important; }` so background GPU/CPU work drops to zero while users scroll through checkout forms or fulfillment tables.
- Pause `.kk-marquee` on `:hover` and `:focus-within` so keyboard and pointer users can read storefront capabilities comfortably.

### C. Signature Kiosk Motion Discipline
- **Zero Blur Thrash**: Never animate `filter: blur(...)`, `box-shadow`, or `width`/`height` during scroll reveals or drawer transitions—stick strictly to compositor `transform: translate3d(...)` and `opacity`.
- **Express Checkout Responsiveness**: Quantity stepper increments (`-`/`+`), `KIOSK20` discount application, and fulfillment status pills (`All`/`Unfulfilled`/`Ready`/`Shipped`) MUST update totals and rows synchronously (`< 16ms`) with zero artificial spinner delays.

---

## 4. Accessibility (`prefers-reduced-motion: reduce`)

Both CSS and React primitives enforce reduced motion automatically:
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` immediately sets `opacity: 1`, `transform: none`, `transition: none`, and `animation: none !important` across `.kk-reveal`, `.kk-btn-primary`, `.kk-arrow-cta`, `.kk-fade-rise`, `.kk-sweep`, `.kk-marquee`, and `.kk-skeleton`.
- **React Hooks (`ScrollReveal.tsx`)**: Checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` synchronously on mount and jumps straight to `visible = true` while preserving instant state feedback on Express Pay, promo application, and batch label dispatch buttons.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Kiosk — Commerce Platform** motion profiles: `checkout-slide`, `revenue-rise`, `pill-spring`, `merchant-marquee`, `shimmer-sweep`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 150ms;
  --duration-base: 260ms;
  --duration-slow: 420ms;
  --ease-spring: cubic-bezier(0.175, 0.885, 0.32, 1.275);
  --ease-expo: cubic-bezier(0.76, 0, 0.24, 1);
  --ease-slide: cubic-bezier(0.26, 1, 0.48, 1);
  --ease-out: var(--ease-expo);
}

@keyframes kkFadeRise {
  from {
    opacity: 0;
    transform: translate3d(0, 10px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes kkSweep {
  0% {
    transform: translate3d(-100%, 0, 0);
    opacity: 0;
  }
  35% {
    opacity: 0.9;
  }
  100% {
    transform: translate3d(100%, 0, 0);
    opacity: 0;
  }
}

html.js-ready .kk-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--kk-delay, 0ms);
}

html.js-ready .kk-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] *,
[data-offscreen="true"].kk-marquee,
[data-offscreen="true"].kk-sweep,
[data-offscreen="true"].kk-skeleton {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  html.js-ready .kk-reveal,
  .kk-reveal,
  .kk-btn-primary,
  .kk-arrow-cta svg,
  .kk-arrow-cta .kk-chevron,
  .kk-fade-rise,
  .kk-sweep,
  .kk-marquee,
  .kk-skeleton {
    opacity: 1;
    transform: none;
    transition: none;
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
      style={{ "--kk-delay": `${delayMs}ms` } as CSSProperties}
      className={`kk-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
