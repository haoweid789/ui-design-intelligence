# MOTION.md — Console Internal Ops Motion Specification (v2.2.0)

**Mandate:** Every internal-tools shell, SQL/API query workbench, CI build job matrix, and landing page built with `uikit-console` MUST implement brisk, tactile, zero-fluff operational motion. Console motion mirrors real engineering feedback—hairline grid panes settling cleanly, active SQL runs pulsing along a slim progress rail, selected table rows snapping their blue indicator bar into lock, inspector drawers opening laterally without bounce, and live CI runner dots breathing gently—while strictly honoring `prefers-reduced-motion: reduce`, offscreen pause, and no-JS visibility.

---

## 1. Empirically Calibrated Easing Curves & Durations

| Token | Value | Role |
| :--- | :--- | :--- |
| `--duration-fast` | `140ms` | Row hover wash, `.cn-row-snap` selection lock, pill press feedback, tab switches |
| `--duration-base` | `220ms` | `.cn-drawer-open` job log drawer & command palette entry, `.cn-panel-settle` pane mount |
| `--duration-slow` | `400ms` | Below-the-fold `<ScrollReveal />` section settle on marketing & docs pages |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary deceleration for scroll reveals, query pulses, and status dot fades |
| `--ease-decel` | `cubic-bezier(0.16, 1, 0.3, 1)` | High-velocity launch + crisp stop for lateral drawers and `⌘K` palette |
| `--ease-settle` | `cubic-bezier(0.24, 0.01, 0.36, 1)` | Architectural vertical settle for hairline inspector panes and build matrices |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Utilitarian button, tab, and row selection response with zero overshoot |

---

## 2. Registered Motion Profile & Keyframes

All 5 registered motion profiles (plus `.cn-skeleton` loading shimmer) are declared in `tokens.css` and bridged into `tokens/tailwind.css`:

| Profile Slug | CSS Class & Keyframe | Duration & Curve | Compositor Behavior |
| :--- | :--- | :--- | :--- |
| `grid-panel-settle` | `.cn-panel-settle` (`@keyframes cnGridPanelSettle`) | `260ms var(--ease-settle) both` | Hairline pane entrance (`translate3d(0, 8px, 0)` → `0`, `opacity: 0` → `1`) |
| `query-run-pulse` | `.cn-query-pulse` (`@keyframes cnQueryRunPulse`) | `1300ms var(--ease-out) infinite` | Slim decisive-blue execution bar sweeping from `left center` (`scaleX(0.32 ↔ 1)`, `opacity: 0.38 ↔ 1`) during active SQL/API runs |
| `row-select-snap` | `.cn-row-snap` (`@keyframes cnRowSelectSnap`) | `160ms var(--ease-snappy) both` | Crisp `2px` vertical accent lock bar snapping onto selected result/pipeline rows (`scaleY(0.35)` → `1`, `opacity: 0.35` → `1`) |
| `drawer-crisp-open` | `.cn-drawer-open` (`@keyframes cnDrawerCrispOpen`) | `220ms var(--ease-decel) both` | Lateral job log drawer, row inspector, and command palette opening (`translate3d(12px, 0, 0)` → `0`, `opacity: 0` → `1`) |
| `status-dot-fade` | `.cn-status-dot` (`@keyframes cnStatusDotFade`) | `1800ms var(--ease-out) infinite` | Calm opacity/scale breath (`opacity: 1 ↔ 0.32`, `scale(1 ↔ 0.86)`) on active `running` CI jobs and live database connections |
| *(Loading)* | `.cn-skeleton` (`@keyframes cnSkeletonPulse`) | `1500ms ease-in-out infinite` | Restrained opacity shimmer (`0.46 ↔ 0.84`) for loading SQL rows and build matrix lines |

---

## 3. Stagger Matrix & Scroll Reveal Choreography

| Surface Pattern | Stagger Budget | Implementation Rule |
| :--- | :--- | :--- |
| **Above-the-Fold Hero & Primary Shell** | `0ms` (instant render) | Never gate above-the-fold headlines, top chrome, or workbench shells behind `opacity: 0`. |
| **Below-the-Fold Landing Bands** | `0ms` – `70ms` | Wrap sections in `<ScrollReveal delayMs={0..70}>` (`templates/ScrollReveal.tsx`). |
| **KPI & Feature Grid Panes** | `45ms` per sibling (cap `225ms`) | Pass `delayMs={Math.min(idx * 45, 225)}` to `<ScrollReveal>`. |
| **Query Tab / Result Swaps** | `0ms` instant swap + `160ms` `.cn-row-snap` | Avoid sluggish fade-outs when switching operational tabs; prioritize immediate data legibility. |
| **Horizontal Overflow Tables (`overflow-x-auto`)** | Single outer reveal | NEVER wrap individual off-screen horizontally scrolled cells in `<ScrollReveal>`; wrap the outer pane once. |

---

## 4. Safety & Performance Contracts

### A. Offscreen Ambient Pause (`[data-offscreen="true"]`)
Every repeating ambient animation (`.cn-query-pulse`, `.cn-status-dot`, `.cn-skeleton`) MUST pause whenever its enclosing panel scrolls out of view so background workbenches consume zero unnecessary compositor frames:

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

`tokens.css` pauses all matching keyframes immediately via `[data-offscreen="true"] .cn-query-pulse, [data-offscreen="true"] .cn-status-dot, [data-offscreen="true"] .cn-skeleton { animation-play-state: paused !important; }`.

### B. No-JS Visibility & Hydration Safety
1. `.cn-reveal` remains at `opacity: 1; transform: none` unless `ScrollReveal.tsx` attaches `html.js-ready` on client hydration.
2. `@media (scripting: none)` explicitly pins `.cn-reveal` to `opacity: 1; transform: none`.
3. On mount, `ScrollReveal.tsx` checks `el.getBoundingClientRect().top < window.innerHeight - 24` immediately and disconnects its observer after a single trigger—guaranteeing zero stuck invisible nodes.

### C. Reduced-Motion Enforcement (`prefers-reduced-motion: reduce`)
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` forces `opacity: 1 !important`, `transform: none !important`, `transition: none !important`, and `animation: none !important` across every Console animation class and button transition.
- **React (`ScrollReveal.tsx`)**: Checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` synchronously on mount and marks elements visible immediately without registering an `IntersectionObserver`.
