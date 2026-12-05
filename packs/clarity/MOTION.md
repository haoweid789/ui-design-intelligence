# MOTION.md — Clarity — Answer Engine Choreography Specification (v2.2.0)

**Mandate:** Motion in Clarity reflects the quiet rhythm of retrieving primary sources and settling clean ink onto paper. Every animation runs strictly on GPU-composited properties (`transform` and `opacity` — zero layout thrashing, zero `filter: blur()` lag) and degrades cleanly under `prefers-reduced-motion`, offscreen visibility, and No-JS rendering.

---

## 1. Timing Curves & Motion Physics

All durations and cubic-bezier curves are centralized in `tokens.css` and `tokens/tokens.json`:

| Token | Value | Character & Purpose |
| :--- | :--- | :--- |
| `--duration-instant` | `120ms` | Citation chip tactile press detent, tooltip hide, icon swap |
| `--duration-fast` | `180ms` | Citation chip fade-in, focus ring settle, mode toggle segment switch |
| `--duration-base` | `260ms` | Answer paragraph stream reveal, source card horizontal glide, dialog open |
| `--duration-reveal` | `420ms` | Floating prompt pill entrance lift and below-the-fold scroll settle |
| `--ease-settle` | `cubic-bezier(0.22, 1, 0.36, 1)` | Crisp exponential deceleration for citation chips, pills, and focus rings |
| `--ease-editorial` | `cubic-bezier(0.165, 0.84, 0.44, 1)` | Unhurried paper settle for prompt pill lift, answer paragraphs, and scroll reveals |
| `--ease-glide` | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Balanced horizontal glide for source citation cards and mobile rail drawer |
| `--ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Clean acceleration curve for dismissed command dialogs and popovers |

---

## 2. Signature Motion Profiles & Keyframes (`tokens.css`)

Every motion profile listed in `meta.json` maps directly to a concrete keyframe and utility class in `tokens.css`:

| Motion Profile | Keyframe & Utility Class | Duration & Curve | Transform / Opacity Path | Target UI Element |
| :--- | :--- | :--- | :--- | :--- |
| **`prompt-pill-lift`** | `@keyframes clPromptPillLift` (`.cl-prompt-pill-lift`) | `420ms` `--ease-editorial` | `opacity: 0 → 1`, `translate3d(0, 10px, 0) scale(0.992) → rest` | Centered `FloatingPromptBar` on initial view mount and focus restoration |
| **`citation-chip-fade`** | `@keyframes clCitationChipFade` (`.cl-citation-chip`) | `180ms` `--ease-settle` | `opacity: 0 → 1`, `translate3d(0, 4px, 0) scale(0.96) → rest` | Inline numbered `[1]..[n]` citation anchors arriving inside synthesized sentences |
| **`answer-stream-reveal`** | `@keyframes clAnswerStreamReveal` (`.cl-answer-stream`) | `260ms` `--ease-editorial` | `opacity: 0 → 1`, `translate3d(0, 8px, 0) → rest` | Streamed synthesized answer paragraphs and follow-up question rows |
| **`source-card-glide`** | `@keyframes clSourceCardGlide` (`.cl-source-card`) | `260ms` `--ease-glide` | `opacity: 0 → 1`, `translate3d(10px, 0, 0) → rest` | Grounded source citation cards sliding sequentially into the citation shelf |
| **`focus-ring-settle`** | `@keyframes clFocusRingSettle` (`.cl-focus-settle`) | `180ms` `--ease-settle` | `opacity: 0.72 → 1`, `scale(0.985) → 1` | Command palette dialog, mode pill selection, and active source highlight border |
| *Ambient Live Pulse* | `@keyframes clLivePulse` (`.cl-live-dot`, `.cl-skeleton`) | `2200ms` / `1600ms` infinite | `opacity: 0.45 → 1`, `scale(0.92) → 1.14` | Active retrieval status dots (`StatusBadge live`) and loading skeleton blocks |

---

## 3. Stagger Matrix

Stagger delays use `--cl-delay` custom properties so sibling items cascade smoothly without ever delaying interactivity beyond `360ms`:

| Group | Step Increment | Maximum Cap | Notes |
| :--- | :--- | :--- | :--- |
| **Source Citation Shelf (3–6 cards)** | `+45ms` per card | `225ms` | Horizontal shelf container stays visible; cards glide in sequentially via `.cl-source-card` |
| **Synthesized Answer Paragraphs** | `+60ms` per block | `240ms` | Paragraphs arrive top-to-bottom via `.cl-answer-stream` without shifting reading position |
| **Inline Citation Chips** | `+35ms` per chip | `175ms` | Subtle fade-and-settle after parent sentence renders |
| **Starter Inquiry Cards (3–4 tiles)** | `+55ms` per tile | `220ms` | Wrapped in `<ScrollReveal delayMs={idx * 55}>` below the prompt bar |
| **Discovery Feed / KPI Strip** | `+50ms` per sibling | `200ms` | Never wrap individual cards inside an `overflow-x-auto` track with `<ScrollReveal>`; wrap the outer track |

---

## 4. Reduced Motion, Offscreen Pause & No-JS Visibility Contracts

### A. `prefers-reduced-motion: reduce`
`tokens.css` includes a comprehensive `@media (prefers-reduced-motion: reduce)` block that forces `opacity: 1 !important`, `transform: none !important`, `transition: none !important`, and `animation: none !important` across `.cl-reveal`, `.cl-surface-card`, `.cl-prompt-shell`, `.cl-citation-pill`, `.cl-prompt-pill-lift`, `.cl-citation-chip`, `.cl-answer-stream`, `.cl-source-card`, `.cl-focus-settle`, `.cl-live-dot`, and `.cl-skeleton`. `templates/ScrollReveal.tsx` also checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` synchronously on mount and reveals immediately.

