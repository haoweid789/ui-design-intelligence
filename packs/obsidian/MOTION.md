# MOTION.md — Obsidian Precision Motion Specification (v2.2.0)

**Mandate:** Every page, workspace shell, command palette, and editorial grid built with `uikit-obsidian` MUST ship with machined, latency-free motion wired out of the box. Obsidian motion is quiet, crisp, and strictly **compositor-only** (`transform`, `opacity`, `background-color`)—zero sluggish `blur()` scroll reveals and zero decorative bounce.

---

## 1. Timing & Easing Physics

| Motion Token / Keyframe | Duration | Easing Curve | Purpose & Target Surface |
| :--- | :--- | :--- | :--- |
| `--duration-fast` / `.ob-row-hover` | `140ms` | `ease` | Step issue rows & nav items one luminance rung (`var(--surface)` -> `var(--secondary)`) |
| `.ob-cta-primary` | `140ms` | `var(--ease-snap)` (`cubic-bezier(0.25, 1, 0.5, 1)`) | Crisp indigo hover shift without overshoot |
| `.ob-arrow-cta` (`+3px` chevron) | `200ms` | `var(--ease-snap)` (`cubic-bezier(0.25, 1, 0.5, 1)`) | Editorial story links & hero text CTAs slide right chevron `+3px` |
| `@keyframes obCmdkPop` (`.ob-cmdk-pop`) | `160ms` | `var(--ease-expo)` (`cubic-bezier(0.16, 1, 0.3, 1)`) | `⌘K` command palette & modal pop-in (`translateY(-6px) scale(0.97)` -> `1`) |
| `--duration-base` | `220ms` | `var(--ease-out)` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Switch thumb slides, tab underline shifts, drawer transitions |
| `@keyframes obReveal` (`.ob-reveal`) | `420ms` | `var(--ease-out)` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Compositor-only below-the-fold settle (`translateY(10px)` + `opacity: 0 -> 1`) |
| `@keyframes obBeamSweep` (`.ob-beam::after`) | `3200ms` | `var(--ease-out)` `infinite` | Ambient `1px` silver-indigo hairline beam gliding along focal dividers |
| `@keyframes obSkeletonShimmer` (`.ob-skeleton`) | `1600ms` | `ease-in-out infinite` | Subtle opacity pulse (`0.45 <-> 0.85`) for loading issue rows |

---

## 2. Mandatory Element-to-Motion Mapping

| UI Element | Required Motion Behavior | Implementation |
| :--- | :--- | :--- |
| **Above-the-Fold Hero & 3-Pane Frame** | Instant render on initial paint (zero blocking opacity gates) | Render hero H1 and primary workspace stage directly; reserve `<ScrollReveal>` for below-the-fold bands |
| **Below-the-Fold Sections & Headings** | Crisp `10px -> 0` vertical settle (`obReveal`, zero blur) | `<ScrollReveal delayMs={0..80}>` (`templates/ScrollReveal.tsx`) |
| **Editorial Grid & Feature Card Siblings** | Clean staggered reveal (`55ms`–`75ms` increments) | `<ScrollReveal delayMs={idx * 65}>` |
| **Horizontal Scroll Tracks (`overflow-x-auto`)** | Entire outer track reveals once together | Wrap the **outer track container** in `<ScrollReveal>` (never per off-screen right card) |
| **`⌘K` Command Palette & Modals** | `160ms` expo-out scale-in on open + instant `Esc` dismissal | `.ob-cmdk-pop` on dialog panel (`templates/CommandPalette.tsx`) |
| **Focal Section Dividers / Stage Tops** | Subtle sweeping `1px` hairline beam | `.ob-beam` with `[data-offscreen="true"]` ambient pause observer |
| **Editorial Story & Hero Links** | Chevron translates `+3px` right on hover | `.ob-arrow-cta` + `.ob-chevron` (`templates/CustomerEditorialGrid.tsx`) |
| **Editorial Stage Hover** | Gentle `scale(1.015)` over `300ms` (`var(--ease-snap)`) | `group-hover:scale-[1.015]` on `16:9` card wrapper |
| **Issue Queue & Nav Rows** | Instant `140ms` surface-ladder highlight | `.ob-row-hover` / `transition-colors` stepping `var(--surface)` -> `var(--secondary)` |
| **Yearly Billing Switch (`PricingColumns`)** | Smooth thumb translation + accent fill transition | `transition-colors` track + `transition-transform` thumb (`translate-x-0.5` <-> `translate-x-3.5`) |
| **Loading Queue Skeletons** | Quiet opacity pulse matching `40px` row geometry | `.ob-skeleton` (`@keyframes obSkeletonShimmer`) |

