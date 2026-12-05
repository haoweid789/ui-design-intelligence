# MOTION.md — Alabaster Calm Paper Choreography (v2.2.0)

**Mandate:** Motion in the Warm Alabaster system is unhurried, quiet, and strictly compositor-driven—supporting extended reading and conversational flow without visual jitter or `filter: blur()` lag. Every page and interactive workspace built with `uikit-alabaster` MUST ship with these choreography primitives wired on the first pass.

---

## 1. Timing & Easing Physics

All keyframes and transition durations live in `tokens.css` using GPU-composited `opacity` and `transform` properties only.

| Motion Primitive | Keyframe / Class | Duration | Easing Curve | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Calm Paper Reveal** | `.al-reveal` / `.is-in` | `480ms` (`--duration-reveal`) | `cubic-bezier(0.165, 0.84, 0.44, 1)` (`--ease-paper`) | Below-the-fold `translateY(10px) -> 0` and opacity settle via `templates/ScrollReveal.tsx` |
| **Paper Dialog Rise** | `@keyframes alPaperRise` (`.al-paper-rise`) | `280ms` (`--duration-base`) | `cubic-bezier(0.165, 0.84, 0.44, 1)` | Crisp entrance for `CommandPalette.tsx` (`⌘K`), modals, and mobile nav drawers (`translateY(10px) scale(0.992) -> rest`) |
| **Artifact Drawer Slide** | `@keyframes alDrawerSlide` (`.al-drawer-slide`) | `260ms` | `cubic-bezier(0.22, 1, 0.36, 1)` (`--ease-out`) | Smooth horizontal settle (`translateX(14px) -> 0`) when opening the right-hand Live Artifact viewer |
| **Terracotta Halo Pulse** | `@keyframes alHaloPulse` (`.al-halo-pulse`) | `2400ms` infinite | `ease-in-out` | Restrained ambient breathing dot next to `v2 · Live` artifact status indicators (`opacity 0.48 -> 1`, `scale 1 -> 1.18`) |
| **Parchment Skeleton Pulse** | `@keyframes alSkeletonPulse` (`.al-skeleton`) | `1600ms` infinite | `ease-in-out` | Quiet opacity breathing (`0.55 -> 0.95`) on `--al-surface-2` loading rows |
| **Arrow CTA Micro-Nudge** | `.al-arrow-cta:hover .al-chevron` | `220ms` | `cubic-bezier(0.25, 1, 0.5, 1)` | Subtle `translateX(3px)` nudge on editorial links and publication index rows |
| **Composer Focus Halo** | `focus-within:shadow-[var(--al-focus-ring)]` | `150ms` (`--duration-fast`) | `ease-out` | Border transitions `--border` → `--accent` with a calm `3px` terracotta focus halo |
| **Tactile Button Press** | `active:scale-[0.97]` | `120ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Tactile detent on primary buttons, `New chat`, and composer Send trigger |

---

## 2. Mandatory Element-to-Motion Mapping

| UI Element | Required Motion Behavior | Implementation |
| :--- | :--- | :--- |
| **Editorial Hero & Spotlight Cards** | Calm paper vertical settle without blur lag on entrance | `<ScrollReveal delayMs={0}>` / `<ScrollReveal delayMs={80}>` |
| **Below-the-Fold Grid Siblings** | Quiet staggered paper reveal (`+55ms` to `+80ms` per card) | `<ScrollReveal delayMs={idx * 65}>` |
| **Horizontal Carousels / Tracks** | Entire outer scroll rail reveals together (never per card) | `<ScrollReveal>` wrapping the outer `overflow-x-auto` container |
| **Publication Index & Links** | `3px` right-hand chevron glide on hover + soft parchment row wash | `.al-arrow-cta` + `.al-chevron` (`ResearchSplitEditorial.tsx`) |
| **Live Artifact Panel** | Slides smoothly into place from right edge when toggled open | `.al-drawer-slide` (`ChatArtifactShell.tsx`) |
| **Live Artifact Status Dot** | Gentle terracotta breathing pulse paused when offscreen | `.al-halo-pulse` paired with `[data-offscreen="true"]` guard |
| **`⌘K` Command Palette & Modals** | Paper rise entrance (`translateY(10px) scale(0.992)`) over dimmed backdrop | `.al-paper-rise` (`CommandPalette.tsx`) |
| **Floating Prompt Composer** | Soft terracotta border shift + `3px` focus halo on textarea focus | `PromptComposer.tsx` (`focus-within:shadow-[var(--al-focus-ring)]`) |
| **Async Loading States** | Warm parchment opacity pulse matching final text/card geometry | `.al-skeleton` blocks inside `.al-paper-card` |
| **Inline Callouts & Toasts** | Subtle paper rise entrance with zero bounce overshoot | `.al-paper-rise` on dynamically inserted notices |

---

## 3. Technical Contracts & Edge-Case Guards

### A. Bulletproof `ScrollReveal` Contract (Zero Stuck Elements)
`templates/ScrollReveal.tsx` enforces four guarantees so no section can ever remain invisible at `opacity: 0`:
1. **Reduced-Motion Short-Circuit**: On mount, check `window.matchMedia("(prefers-reduced-motion: reduce)").matches`. If true, set `visible = true` immediately with zero transition.
2. **Environment Fallback**: Check `typeof IntersectionObserver === "undefined"`. If unavailable (legacy headless snapshots or restricted environments), reveal immediately.
3. **Mount Viewport Check**: Inspect `el.getBoundingClientRect().top < window.innerHeight - 24` synchronously inside `useEffect`. Above-the-fold sections, deep `#hash` anchor jumps, and mid-page reloads reveal immediately without waiting for a scroll event.
4. **Single-Shot Disconnect & Horizontal Track Rule**: Observe with `{ rootMargin: "0px 0px -48px 0px", threshold: 0.08 }` and call `io.disconnect()` as soon as `entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight`. **NEVER** wrap individual off-screen cards inside an `overflow-x-auto` track with `<ScrollReveal>`; wrap the **outer horizontal track** so right-edge cards never stall at `opacity: 0`.

