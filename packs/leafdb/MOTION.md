# MOTION.md — Leafdb Document Database Motion Specification (v2.2.0)

**Mandate:** Every document database studio, aggregation pipeline builder, sharded cluster topology grid, and marketing landing page authored with `uikit-leafdb` MUST implement purposeful, compositor-only motion rooted in live database behavior—spring-leaf flow rails gliding across active aggregation pipelines, calm heartbeat pulses on primary replica nodes, crisp vertical expansion of nested JSON document subtrees, calibrated shard storage gauges settling into exact telemetry ratios, and smooth lateral inspector drawers—while strictly enforcing `prefers-reduced-motion: reduce`, offscreen pause, and no-JS visibility.

---

## 1. Empirically Calibrated Easing Curves & Durations

| Token | Value | Role |
| :--- | :--- | :--- |
| `--duration-fast` | `150ms` | Pill CTA hover/press feedback, document row highlight, tab switching |
| `--duration-base` | `240ms` | `.lf-drawer-slide` node inspector & command palette entry, `.lf-doc-expand` subtree toggle |
| `--duration-slow` | `420ms` | `.lf-shard-bar` storage gauge calibration and `<ScrollReveal />` band settle |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary deceleration for scroll reveals, pipeline flow beams, and leaf pulses |
| `--ease-decel` | `cubic-bezier(0.16, 1, 0.3, 1)` | High-velocity launch with clean landing for lateral drawers and JSON tree reveals |
| `--ease-settle` | `cubic-bezier(0.24, 0.01, 0.36, 1)` | Measured telemetry settle for shard storage and memory allocation gauges |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Immediate utilitarian button press and filter pill transitions without overshoot |

---

## 2. Registered Motion Profile & Compositor Keyframes

All 5 registered motion profiles (plus `.lf-skeleton` loading shimmer) are declared in `tokens.css` and exposed in `tokens/tailwind.css`:

| Profile Slug | CSS Class & Keyframe | Duration & Curve | Compositor Behavior |
| :--- | :--- | :--- | :--- |
| `stage-pipe-flow` | `.lf-pipe-flow` (`@keyframes lfStagePipeFlow`) | `1400ms var(--ease-out) infinite` | Spring-leaf (`--accent`) execution beam sweeping from `left center` (`scaleX(0.28 ↔ 1)`, `opacity: 0.4 ↔ 1`) along the aggregation pipeline connector rail during execution |
| `leaf-pulse-glow` | `.lf-leaf-pulse` (`@keyframes lfLeafPulseGlow`) | `2000ms var(--ease-out) infinite` | Calm opacity & scale heartbeat (`opacity: 1 ↔ 0.36`, `scale(1 ↔ 0.84)`) on live primary replica dots, active vector index builds, and rebalancing nodes |
| `doc-tree-expand` | `.lf-doc-expand` (`@keyframes lfDocTreeExpand`) | `200ms var(--ease-decel) both` | Crisp downward compositor reveal (`translate3d(0, -4px, 0)` → `0`, `opacity: 0` → `1`) when expanding nested JSON document objects or toggling aggregation stage cards |
| `shard-bar-calibrate` | `.lf-shard-bar` (`@keyframes lfShardBarCalibrate`) | `380ms var(--ease-settle) both` | Horizontal storage & memory bar calibration from `left center` (`scaleX(0.18)` → `1`, `opacity: 0.55` → `1`) when mounting or rebalancing shard tiles |
| `drawer-smooth-slide` | `.lf-drawer-slide` (`@keyframes lfDrawerSmoothSlide`) | `240ms var(--ease-decel) both` | Lateral slide entrance (`translate3d(14px, 0, 0)` → `0`, `opacity: 0` → `1`) for Node Inspector Drawers, document detail sidebars, and the `⌘K` Command Palette |
| *(Loading)* | `.lf-skeleton` (`@keyframes lfSkeletonPulse`) | `1500ms ease-in-out infinite` | Restrained opacity pulse (`0.42 ↔ 0.82`) for loading JSON document rows and shard metric blocks |

---

## 3. Stagger Matrix & Scroll Reveal Choreography

| Surface Pattern | Stagger Budget | Implementation Rule |
| :--- | :--- | :--- |
| **Above-the-Fold Hero & Studio Shell** | `0ms` (instant render) | Never gate above-the-fold `Instrument Serif` hero headlines, top chrome, or primary studio shells behind `opacity: 0`. |
| **Below-the-Fold Marketing & Docs Bands** | `0ms` – `70ms` | Wrap sections in `<ScrollReveal delayMs={0..70}>` (`templates/ScrollReveal.tsx`). |
| **Shard Topology & Pricing Tier Grids** | `50ms` per sibling (cap `250ms`) | Pass `delayMs={Math.min(idx * 50, 250)}` to `<ScrollReveal>`. |
| **Pipeline Stage & Document Tab Swaps** | `0ms` swap + `200ms` `.lf-doc-expand` | Keep output tab transitions crisp (`Documents` / `Raw JSON` / `Explain Stats`) without fade-out dead time. |
| **Horizontal Overflow Tables (`overflow-x-auto`)** | Single outer reveal | NEVER wrap individual off-screen horizontally scrolled cells in `<ScrollReveal>`; wrap the enclosing container once. |

---

## 4. Safety, Offscreen Pause & No-JS Contracts

### A. Offscreen Ambient Pause (`[data-offscreen="true"]`)
Every repeating ambient animation (`.lf-pipe-flow`, `.lf-leaf-pulse`, `.lf-skeleton`) MUST pause automatically whenever its enclosing panel scrolls out of the viewport so inactive database panels waste zero GPU cycles:

```tsx
useEffect(() => {
  const el = panelRef.current;
  if (!el || typeof IntersectionObserver === "undefined") return;
  const io = new IntersectionObserver(
    ([entry]) => el.setAttribute("data-offscreen", entry.isIntersecting ? "false" : "true"),
    { threshold: 0 }
  );
  io.observe(el);
  return () => io.disconnect();
}, []);
```

`tokens.css` immediately pauses matching keyframes via `[data-offscreen="true"] .lf-pipe-flow, [data-offscreen="true"] .lf-leaf-pulse, [data-offscreen="true"] .lf-skeleton { animation-play-state: paused !important; }`.

### B. No-JS Visibility & Hydration Safety
1. `.lf-reveal` defaults to `opacity: 1; transform: none` unless `ScrollReveal.tsx` attaches `html.js-ready` during hydration.
2. `@media (scripting: none)` explicitly guarantees `.lf-reveal` stays at `opacity: 1; transform: none`.
3. On mount, `ScrollReveal.tsx` runs a synchronous `el.getBoundingClientRect().top < window.innerHeight - 24` check and disconnects its observer after firing once—guaranteeing zero stuck invisible blocks.

### C. Reduced-Motion Enforcement (`prefers-reduced-motion: reduce`)
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` forces `opacity: 1 !important`, `transform: none !important`, `transition: none !important`, and `animation: none !important` across every Leafdb keyframe, scroll reveal, and pill transition.
- **React (`ScrollReveal.tsx`)**: Reads `window.matchMedia("(prefers-reduced-motion: reduce)").matches` synchronously on mount and marks the subtree visible immediately without constructing an observer.