### B. Offscreen Ambient Animation Pause (`[data-offscreen="true"]`)
Ambient infinite loops (`.cl-live-dot` and `.cl-skeleton`) MUST NOT burn GPU cycles when scrolled outside the viewport:
- Attach an `IntersectionObserver` to long-lived containers and toggle `el.dataset.offscreen = entry.isIntersecting ? "false" : "true"`.
- `tokens.css` pauses every descendant animation via `[data-offscreen="true"] * { animation-play-state: paused !important; }`.

### C. Bulletproof No-JS & Observer-Fallback Visibility (`html.js-ready`)
Content must never be trapped at `opacity: 0` if JavaScript fails to hydrate or an observer does not fire:
1. `tokens.css` scopes hidden reveal states strictly under `html.js-ready .cl-reveal` (plus an explicit `@media (scripting: none)` safety override), so SSR HTML and No-JS browsers render every block at `opacity: 1`.
2. `templates/ScrollReveal.tsx` adds `html.js-ready` only inside `useEffect`, checks `el.getBoundingClientRect().top < window.innerHeight - 24` immediately on mount, falls back to visible if `IntersectionObserver` is unavailable, and attaches a passive `scroll` fallback alongside single-shot `io.disconnect()`.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Clarity — Answer Engine** motion profiles: `prompt-pill-lift`, `citation-chip-fade`, `answer-stream-reveal`, `source-card-glide`, `focus-ring-settle`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-instant: 120ms;
  --duration-fast: 180ms;
  --duration-base: 260ms;
  --duration-reveal: 420ms;
  --ease-settle: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-editorial: cubic-bezier(0.165, 0.84, 0.44, 1);
  --ease-glide: cubic-bezier(0.215, 0.61, 0.355, 1);
  --ease-exit: cubic-bezier(0.4, 0, 1, 1);
  --ease-out: var(--ease-settle);
}

@keyframes clPromptPillLift {
  from {
    opacity: 0;
    transform: translate3d(0, 10px, 0) scale(0.992);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
}

@keyframes clCitationChipFade {
  from {
    opacity: 0;
    transform: translate3d(0, 4px, 0) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
}

html.js-ready .cl-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--cl-delay, 0ms);
}

html.js-ready .cl-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] *,
[data-offscreen="true"] *::before,
[data-offscreen="true"] *::after,
.cl-live-dot[data-offscreen="true"],
.cl-skeleton[data-offscreen="true"] {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  html.js-ready .cl-reveal,
  html.js-ready .cl-reveal.is-in,
  .cl-reveal,
  .cl-reveal.is-in,
  .cl-surface-card,
  .cl-prompt-shell,
  .cl-citation-pill,
  .cl-prompt-pill-lift,
  .cl-citation-chip,
  .cl-answer-stream,
  .cl-source-card,
  .cl-focus-settle,
  .cl-live-dot,
  .cl-skeleton {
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
      style={{ "--cl-delay": `${delayMs}ms` } as CSSProperties}
      className={`cl-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
