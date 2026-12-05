# MOTION.md — Chassis Industrial Hardware Motion Choreography (v2.2.0)

**Mandate:** Every landing showcase, hardware configurator, and DSP console built with `uikit-chassis` MUST ship with deterministic, compositor-only mechanical motion wired on the first pass. Chassis motion embodies physical precision—crisp `120ms` keycap travel, exact rotary detent angle snaps, steady OLED LED pulses, and zero-overshoot bezel reveals—never bouncy spring playfulness or GPU-heavy `filter: blur()` scroll thrash.

---

## 1. Timing & Easing Physics

| Motion Primitive | Duration / Token | Easing Function | Compositor Properties | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Tactile Keycap Press** | `120ms` (`--duration-fast`) | `var(--ease-detent)` (`cubic-bezier(0.22, 1, 0.36, 1)`) | `transform: translateY(1px)`, `opacity` | Primary safety-orange buttons, sequencer step pads, `-`/`+` rotary detents |
| **Dial Step Snap** | `150ms` | `var(--ease-detent)` | `transform: rotate(...)`, `stroke-dashoffset` | Rotary encoder needle rotation (`-135deg` to `+135deg`) & live SVG arc fill |
| **Arrow Glide** | `180ms` | `var(--ease-snap)` (`cubic-bezier(0.25, 1, 0.5, 1)`) | `transform: translateX(3px)` | Schematic link chevrons (`.ch-arrow-cta`) & pagination triggers |
| **Detent Bulge Pulse** | `240ms` (`--duration-base`) | `var(--ease-detent)` | `transform: scale(1 -> 1.04 -> 1)` | `@keyframes chBulge` tactile confirmation when arming a trigger or locking a patch |
| **Bezel Scroll Reveal** | `380ms` (`--duration-slow`) | `var(--ease-detent)` | `transform: translate3d(0, 8px, 0)`, `opacity` | `<ScrollReveal />` below-the-fold hardware modules, spec tables, and KPI cards |
| **OLED LED Beacon** | `1600ms` | `ease-in-out infinite` | `opacity` (`1` ↔ `0.42`) | `@keyframes chLedPulse` running transport LED and active sequencer clock beacon |
| **Rack Skeleton Pulse** | `1500ms` | `ease-in-out infinite` | `opacity` (`0.42` ↔ `0.88`) | `@keyframes chSkeletonPulse` sharp `.ch-skeleton` loading rack placeholders |
| **Sequencer Scan Sweep** | `2400ms` | `linear infinite` | `transform: translate3d(-100% -> 100%, 0, 0)`, `opacity` | `@keyframes chSweep` recessed OLED bus scanline sweep inside active telemetry bars |

---

## 2. Mandatory Element-to-Motion Mapping

| UI Element | Required Motion Behavior | Implementation Primitive |
| :--- | :--- | :--- |
| **Primary Keycap Buttons** | Immediate `1px` vertical depress on press + crisp opacity feedback | `.ch-btn-primary` (`active:translate-y-[1px]`) |
| **Rotary Encoder Dials** | Smooth `150ms` angular snap (`-135deg`..`+135deg`) + SVG arc sweep | `templates/HardwareKnobGrid.tsx` (`transform: rotate(...)`) |
| **16-Step Sequencer Pads** | Crisp `translateY(1px)` keycap travel + active step ring + armed LED pulse | `templates/SequencerStepMatrix.tsx` + `.ch-led-pulse` |
| **Below-the-Fold Modules & Cards** | Compositor-only `8px -> 0` vertical settle (`+45ms` to `+75ms` sibling stagger) | `<ScrollReveal delayMs={idx * 55}>` (`.ch-reveal`) |
| **Horizontal Module Rails** | Entire horizontal rail reveals together—never individual offscreen right cards | `<ScrollReveal>` wrapping the outer `overflow-x-auto` track |
| **Schematic Links & CTAs** | Crisp `3px` right-axis chevron travel on pointer hover | `.ch-arrow-cta` (`180ms var(--ease-snap)`) |
| **OLED Transport & Telemetry Bay** | Continuous running LED pulse + optional subtle horizontal bus sweep | `.ch-led-pulse` / `.ch-sweep-bar` (paused offscreen via `[data-offscreen="true"]`) |
| **Command Palette & Mobile Drawer** | Deterministic fade/mount over `var(--backdrop)` with immediate keyboard focus | `templates/CommandPalette.tsx`, `templates/HardwareGridShell.tsx` |
| **Async Rack Loading States** | Steady opacity shimmer matching final module bay geometry | `.ch-skeleton` (paused offscreen via `[data-offscreen="true"]`) |

