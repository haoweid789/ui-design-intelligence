# MOTION.md — Harbor — Container Platform (v2.2.0)

Harbor motion models the physical clarity of a local container engine: crisp, calibrated, compositor-only (`transform` and `opacity`), and immediately silent whenever a user requests reduced motion or a surface scrolls offscreen.

---

## 1. Timing Curves & Duration Scale

All animations reference CSS custom properties declared in `tokens.css` and bridged in `tokens/tailwind.css`.

| Token | Value | Character | Use Case |
| :--- | :--- | :--- | :--- |
| `--duration-fast` | `150ms` | Immediate mechanical tactile response | Button presses, tab switches, row hover |
| `--duration-base` | `240ms` | Crisp architectural transition | Drawer/palette open, copy confirmation |
| `--duration-slow` | `420ms` | Measured structural reveal | Band contrast rise, scroll reveal, layer stack fill |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Smooth glide to rest | Scroll reveals, band rise, status pulse |
| `--ease-decel` | `cubic-bezier(0.16, 1, 0.3, 1)` | Fast launch, decisive brake | Layer bar fill (`layer-bar-stack`), panel slide |
| `--ease-crisp` | `cubic-bezier(0.25, 1, 0.5, 1)` | Snappy confirmation settle | CLI copy confirmation (`cmd-copy-confirm`) |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Balanced state toggle | Hover fills, focus borders, active press |

---

## 2. The 5 Registered Motion Primitives

Every Harbor application and preview MUST implement these exact 5 named behaviors from `meta.json`:

| Motion Profile ID | CSS Class | Keyframe | Duration & Curve | Compositor Properties | Behavior |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `layer-bar-stack` | `.hb-layer-bar` | `hbLayerBarStack` | `380ms var(--ease-decel)` | `transform: scaleX()`, `opacity` | Staggered left-anchored horizontal bar reveal across OCI image layers (`transform-origin: left center`). |
| `container-status-pulse` | `.hb-status-pulse` | `hbContainerStatusPulse` | `1.9s var(--ease-out) infinite` | `opacity`, `transform: scale()` | Calm heartbeat pulse on `running` and `building` container indicator dots. |
| `band-contrast-rise` | `.hb-band-rise` / `.hb-reveal` | `hbBandContrastRise` | `420ms var(--ease-out)` | `transform: translate3d(0, 16px, 0)`, `opacity` | Measured vertical rise as alternating off-white, oat, charcoal, and blue bands enter the viewport. |
| `cmd-copy-confirm` | `.hb-copy-confirm` | `hbCmdCopyConfirm` | `220ms var(--ease-crisp)` | `transform: scale()`, `opacity` | Crisp confirmation pop (`0.92 -> 1.04 -> 1`) on the copy icon/badge when copying CLI commands or SHA digests. |
| `panel-crisp-open` | `.hb-panel-open` | `hbPanelCrispOpen` | `240ms var(--ease-decel)` | `transform: translate3d(10px, 0, 0)`, `opacity` | Decelerating lateral slide-in for layer manifest drawers, container log panels, and `⌘K` palette. |

A sixth ambient helper, `.hb-skeleton` (`hbSkeletonPulse`, `1.5s ease-in-out infinite`), provides non-jarring opacity feedback for loading states.

---

## 3. Stagger Matrix

Use `--hb-delay` inline style variables for deterministic, bounded staggers so large tables never feel sluggish:

| Surface | Step Increment | Cap | Pattern |
| :--- | :--- | :--- | :--- |
| **OCI Image Layers (`layer-bar-stack`)** | `45ms` per row | `270ms` max | `style={{ "--hb-delay": `${Math.min(idx, 6) * 45}ms` }}` |
| **KPI & Pillar Cards (`band-contrast-rise`)** | `60ms` per card | `180ms` max | `<ScrollReveal delayMs={idx * 60}>` |
| **Compose Stack Rows** | `0ms` (instant) | `0ms` | Operational tables render immediately without delay |
| **Command Palette / Log Drawers** | `0ms` | `0ms` | `.hb-panel-open` triggers immediately on mount |

---

## 4. Offscreen Pausing, No-JS Safety & Reduced Motion

1. **Offscreen Animation Pause**:
   - Any section containing repeating ambient animations (`.hb-status-pulse` or `.hb-skeleton`) marks `[data-offscreen="true"]` via `IntersectionObserver` when outside the viewport.
   - `tokens.css` pauses those animations immediately (`animation-play-state: paused !important`) so offscreen tabs and scrolled containers consume zero GPU frames.
2. **Progressive No-JS Visibility**:
   - `.hb-reveal` starts hidden ONLY when `html.js-ready` is present (`html.js-ready .hb-reveal { opacity: 0; }`).
   - `<ScrollReveal />` adds `js-ready` inside `useEffect`, immediately checks `getBoundingClientRect().top < window.innerHeight - 24` on mount, and falls back to visible if `IntersectionObserver` is unavailable.
   - `@media (scripting: none)` explicitly forces `opacity: 1; transform: none;` so content is never trapped invisible.
   - **Horizontal Overflow Rule**: Always wrap an outer `overflow-x-auto` track in `<ScrollReveal>`, never individual offscreen horizontal cards.
3. **Reduced-Motion Compliance**:
   - `@media (prefers-reduced-motion: reduce)` unconditionally sets `opacity: 1 !important; transform: none !important; transition: none !important; animation: none !important;` across every `.hb-*` interactive and ambient primitive.
   - `<ScrollReveal />` checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` and mounts directly in the visible state.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Harbor — Container Platform** motion profiles: `layer-bar-stack`, `container-status-pulse`, `band-contrast-rise`, `cmd-copy-confirm`, `panel-crisp-open`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 150ms;
  --duration-base: 240ms;
  --duration-slow: 420ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-decel: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-crisp: cubic-bezier(0.25, 1, 0.5, 1);
  --ease-snappy: cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes hbLayerBarStack {
  from {
    opacity: 0.35;
    transform: scaleX(0);
  }
  to {
    opacity: 1;
    transform: scaleX(1);
  }
}

@keyframes hbContainerStatusPulse {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.36;
    transform: scale(0.84);
  }
}

html.js-ready .hb-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--hb-delay, 0ms);
}

html.js-ready .hb-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .hb-status-pulse,
[data-offscreen="true"] .hb-skeleton,
.hb-status-pulse[data-offscreen="true"],
.hb-skeleton[data-offscreen="true"] {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  html.js-ready .hb-reveal,
  html.js-ready .hb-reveal.is-in,
  .hb-reveal,
  .hb-reveal.is-in,
  .hb-btn-primary,
  .hb-btn-outline,
  .hb-btn-outline-dark,
  .hb-layer-bar,
  .hb-status-pulse,
  .hb-band-rise,
  .hb-copy-confirm,
  .hb-panel-open,
  .hb-skeleton {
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
      style={{ "--hb-delay": `${delayMs}ms` } as CSSProperties}
      className={`hb-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
