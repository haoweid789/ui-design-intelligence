# MOTION.md — Monolith Architectural Motion System (v2.2.0)

**Mandate:** Monolith motion is **crisp, linear-snapped, and zero-fluff**—hardware-grade micro-transitions calibrated for high-density cloud consoles and architectural landing pages. Every interactive view built with `uikit-monolith` MUST implement its entrance, scroll, interaction, and live telemetry motion out of the box without bouncy spring overshoot.

---

## 1. Timing & Easing Physics

| Motion Class | Token / Keyframe | Duration | Easing Function | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Control Shift / Tab Swap** | `--duration-fast` | `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Tab underlines, hover hairline highlights, copy state flips, filter pills |
| **Tactile Press** | `--mo-ease-snap` | `120ms` | `cubic-bezier(0.25, 1, 0.5, 1)` | Primary button & pill `active:scale-[0.98]` feedback |
| **Overlay / Hairline Lift** | `moHairlineLift` (`.mo-hairline-lift`) | `220ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `CommandPalette` (`Cmd+K`), modals, popovers, and inline menus (`translateY(8px) scale(0.99) -> 0`) |
| **Drawer / Panel Transition** | `--duration-base` | `280ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Mobile navigation drawer, slide-over deployment detail panel |
| **Build Log Line Arrival** | `moLogLineIn` (`.mo-log-line`) | `180ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | New `Geist Mono` build log lines entering `BuildLogStream` (`translateY(4px) -> 0`) |
| **Architectural Scroll Reveal** | `--duration-slow` (`.mo-reveal` / `.mo-reveal`) | `520ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Below-the-fold blueprint bands and staggered bento cards (`translateY(10px) -> 0`) |
| **Building Status Shimmer** | `moPulseDot` (`.mo-dot-building`) | `1400ms` | `ease-in-out infinite` | Ambient pulse reserved exclusively for active `Building` jobs (`opacity` + `scale`) |
| **Skeleton Pulse** | `moSkeletonPulse` (`.mo-skeleton`) | `1500ms` | `ease-in-out infinite` | Calm opacity shimmer on loading table rows and metric cards |

All keyframes animate **compositor-only properties** (`transform`, `opacity`) to guarantee zero layout thrashing and 60fps performance across desktop and mobile viewports.

---

## 2. Mandatory Element-to-Motion Mapping

| UI Element | Required Motion Behavior | Implementation |
| :--- | :--- | :--- |
| **Marketing Hero & Blueprint Sections** | Crisp `10px` vertical settle on below-the-fold sections; hero top copy renders immediately visible | `<ScrollReveal delayMs={0..110}>` on below-the-fold bands only |
| **Sibling Bento / Feature Cards** | Deterministic `55ms` sibling stagger (`0ms`, `55ms`, `110ms`) | `<ScrollReveal delayMs={idx * 55}>` |
| **Horizontal Carousels / Tab Tracks** | Outer track reveals as one unit so right-edge cards never stall invisible | `<ScrollReveal>` wrapping the outer `overflow-x-auto` container |
| **Marketing CTAs & Console Buttons** | Instant `150ms` border/opacity hover + `120ms` `active:scale-[0.98]` press | `.mo-pill-primary`, `.mo-pill-secondary`, or Tailwind `active:scale-[0.98]` |
| **Command Palette (`Cmd+K`) & Modals** | Exponential hairline lift (`220ms`) over `var(--overlay-bg)` backdrop | `.mo-hairline-lift` on dialog panel (`templates/CommandPalette.tsx`) |
| **Streaming Build Logs** | Per-line fade-and-settle (`180ms`, `24ms` stagger capped at `240ms`) | `.mo-log-line` inside `templates/BuildLogStream.tsx` |
| **Deployment Status Indicator** | Active `Building` dots pulse smoothly; `Ready` and `Error` remain still for instant triage | `.mo-dot-building` (`moPulseDot`) inside `templates/DeployStatusPill.tsx` |
| **Loading Data Views** | Subtle calm opacity shimmer mirroring final row geometry | `.mo-skeleton` (`moSkeletonPulse`) |

---

## 3. Technical Contracts & Edge-Case Guards

### A. Bulletproof `ScrollReveal` Contract (Zero Stuck Invisible Content)
1. **Progressive No-JS Safety**: `tokens.css` hides `.mo-reveal` / `.mo-reveal` ONLY when `html.js-ready` is present, and `@media (scripting: none)` explicitly forces `opacity: 1; transform: none;`. Server-rendered HTML stays readable even if JavaScript fails or is blocked.
2. **Immediate Mount Viewport Check**: On mount, `templates/ScrollReveal.tsx` inspects `el.getBoundingClientRect().top < window.innerHeight - 24`. If the element is already inside or above the viewport (initial fold, `#hash` anchor jump, or mid-page reload), it sets `visible = true` synchronously so nothing stalls at `opacity: 0`.
3. **Single-Fire Observer + Fallback**: If `typeof IntersectionObserver === "undefined"`, `ScrollReveal` reveals immediately. Otherwise it observes `{ threshold: 0.08, rootMargin: "0px 0px -24px 0px" }`, checks `entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight`, reveals once, and calls `observer.disconnect()`.
4. **Horizontal Overflow Track Rule**: Never wrap individual items inside an `overflow-x-auto` track in `<ScrollReveal>`. Items positioned past the right edge of the viewport will not intersect vertically and could remain hidden. Always wrap the **outer scroll track**.