---

## 3. Technical Contracts & Edge-Case Guards

### A. `ScrollReveal` Contract (Zero Stuck Invisible Elements)
Implement via `templates/ScrollReveal.tsx` paired with `.ch-reveal` in `tokens.css`:
1. **No-JS & Pre-Hydration Safety**: `tokens.css` hides `.ch-reveal` ONLY under `html.js-ready .ch-reveal`, and `@media (scripting: none)` forces `opacity: 1; transform: none;`. If JavaScript or observers are disabled, every hardware module remains immediately visible.
2. **Immediate Mount Viewport Check**: Immediately inside `useEffect`, test `el.getBoundingClientRect().top < window.innerHeight - 24`. If the module already sits inside or above the viewport (e.g., hash-anchor navigation or mid-page reload), reveal it synchronously (`setVisible(true)`).
3. **IntersectionObserver Fallback & Trigger-Once Disconnect**: If `typeof IntersectionObserver === "undefined"`, reveal immediately. Otherwise observe with `{ threshold: 0.12, rootMargin: "0px 0px -24px 0px" }`, reveal whenever `entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight`, and call `io.disconnect()` immediately so it never re-hides.
4. **Horizontal-Track Outer-Wrapper Rule**: NEVER wrap individual product cards or rack modules inside an `overflow-x-auto` rail in `<ScrollReveal>`—cards scrolled off to the right do not intersect vertically and would stall at `opacity: 0`. Always wrap the **outer horizontal track container** once.

### B. Offscreen Ambient Animation Pause (`[data-offscreen="true"]`)
Every container hosting looping ambient hardware animations (`.ch-led-pulse`, `.ch-sweep-bar`, or `.ch-skeleton`) MUST pause offscreen animation to keep idle CPU/GPU overhead near zero:
- Attach an `IntersectionObserver` to the outer console section and toggle `data-offscreen="true"` whenever `!entry.isIntersecting`.
- `tokens.css` automatically enforces `animation-play-state: paused` on all ambient keyframes inside `[data-offscreen="true"]`.

### C. Mechanical Detent & Rotary Physics Contract
- **No Spring Overshoot**: Hardware dials and keycaps settle cleanly along `cubic-bezier(0.22, 1, 0.36, 1)`—never use elastic rubber-band curves (`cubic-bezier(..., 1.4)`).
- **Compositor-Only Enforcement**: Never animate `width`, `height`, `top`, `left`, `box-shadow`, or `filter: blur()` during scroll or continuous loops. Stick strictly to `transform`, `opacity`, and `stroke-dashoffset`.

---

## 4. Accessibility (`prefers-reduced-motion: reduce`)

Both CSS and React hooks MUST honor user motion preferences automatically:
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` immediately sets `opacity: 1; transform: none; transition: none; animation: none;` on `.ch-reveal`, `.ch-btn-primary`, `.ch-arrow-cta svg`, `.ch-detent-bulge`, `.ch-sweep-bar`, `.ch-led-pulse`, and `.ch-skeleton`, while preserving instant color/border state feedback on active actuators.
- **React (`ScrollReveal.tsx`)**: Inspects `window.matchMedia("(prefers-reduced-motion: reduce)").matches` on mount and skips observer delays entirely (`setVisible(true)`).

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Chassis — Industrial Hardware** motion profiles: `mechanical-detent`, `dial-step-snap`, `led-pulse`, `sequencer-sweep`, `bezel-reveal`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 120ms;
  --duration-base: 220ms;
  --duration-slow: 380ms;
  --ease-detent: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-snap: cubic-bezier(0.25, 1, 0.5, 1);
  --ease-out: var(--ease-detent);
}

@keyframes chBulge {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.04);
  }
}

@keyframes chFadeRise {
  from {
    opacity: 0;
    transform: translate3d(0, 8px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

html.js-ready .ch-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--ch-delay, 0ms);
}

html.js-ready .ch-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .ch-sweep-bar,
[data-offscreen="true"] .ch-led-pulse,
[data-offscreen="true"] .ch-skeleton,
.ch-sweep-bar[data-offscreen="true"],
.ch-led-pulse[data-offscreen="true"],
.ch-skeleton[data-offscreen="true"] {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  html.js-ready .ch-reveal,
  .ch-reveal,
  .ch-btn-primary,
  .ch-arrow-cta svg,
  .ch-arrow-cta .ch-chevron,
  .ch-detent-bulge,
  .ch-sweep-bar,
  .ch-led-pulse,
  .ch-skeleton {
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
      style={{ "--ch-delay": `${delayMs}ms` } as CSSProperties}
      className={`ch-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
