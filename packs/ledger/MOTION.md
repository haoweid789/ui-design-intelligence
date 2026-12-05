# MOTION.md — Ledger Silk Ribbon & Micro-Elevation Physics (v2.2.0)

**Mandate:** Motion in **Ledger — Fintech Studio** is crisp, financial-grade, and strictly **compositor-only** (`transform`, `opacity`, SVG `stroke-dashoffset`). Every landing page and dashboard built with `uikit-ledger` MUST wire authentic silk-ribbon dynamics, tactile chevron micro-slides, live SVG flow pulses, and deterministic scroll reveals out of the box—never sluggish `blur()` transitions, bouncy elastic springs, or janky layout-thrashing animations.

---

## 1. Timing, Easing & Keyframe Physics

| Motion Class / Keyframe | Duration | Easing Function | CSS Token / Class | Physical Behavior |
| :--- | :--- | :--- | :--- | :--- |
| **Fast Micro-Press** | `160ms` | `cubic-bezier(0.25, 1, 0.5, 1)` | `--duration-fast` / `--ease-snap` | Tab switches, filter chips, button active press |
| **Primary Hover & Chevron Slide** | `220ms–320ms` | `cubic-bezier(0.25, 1, 0.5, 1)` | `--duration-base` / `--ease-snap` / `.ld-arrow-cta` | Chevron glides `+3px` right; `.ld-twilight-card` lifts `-2px` (`translate3d`) |
| **Scroll & Card Reveal (`ldCardReveal`)** | `480ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `--duration-slow` / `--ease-bento` / `.ld-reveal`, `.ld-card-enter` | Crisp `translate3d(0, 12px, 0) → 0` upward settle with `opacity: 0 → 1` (zero blur) |
| **Dropdown & Command Palette Open** | `420ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `--ease-expo` | High-velocity exponential settle for `⌘K` palette, popovers & drawers |
| **FAQ & Disclosure Accordion** | `360ms` | `cubic-bezier(0.65, 0.05, 0.36, 1)` | `--ease-accordion` / `.ld-accordion-body` | Symmetric CSS `grid-template-rows: 0fr → 1fr` + `260ms` opacity fade |
| **SVG Payment Rail Flow (`ldDashFlow`)** | `1100ms` | `linear` (infinite) | `.ld-dash-flow` / `.ld-dash-flow` | Continuous `stroke-dashoffset: 0 → -24` pulse along payout connectors |
| **Radar Concentric Pulse (`ldPulseRing`)** | `3200ms` | `cubic-bezier(0.22, 1, 0.36, 1)` (infinite) | `.ld-pulse-ring` | Subtle `scale(1 → 1.03)` & `opacity(0.48 → 0.92)` breathing rings on `BentoFlowCard` |
| **Canvas Silk Ribbon** | `60fps` (`t += 0.012`) | Sinusoidal bezier phase drift | `templates/MeshHeroBackdrop.tsx` | Three overlapping diagonal bezier ribbons across 4 vertical color presets |

---

## 2. Mandatory Element-to-Motion Mapping

| UI Element | Required Motion Behavior | Implementation |
| :--- | :--- | :--- |
| **Hero Atmospheric Backdrop** | Sweeping diagonal bezier silk ribbons on `<canvas>` with bottom feather mask | `<MeshHeroBackdrop variant="home" \| "payments" \| "billing" \| "connect" />` |
| **Hero Headline & Primary CTA** | Above-the-fold immediate entrance (`ldCardReveal`, `0ms` / `80ms` delay) — never hidden waiting for scroll | `.ld-card-enter` or immediate mount viewport pass |
| **Primary & Quiet Secondary CTAs** | Rightward `+3px` chevron slide on hover (`220ms var(--ease-snap)`) | `.ld-arrow-cta` + `<CaretRight className="ld-chevron" />` |
| **Below-the-Fold Sections & Grids** | Staggered vertical settle (`+55ms` to `+80ms` per sibling card) | `<ScrollReveal delayMs={idx * 60}>` (`templates/ScrollReveal.tsx`) |
| **Horizontal Carousels / Logo Rails** | Entire outer `overflow-x-auto` track reveals together | `<ScrollReveal>` on the **outer track** only (never per off-screen card) |
| **Live DOM Bento Flow Cards** | Animated SVG payout connector (`ldDashFlow`) + concentric radar rings (`ldPulseRing`) | `<BentoFlowCard />` with automatic `[data-offscreen="true"]` pause |
| **Twilight Bento & Metric Cards** | Tactile `-2px` Y-lift on hover (`320ms var(--ease-snap)`) | `.ld-twilight-card` |
| **Split Pricing Cards** | Crisp elevation contrast + `.ld-arrow-cta` chevron glide on Standard & Custom CTAs | `<SplitPricingCards />` |
| **SDK Language Tabs & Copy Button** | Instant active pill switch (`160ms`) + `Copied` state confirmation (`2.5s`) | `<SdkCodeTabs />` |
| **Collapsible FAQs / Ledger Rows** | Zero-jump CSS Grid expansion without height measurement hacks | `.ld-accordion-body[data-open="true"]` |
| **Modals, Drawers & `⌘K` Palette** | `var(--ld-scrim)` fade + `--ease-expo` panel entrance + `Esc` focus restore | `LedgerAppShell` drawer & `APP_PATTERNS.md` (§2, §6) |
| **Tabular Revenue & Rate Counters** | Monospace `tabular-nums` alignment so digits never jump horizontally during live updates | `.ld-tabular` (`font-variant-numeric: tabular-nums`) |