### B. Offscreen Ambient Pause Contract (`[data-offscreen="true"]`)
Ambient loops (`.al-halo-pulse`, `.al-skeleton`) MUST pause when their containing section leaves the viewport to protect battery life and keep frame pacing flat:
- Attach an `IntersectionObserver` to long-lived ambient wrappers and toggle `el.dataset.offscreen = entry.isIntersecting ? "false" : "true"`.
- `tokens.css` automatically applies `animation-play-state: paused` whenever `[data-offscreen="true"]` matches the element or an ancestor.

### C. Alabaster Signature Motion Character
- **Zero `blur()` filters on scroll reveals**: Alabaster prioritizes typography sharpness for extended reading; transitions use `opacity` and `translateY(10px)` only.
- **No spring bounce overshoot**: Curves stay strictly monotonic (`cubic-bezier(0.165, 0.84, 0.44, 1)` and `cubic-bezier(0.22, 1, 0.36, 1)`) so sheets of paper settle gently instead of wobbling.

---

## 4. Accessibility (`prefers-reduced-motion` & No-JS Safety)

1. **`@media (prefers-reduced-motion: reduce)`**: `tokens.css` forces `.al-reveal { opacity: 1; transform: none; transition: none; }`, disables `.al-arrow-cta` chevron transitions, and sets `animation: none` across `.al-paper-rise`, `.al-drawer-slide`, `.al-halo-pulse`, and `.al-skeleton`.
2. **`@media (scripting: none)`**: Forces `.al-reveal { opacity: 1; transform: none; }` so static HTML renders fully visible even when JavaScript is disabled.
3. **Focus Visibility**: Motion never suppresses `:focus-visible`; keyboard navigation retains `2px solid var(--focus-ring)` (`outline-offset: 2px`) across Light, Dark, and Forced-Colors modes.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Alabaster — Warm Editorial** motion profiles: `warm-paper-reveal`, `artifact-drawer-slide`, `composer-focus-halo`, `command-palette-rise`, `callout-settle`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 150ms;
  --duration-base: 280ms;
  --duration-reveal: 480ms;
  --duration-slow: 680ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-paper: cubic-bezier(0.165, 0.84, 0.44, 1);
}

@keyframes alPaperRise {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.992);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes alDrawerSlide {
  from {
    opacity: 0;
    transform: translateX(14px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

html.js-ready .al-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--al-delay, 0ms);
}

html.js-ready .al-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .al-halo-pulse,
[data-offscreen="true"] .al-skeleton,
.al-halo-pulse[data-offscreen="true"],
.al-skeleton[data-offscreen="true"] {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .al-reveal,
  .cl-reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }
  .al-arrow-cta svg,
  .cl-arrow-cta svg,
  .al-arrow-cta .al-chevron,
  .cl-arrow-cta .cl-chevron {
    transition: none;
  }
  .al-paper-rise,
  .al-drawer-slide,
  .al-halo-pulse,
  .al-skeleton {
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
      style={{ "--al-delay": `${delayMs}ms` } as CSSProperties}
      className={`al-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
