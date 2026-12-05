# MOTION.md — Agentops (`uikit-agentops` v2.2.0)

## 1. Terminal Motion Philosophy

Motion in **Agentops — Terminal Agents** behaves like a tuned low-latency terminal multiplexer: instant deterministic line appends, crisp stepped caret blinks, subtle node heartbeats during tool dispatch, and immediate filter snaps — zero floaty spring overshoot or decorative parallax. Every keyframe animates exclusively compositor properties (`transform`, `opacity`).

---

## 2. Easing Curves & Durations

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Execution trace drawer slides, pane reveals, palette open |
| `--ease-snappy` | `cubic-bezier(0.22, 1, 0.36, 1)` | Terminal line appends, filter snaps, step progression |
| `--duration-fast` | `120ms` | Button press, tab selection, log filter snap |
| `--duration-base` | `200ms` | Streaming CLI line append, cockpit pane settle |
| `--duration-slow` | `340ms` | Trace detail drawer slide and section reveal |

---

## 3. Registered Motion Profile (5 Primitives)

| Profile ID | Keyframe / Utility | Duration | Trigger | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `terminal-line-append` | `aoTerminalLineAppend` / `.ao-line-append` | `180ms` | New CLI stream line | Slides line `4px` horizontally & vertically to crisp rest |
| `emerald-cursor-blink` | `aoEmeraldCaretBlink` / `.ao-caret` | `1.05s` stepped | Active CLI prompt | Classic `steps(1, end)` emerald block caret blink |
| `tool-node-pulse` | `aoToolNodePulse` / `.ao-node-pulse` | `1.8s` loop | Running supervisor stage | Subtle opacity & `0.9` scale pulse on active tool indicator |
| `pane-crisp-reveal` | `aoPaneCrispReveal` / `.ao-pane-reveal` | `220ms` | Screen / stage switch | Clean `8px` vertical settle for terminal panes |
| `log-filter-snap` | `aoLogFilterSnap` / `.ao-log-snap` | `140ms` | Filter or verbosity toggle | Rapid opacity/position snap confirming filtered log update |

---

## 4. Stagger Cadence

- **Streaming Terminal Lines**: Stepped interval (`650ms` simulated demo cadence, paused immediately on user `Pause`, `Step`, or offscreen scroll).
- **Supervisor Pipeline Stages**: `35ms` incremental `--ao-delay` across `Plan -> Tool Call -> Guardrail -> Output`, capped at `140ms`.
- **Above-the-Fold Rule**: Hero headline, terminal cockpit frame, and SVG latency sparkline render immediately visible at `t = 0`.

---

## 5. Offscreen Pause, Reduced Motion & No-JS Guarantees

1. **Offscreen Pause (`IntersectionObserver`)**: `<LiveAgentStreamPanel />` observes its cockpit wrapper (`threshold: 0.05`). When scrolled offscreen, streaming timers pause and `data-offscreen="true"` halts `.ao-caret` and `.ao-node-pulse` CSS loops cleanly.
2. **Reduced Motion (`prefers-reduced-motion: reduce`)**:
   - `tokens.css` freezes `.ao-caret` into a static solid emerald block, stops `.ao-node-pulse`, and removes translation transitions on `.ao-reveal`, `.ao-line-append`, and drawers.
   - Streaming hero demos remain manually steppable via the `Step` button without forced timer playback.
3. **No-JS Visibility (`@media (scripting: none)`)**: `.ao-reveal` stays fully visible (`opacity: 1; transform: none;`) when scripting is unavailable.

---

## 6. Reference CSS Primitives & ScrollReveal Contract

Registered **Agentops — Terminal Agents** motion profiles: `terminal-line-append`, `emerald-cursor-blink`, `tool-node-pulse`, `pane-crisp-reveal`, `log-filter-snap`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 120ms;
  --duration-base: 200ms;
  --duration-slow: 340ms;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-snappy: cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes aoTerminalLineAppend {
  from {
    opacity: 0;
    transform: translate3d(-4px, 4px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes aoEmeraldCaretBlink {
  0%,
  49% {
    opacity: 1;
  }
  50%,
  100% {
    opacity: 0;
  }
}

html.js-ready .ao-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--ao-delay, 0ms);
}

html.js-ready .ao-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"],
[data-offscreen="true"] * {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  html.js-ready .ao-reveal {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }

  .ao-line-append,
  .ao-caret,
  .ao-node-pulse,
  .ao-pane-reveal,
  .ao-log-snap {
    animation: none !important;
    transition: none !important;
    transform: none !important;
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
      style={{ "--ao-delay": `${delayMs}ms` } as CSSProperties}
      className={`ao-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
