# MOTION.md — Orchestra Agent Graph Motion Specification (v2.2.0)

**Mandate:** Every orchestration shell, trace waterfall, tool connector matrix, and marketing landing page built with `uikit-orchestra` MUST implement crisp, purposeful telemetry motion configured out of the box. Orchestra motion reflects live graph execution—data packets traversing edges, latency bars expanding from origin, active nodes pulsing gently in emerald, inspector drawers sliding into place, and streaming log lines appending cleanly—strictly respecting `prefers-reduced-motion: reduce`, offscreen pause, and no-JS visibility.

---

## 1. Easing Curves & Duration Tokens

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--duration-fast` | `140ms` | Row hover highlights, connector bind/unbind, span tree expand/collapse |
| `--duration-base` | `220ms` | Inspector drawer crisp slide, command palette open, live log append |
| `--duration-slow` | `420ms` | Below-the-fold scroll reveal settle across landing sections |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Precision deceleration for scroll reveals, node pulse fade, log appends |
| `--ease-decel` | `cubic-bezier(0.16, 1, 0.3, 1)` | Crisp high-velocity launch for span bar expansion and drawer slides |
| `--ease-glide` | `cubic-bezier(0.25, 1, 0.5, 1)` | Tactile button press recovery and active tab settle |
| `--ease-snappy` | `cubic-bezier(0.32, 0.72, 0, 1)` | Control-room hover state transitions and filter switching |

---

## 2. Registered Motion Profile & Keyframes

All 5 registered motion profiles (plus `.oc-skeleton` loading shimmer) are defined in `tokens.css` and bridged into `tokens/tailwind.css`:

| Profile Slug | CSS Class & Keyframe | Duration & Curve | Compositor Transform / Behavior |
| :--- | :--- | :--- | :--- |
| `trace-edge-flow` | `.oc-trace-edge` (`@keyframes ocTraceEdgeFlow`) | `1600ms steps(16, end) infinite` | Stepped SVG dash packet (`stroke-dasharray: 4 4`, `stroke-dashoffset: 32 -> 0`) streaming along active router-to-tool edges |
| `span-bar-expand` | `.oc-span-bar` (`@keyframes ocSpanBarExpand`) | `320ms var(--ease-decel) both` | Horizontal waterfall bar expansion from `transform-origin: left center` (`scaleX(0.08 -> 1)`, `opacity: 0.35 -> 1`) |
| `node-ring-pulse` | `.oc-node-ring` (`@keyframes ocNodeRingPulse`) | `1800ms var(--ease-out) infinite` | Live emerald ring pulse (`scale(1 -> 1.9)`, `opacity: 0.72 -> 0`) on active executing nodes & `StatusBadge` (`running`) |
| `drawer-crisp-slide` | `.oc-drawer-slide` (`@keyframes ocDrawerCrispSlide`) | `220ms var(--ease-decel) both` | Lateral inspector drawer & command palette settle (`translate3d(14px, 0, 0)` -> `0`, `opacity: 0 -> 1`) |
| `log-line-append` | `.oc-log-line` (`@keyframes ocLogLineAppend`) | `180ms var(--ease-out) both` | Streaming trace event line entry (`translate3d(0, 6px, 0)` -> `0`, `opacity: 0 -> 1`) |
| *(Loading)* | `.oc-skeleton` (`@keyframes ocSkeletonPulse`) | `1500ms ease-in-out infinite` | Calm opacity pulse (`0.42 <-> 0.82`) for loading trace waterfall rows |

---

## 3. Stagger Matrix & Scroll Reveal Choreography

| Surface Pattern | Recommended Stagger | Implementation Rule |
| :--- | :--- | :--- |
| **Above-the-Fold Hero & Live Graph Deck** | `0ms` (instant paint) | Never wrap hero H1 or primary workbench shell in an opacity-0 gate; render immediately on first paint. |
| **Below-the-Fold Landing Bands** | `0ms` – `80ms` | Wrap sections in `<ScrollReveal delayMs={0..80}>` (`templates/ScrollReveal.tsx`). |
| **Connector Matrix / Feature Cards** | `55ms` per sibling (cap at `275ms`) | Pass `delayMs={Math.min(idx * 55, 275)}` to `<ScrollReveal>`. |
| **Waterfall Span Bars** | `35ms` per depth level | Apply incremental `animationDelay` on `.oc-span-bar` when switching active traces. |
| **Horizontal Scroll Tracks (`overflow-x-auto`)** | Single reveal on outer track | NEVER wrap individual off-screen right-edge cards inside `<ScrollReveal>`; wrap the outer track container once. |

---

## 4. Technical Safety Contracts

### A. Offscreen Ambient Pause (`[data-offscreen="true"]`)
Every repeating ambient animation (`.oc-trace-edge`, `.oc-node-ring`, `.oc-skeleton`) MUST pause when its parent section leaves the viewport so offscreen decks consume zero GPU frames:

```tsx
useEffect(() => {
  const el = sectionRef.current;
  if (!el || typeof IntersectionObserver === "undefined") return;
  const io = new IntersectionObserver(
    ([entry]) => el.setAttribute("data-offscreen", entry.isIntersecting ? "false" : "true"),
    { threshold: 0 }
  );
  io.observe(el);
  return () => io.disconnect();
}, []);
```

In `tokens.css`, `[data-offscreen="true"] .oc-trace-edge`, `[data-offscreen="true"] .oc-node-ring`, and `[data-offscreen="true"] .oc-skeleton` immediately enforce `animation-play-state: paused !important`.

### B. No-JS & Progressive Reveal Visibility
1. `.oc-reveal` defaults to `opacity: 1; transform: none` unless `html.js-ready` is set on hydration by `ScrollReveal.tsx`.
2. `@media (scripting: none)` explicitly pins `.oc-reveal` to `opacity: 1; transform: none`.
3. On mount, `ScrollReveal.tsx` immediately checks `el.getBoundingClientRect().top < window.innerHeight - 24` and falls back immediately if `IntersectionObserver` is unavailable—preventing stuck invisible sections on deep links or fast reloads.

### C. Reduced-Motion Compliance (`prefers-reduced-motion: reduce`)
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` forces `opacity: 1 !important`, `transform: none !important`, `transition: none !important`, and `animation: none !important` across `.oc-reveal`, `.oc-trace-edge`, `.oc-span-bar`, `.oc-node-ring`, `.oc-drawer-slide`, `.oc-log-line`, `.oc-skeleton`, and button/row transitions.
- **React (`ScrollReveal.tsx`)**: Reads `window.matchMedia("(prefers-reduced-motion: reduce)").matches` synchronously on mount and sets `visible = true` before attaching any observer.