---

## 3. Technical Contracts & Edge-Case Guards

### A. Bulletproof `ScrollReveal` Contract (Zero Stuck Invisible Elements)
Every implementation of `templates/ScrollReveal.tsx` MUST enforce all four guards:
1. **Reduced-Motion & Observer Fallback**: Check `typeof IntersectionObserver === "undefined"` and `window.matchMedia("(prefers-reduced-motion: reduce)").matches` before constructing an observer—if either is true, reveal immediately.
2. **Immediate Mount Viewport Check**: On mount, evaluate `el.getBoundingClientRect().top < window.innerHeight - 24`. If the element is already inside or above the viewport (e.g., anchor jump `#pricing`, browser scroll restoration, or short viewport), set `visible = true` immediately so nothing waits for a scroll event.
3. **Trigger-Once Observer Cleanup**: Observe with `{ rootMargin: "0px 0px -48px 0px", threshold: 0.12 }`. On `entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight`, reveal and immediately call `io.disconnect()`.
4. **Horizontal-Track Outer-Wrapper Rule**: NEVER wrap individual cards inside a horizontally scrolling container (`overflow-x-auto`) in `<ScrollReveal>`. Cards positioned past the right viewport edge will not intersect during vertical page scroll and would stay permanently invisible at `opacity: 0`. Always wrap the **outer track container** once.

### B. Offscreen Ambient Animation Pause (`[data-offscreen="true"]`)
Infinite ambient animations must never waste battery or GPU cycles when scrolled offscreen:
- **CSS Keyframe Pause**: `tokens.css` defines:
  ```css
  [data-offscreen="true"] .ld-dash-flow,
  [data-offscreen="true"] .ld-dash-flow,
  [data-offscreen="true"] .ld-pulse-ring {
    animation-play-state: paused;
  }
  ```
  `templates/BentoFlowCard.tsx` attaches an `IntersectionObserver` (`threshold: 0.05`) that toggles `data-offscreen="true"` whenever the card leaves the viewport.
- **Canvas & Background Tab Pause**: `templates/MeshHeroBackdrop.tsx` combines `IntersectionObserver` with `document.addEventListener("visibilitychange", ...)` so `requestAnimationFrame` halts automatically when the hero scrolls away or the browser tab is hidden.

### C. Ledger Signature Silk Ribbon Discipline (`MeshHeroBackdrop.tsx`)
- Cap backing-store resolution at `Math.min(window.devicePixelRatio || 1, 2)` to maintain crisp 60fps across high-DPI displays without overdraw.
- Apply bottom edge feathering (`[mask-image:linear-gradient(to_bottom,black_68%,transparent_100%)]`) so diagonal silk waves dissolve seamlessly into `var(--background)` without a hard rectangular seam.
- Always clean up `cancelAnimationFrame`, `io?.disconnect()`, `resize`, and `visibilitychange` listeners on unmount.

---

## 4. Accessibility (`prefers-reduced-motion` & No-JS Safety)

- **CSS Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Resets `.ld-reveal`, `.ld-dash-flow`, `.ld-dash-flow`, `.ld-card-enter`, and `.ld-pulse-ring` to `opacity: 1; transform: none; transition: none; animation: none;`, and disables hover elevation and chevron transitions.
- **JS Reduced Motion**: `MeshHeroBackdrop.tsx` paints a single crisp static ribbon frame (and redraws on resize) without scheduling `requestAnimationFrame`. `ScrollReveal.tsx` sets `visible = true` immediately on mount.
- **No-JS Resilience (`@media (scripting: none)`)**: Ensures `.ld-reveal` and `.ld-card-enter` render at `opacity: 1; transform: none;` when JavaScript is unavailable or fails before hydration.