### B. Offscreen Ambient Animation Pause Contract
Continuous ambient loops (`moPulseDot` on active `Building` dots and `moSkeletonPulse` on skeletons) MUST pause when scrolled offscreen or inside inactive preview panes:
- Apply `data-offscreen="true"` to any offscreen section container or hidden tab panel.
- `tokens.css` automatically enforces `[data-offscreen="true"], [data-offscreen="true"] .mo-dot-building, [data-offscreen="true"] .mo-skeleton { animation-play-state: paused !important; }`.

### C. Signature Monolith Motion Rules
- **`moPulseDot` Restraint**: Never animate `Ready` (`#50e3c2`) or `Error` (`#ee0000`) status dots. Animating exclusively `Building` (`#f5a623`) lets operators locate in-flight builds within a single glance.
- **`moLogLineIn` Streaming Pacing**: Cap per-line stagger delay at `240ms` (`Math.min(idx * 24, 240)`) so long 500-line build logs never lag behind live output. Keep the container scroll pinned to the bottom only while the user has not manually scrolled upward.
- **`moHairlineLift` Restraint**: Limit dialog entrance travel to `8px` and scale from `0.99` to `1` (`220ms`)—never exaggerated zoom-ins or rubber-band springs.

---

## 4. Accessibility (`prefers-reduced-motion: reduce`)

Both CSS and React hooks MUST enforce reduced-motion preferences:
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` immediately locks `.mo-reveal` / `.mo-reveal` to `opacity: 1 !important; transform: none !important; transition: none !important;` and sets `animation: none !important;` on `.mo-dot-building`, `.mo-log-line`, `.mo-hairline-lift`, and `.mo-skeleton`.
- **JavaScript (`ScrollReveal.tsx`)**: Checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` on mount and immediately sets `visible = true` without attaching an observer.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Monolith — Stark Cloud** motion profiles: `hairline-lift`, `building-dot-shimmer`, `log-line-stream`, `pill-press`, `scroll-settle-reveal`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 150ms;
  --duration-base: 280ms;
  --duration-slow: 520ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes moPulseDot {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.42;
    transform: scale(0.84);
  }
}

@keyframes moLogLineIn {
  0% {
    opacity: 0;
    transform: translateY(4px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

html.js-ready .mo-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--mo-delay, 0ms);
}

html.js-ready .mo-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"],
[data-offscreen="true"] .mo-dot-building,
[data-offscreen="true"] .vc-dot-building,
[data-offscreen="true"] .mo-skeleton {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  .vc-reveal,
  .mo-reveal {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
  .mo-dot-building,
  .vc-dot-building,
  .mo-log-line,
  .mo-hairline-lift,
  .mo-skeleton {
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
      style={{ "--mo-delay": `${delayMs}ms` } as CSSProperties}
      className={`mo-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