---

## 3. Technical Contracts & Edge-Case Guards

### A. `ScrollReveal` Contract (Zero Stuck Invisible Elements)
`templates/ScrollReveal.tsx` enforces four non-negotiable safety invariants:
1. **Progressive Enhancement (`html.js-ready` + `@media (scripting: none)`)**: Content defaults to `opacity: 1` if JavaScript or CSS animations fail to load. Only after `ScrollReveal` hydrates (`document.documentElement.classList.add("js-ready")`) do unrevealed below-the-fold elements start at `opacity: 0; transform: translateY(10px)`.
2. **Immediate Mount Viewport Check**: Immediately on mount, inspect `el.getBoundingClientRect().top < window.innerHeight - 24`. If already inside or above the viewport (e.g., hash anchor deep-link or mid-page reload), set `visible = true` synchronously without waiting for scroll events.
3. **IntersectionObserver Fallback & Trigger-Once Cleanup**: If `typeof IntersectionObserver === "undefined"`, reveal immediately. Otherwise observe with `{ threshold: 0.08, rootMargin: "0px 0px -24px 0px" }`, reveal when `entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight`, and call `io.disconnect()` immediately once shown.
4. **Horizontal-Track Outer-Wrapper Rule**: NEVER wrap individual cards positioned inside an `overflow-x-auto` carousel or horizontal board column in `<ScrollReveal>`. Cards overflowing past the right edge of the viewport never intersect vertical scroll thresholds and would remain stuck at `opacity: 0`. Always wrap the **outer horizontal track** in a single `<ScrollReveal>`.

### B. Offscreen Ambient Pause Contract (`[data-offscreen="true"]`)
Ambient infinite animations (`.ob-beam::after` and `.ob-skeleton`) MUST pause whenever their container leaves the viewport so offscreen sections consume zero GPU frames:

```tsx
useEffect(() => {
  const el = containerRef.current;
  if (!el || typeof IntersectionObserver === "undefined") return;
  const io = new IntersectionObserver(
    ([entry]) => el.setAttribute("data-offscreen", entry.isIntersecting ? "false" : "true"),
    { threshold: 0 }
  );
  io.observe(el);
  return () => io.disconnect();
}, []);
```

In `tokens.css`, `[data-offscreen="true"] .ob-beam::after` and `[data-offscreen="true"] .ob-skeleton` immediately apply `animation-play-state: paused`.

### C. Obsidian Signature Motion Details
- **Zero Blur Lag**: Unlike dreamy consumer templates, Obsidian explicitly forbids `filter: blur(...)` inside scroll or modal keyframes so dense `13px` Inter typography stays razor-sharp on every frame.
- **Command Palette Pop (`.ob-cmdk-pop`)**: Opens from `translateY(-6px) scale(0.97)` to `translateY(0) scale(1)` in `160ms` using `--ease-expo` so `⌘K` feels hardware-instant.
- **Hairline Beam (`.ob-beam`)**: Sweeps a `38%`-wide `1px` `var(--ob-highlight)` glint across a panel's top hairline every `3.2s`, pausing offscreen and disabling completely under reduced motion.

---

## 4. Accessibility (`prefers-reduced-motion: reduce`)

Both CSS and React hooks MUST honor user motion preferences:
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` forces `.ob-reveal` to `opacity: 1; transform: none; animation: none; transition: none;`, disables `.ob-cmdk-pop`, `.ob-beam::after`, and `.ob-skeleton` animations, and strips hover transition durations from `.ob-arrow-cta`, `.ob-cta-primary`, and `.ob-row-hover`.
- **React (`ScrollReveal.tsx`)**: Checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` on mount and immediately sets `visible = true` before creating any `IntersectionObserver`.
