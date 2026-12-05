# MOTION.md — Prismadb — TypeScript ORM Motion Choreography (v2.2.0)

**Mandate:** Every TypeScript ORM landing band, schema relation visualizer, query editor, and migration studio built with `uikit-prismadb` MUST ship with calm, tactile, GPU-composited motion on the first pass. Prismadb motion evokes architectural drafting clarity—foreign-key connectors tracing smoothly between model cards, stacked paper cards settling gently into focus, crisp tactile pill presses, sequential migration step fades, and snappy status badges—with zero layout thrash, automatic offscreen pausing, no-JS safety, and complete `prefers-reduced-motion` parity.

---

## 1. Timing Tokens & Empirically Calibrated Easing Physics

All five cubic-bezier curves are calibrated directly to studio drafting responsiveness:

| Motion Profile Slug | Duration Token | Cubic-Bezier Curve | Animated Properties | ORM & Studio Usage |
| :--- | :--- | :--- | :--- | :--- |
| `relation-edge-trace` | `--duration-trace` (`620ms`) | `--ease-out` (`cubic-bezier(0.16, 1, 0.3, 1)`) | `stroke-dashoffset`, `opacity` | `.pm-edge-trace` SVG foreign-key relation curves linking `Organization -> Workspace -> Invoice -> AuditEvent` |
| `card-soft-settle` | `360ms` / `--duration-slow` (`420ms`) | `--ease-settle` (`cubic-bezier(0.22, 1, 0.36, 1)`) | `transform: translate3d`, `opacity` | `.pm-card-settle`, `<ScrollReveal />` (`.pm-reveal`), `⌘K` palette dialog entrance, and stacked card reveals |
| `pill-crisp-press` | `--duration-fast` (`140ms`) | `--ease-snappy` (`cubic-bezier(0.32, 0.72, 0, 1)`) | `transform: scale(0.975)`, `background-color` | `.pm-btn-pill`, `.pm-btn-primary`, `.pm-btn-outline` tactile press & immediate hover edge shifts |
| `migration-step-fade` | `280ms` (`--duration-base` `240ms`) | `--ease-glide` (`cubic-bezier(0.2, 0.6, 0.3, 1)`) | `transform: translate3d(-6px -> 0)`, `opacity` | `.pm-step-fade` migration deploy steps, query output tab swaps (`Typed Output` / `SQL` / `Explain Plan`) |
| `badge-snap` | `180ms` | `--ease-spring` (`cubic-bezier(0.28, 0.84, 0.42, 1)`) | `transform: scale(0.9 -> 1.03 -> 1)`, `opacity` | `.pm-badge-snap` on `<StatusBadge />` (`Synced`, `Pool Active`, `Drift Detected`, `Failed`) |

---

## 2. Stagger Matrix & Choreography Rules

| Surface / Group | Stagger Interval | Max Total Delay | Implementation |
| :--- | :--- | :--- | :--- |
| **Schema Model Cards (4-column grid)** | `55ms` per column | `165ms` | `<ScrollReveal delayMs={(idx % 4) * 55}>` |
| **Three-Step Workflow (`Define`, `Migrate`, `Accelerate`)** | `70ms` per card | `140ms` | `<ScrollReveal delayMs={idx * 70}>` |
| **Migration Deploy Step Rows** | `45ms` per SQL statement | `225ms` | `.pm-step-fade` with inline `animationDelay` |
| **KPI Telemetry Strip (`Sparkline` tiles)** | `50ms` per metric card | `150ms` | `<ScrollReveal delayMs={idx * 50}>` |
| **Horizontal Overflow Carousels** | `0ms` on inner cards | `0ms` | Wrap only the **outer** `overflow-x-auto` track in `<ScrollReveal />` |

---

## 3. Compositor-Safe CSS Keyframes (`tokens.css`)

```css
@keyframes pmRelationEdgeTrace {
  from {
    stroke-dashoffset: 140;
    opacity: 0.35;
  }
  to {
    stroke-dashoffset: 0;
    opacity: 1;
  }
}

@keyframes pmCardSoftSettle {
  from {
    opacity: 0;
    transform: translate3d(0, 10px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes pmMigrationStepFade {
  from {
    opacity: 0;
    transform: translate3d(-6px, 0, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes pmBadgeSnap {
  0% {
    opacity: 0;
    transform: scale(0.9);
  }
  70% {
    opacity: 1;
    transform: scale(1.03);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes pmPulseDot {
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

@keyframes pmSkeletonPulse {
  0%,
  100% {
    opacity: 0.45;
  }
  50% {
    opacity: 0.85;
  }
}
```

---

## 4. Technical Safety Contracts

### A. No-JS & Progressive Reveal Visibility (`templates/ScrollReveal.tsx`)
1. **CSS Opt-In Only When JS Hydrates**: `tokens.css` hides `.pm-reveal` ONLY under `html.js-ready .pm-reveal`, and `@media (scripting: none)` explicitly locks `opacity: 1; transform: none;`. Server-rendered snapshots and JS-disabled browsers never suffer blank white voids.
2. **Immediate Mount Viewport Check**: On mount, `ScrollReveal` checks `el.getBoundingClientRect().top < window.innerHeight - 24` and marks above-the-fold or deep-linked cards visible immediately.
3. **Observer Fallback & Passive Scroll Guard**: Checks `typeof IntersectionObserver === "undefined"` on mount, disconnects the observer immediately after first reveal, and attaches a `{ passive: true }` scroll listener fallback so rapid scrolls never strand cards at `opacity: 0`.
4. **Outer-Track Carousel Rule**: Never wrap individual items inside a horizontal `overflow-x-auto` rail in `<ScrollReveal />`—wrap the outer rail container so right-edge cards never stall invisible.

### B. Offscreen Ambient Animation Pause (`[data-offscreen="true"]`)
Any studio panel hosting looping indicators (`.pm-pulse-dot` on active migrations or `.pm-skeleton` loaders) MUST toggle `data-offscreen="true"` when outside the viewport via `IntersectionObserver`. `tokens.css` pauses all ambient keyframes automatically:

```css
[data-offscreen="true"] .pm-pulse-dot,
[data-offscreen="true"] .pm-skeleton,
[data-offscreen="true"] .pm-edge-trace,
.pm-pulse-dot[data-offscreen="true"],
.pm-skeleton[data-offscreen="true"] {
  animation-play-state: paused !important;
}
```

### C. Reduced Motion (`prefers-reduced-motion: reduce`)
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` forces `opacity: 1 !important; transform: none !important; stroke-dashoffset: 0 !important; transition: none !important; animation: none !important;` across every `.pm-*` motion primitive and hover lift.
- **React (`ScrollReveal.tsx`)**: Immediately sets `visible = true` when `window.matchMedia("(prefers-reduced-motion: reduce)").matches` evaluates true, preserving crisp color and focus transitions with zero spatial movement.
