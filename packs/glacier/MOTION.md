# MOTION.md — Glacier Data Cloud Motion Specification (v2.2.0)

**Mandate:** Every enterprise data warehouse console, SQL worksheet workbench, compute governance table, and landing page built with `uikit-glacier` MUST implement crisp, disciplined, compositor-only motion. Glacier motion communicates real compute state—warehouse credit meters filling proportionally from zero, alternating cool ice-grey bands rising calmly into view, SQL worksheet tabs snapping sharply into lock, schema and cost inspector rows fading cleanly from the left margin, and decisive sky-blue pill actions lifting smoothly on hover—while strictly honoring `prefers-reduced-motion: reduce`, offscreen pause, and no-JS visibility.

---

## 1. Empirically Calibrated Easing Curves & Durations

| Token | Value | Role |
| :--- | :--- | :--- |
| `--duration-fast` | `160ms` | `.gl-tab-snap` worksheet & output tab lock, row hover wash, `.gl-pill-lift` press response |
| `--duration-base` | `240ms` | `.gl-row-fade` schema/warehouse detail entrance, command palette & mobile drawer reveal |
| `--duration-slow` | `420ms` | `.gl-band-rise` / `.gl-reveal` below-the-fold band arrival |
| `--duration-meter` | `540ms` | `.gl-meter-fill` warehouse credit & TB storage capacity bar fill |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary smooth deceleration for band arrivals, credit meter fills, and ambient pulses |
| `--ease-decel` | `cubic-bezier(0.16, 1, 0.3, 1)` | Brisk launch with settled stop for lateral row details and modal dialogs |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Tight tactile snap for SQL tabs, pill hover lifts, and segmented switches |

---

## 2. Registered Motion Profile & Keyframes

All 5 registered motion profiles (plus `.gl-status-pulse` active warehouse beacon and `.gl-skeleton` shimmer) are declared in `tokens.css` and bridged into `tokens/tailwind.css`:

| Profile Slug | CSS Class & Keyframe | Duration & Curve | Compositor Behavior |
| :--- | :--- | :--- | :--- |
| `credit-meter-fill` | `.gl-meter-fill` (`@keyframes glCreditMeterFill`) | `540ms var(--ease-out) both` | Horizontal compute credit & TB storage bar reveal anchored at `left center` (`scaleX(0)` → `scaleX(1)`) |
| `band-cool-rise` | `.gl-band-rise` / `.gl-reveal` (`@keyframes glBandCoolRise`) | `420ms var(--ease-out) both` | Calm vertical chapter rise for alternating white & cool ice-grey bands (`translate3d(0, 14px, 0)` → `0`, `opacity: 0` → `1`) |
| `query-tab-snap` | `.gl-tab-snap` (`@keyframes glQueryTabSnap`) | `160ms var(--ease-snappy) both` | Crisp sky-blue active bar snapping under selected SQL worksheet tabs & output filters (`scaleX(0.45)` → `1`, `opacity: 0.4` → `1`) |
| `schema-row-fade` | `.gl-row-fade` (`@keyframes glSchemaRowFade`) | `200ms var(--ease-decel) both` | Lateral arrival for warehouse cost rows, database schema columns, and inspector detail cards (`translate3d(-6px, 0, 0)` → `0`, `opacity: 0` → `1`) |
| `pill-hover-lift` | `.gl-pill-lift` (`@keyframes glPillHoverLift` + `:hover`) | `180ms var(--ease-snappy)` | Restrained upward lift (`translate3d(0, -1.5px, 0)`) and soft sky-slate elevation on decisive uppercase pill CTAs |
| *(Active Beacon)* | `.gl-status-pulse` (`@keyframes glStatusPulse`) | `1900ms var(--ease-out) infinite` | Calm opacity/scale breath (`opacity: 1 ↔ 0.34`, `scale(1 ↔ 0.86)`) on live running virtual warehouses and executing SQL queries |
| *(Loading)* | `.gl-skeleton` (`@keyframes glSkeletonPulse`) | `1500ms ease-in-out infinite` | Low-glare opacity shimmer (`0.48 ↔ 0.85`) for loading SQL result rows and compute meter placeholders |

---

## 3. Stagger Matrix & Scroll Reveal Choreography

| Surface Pattern | Stagger Budget | Implementation Rule |
| :--- | :--- | :--- |
| **Above-the-Fold Hero & Primary Control Plane** | `0ms` (instant render) | Never gate hero two-tone headlines, topbar chrome, or primary warehouse shells behind `opacity: 0`. |
| **Below-the-Fold Alternating Chapter Bands** | `0ms` – `60ms` | Wrap each chapter in `<ScrollReveal delayMs={0..60}>` (`templates/ScrollReveal.tsx`). |
| **3-Column Capability / Stat / Pricing Grids** | `50ms` per sibling (cap `200ms`) | Pass `delayMs={Math.min(idx * 50, 200)}` to `<ScrollReveal>`. |
| **Warehouse Compute Meters** | `40ms` per row (cap `240ms`) | Pass inline CSS variable `--gl-delay` onto `.gl-meter-fill` so fleet bars cascade smoothly without layout reflow. |
| **Horizontal Overflow Tables (`overflow-x-auto`)** | Single outer reveal | NEVER wrap individual off-screen horizontally scrolled cells in `<ScrollReveal>`; wrap the outer card once. |

---

## 4. Safety & Performance Contracts

### A. Offscreen Ambient Pause (`[data-offscreen="true"]`)
Every repeating ambient animation (`.gl-status-pulse`, `.gl-skeleton`) MUST pause automatically whenever its enclosing panel scrolls out of view:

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

`tokens.css` pauses matching keyframes immediately via `[data-offscreen="true"] .gl-status-pulse, [data-offscreen="true"] .gl-skeleton { animation-play-state: paused !important; }`.

### B. No-JS Visibility & Hydration Safety
1. `.gl-reveal` renders at full `opacity: 1; transform: none` unless `ScrollReveal.tsx` adds `html.js-ready` during client hydration.
2. `@media (scripting: none)` explicitly pins `.gl-reveal` and `.gl-band-rise` to `opacity: 1; transform: none`.
3. On mount, `ScrollReveal.tsx` checks `el.getBoundingClientRect().top < window.innerHeight - 24` immediately and disconnects its `IntersectionObserver` after a single reveal—guaranteeing zero stuck invisible nodes.

### C. Reduced-Motion Enforcement (`prefers-reduced-motion: reduce`)
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` forces `opacity: 1 !important`, `transform: none !important`, `transition: none !important`, and `animation: none !important` across every Glacier animation class, pill hover lift, and meter transition.
- **React (`ScrollReveal.tsx`)**: Reads `window.matchMedia("(prefers-reduced-motion: reduce)").matches` synchronously on mount and marks content visible immediately without attaching an observer.
