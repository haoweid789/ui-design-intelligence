# MOTION.md — Skylight — Conversational AI Motion Choreography (v2.2.0)

**Mandate:** Every conversational assistant, hero prompt lobby, persona directory, and citation drawer built with `uikit-skylight` MUST ship with calm, responsive, GPU-composited motion on the first pass. Skylight motion feels weightless and attentive—gentle sky halo drift, crisp chat bubble pop-ins, focused composer elevation, light persona card lifts, and quiet streaming dot pulses—while strictly honoring `prefers-reduced-motion`, pausing offscreen loops, and remaining fully visible when JavaScript is disabled.

---

## 1. Timing & Easing Physics

Empirically calibrated from production AI front-door and assistant audits:

| Motion Primitive | Duration / Token | Easing Function | Compositor Properties | Conversational Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Bubble Pop-In & Reveal** | `240ms`–`420ms` (`--duration-base` / `--duration-slow`) | `--ease-sky` (`cubic-bezier(0.16, 1, 0.3, 1)`) | `transform: translate3d`, `scale`, `opacity` | `.sk-bubble-in` incoming messages, `<ScrollReveal />` sections, persona card hover lift |
| **Composer Focus Expand** | `240ms` (`--duration-base`) | `--ease-out` (`cubic-bezier(0.22, 1, 0.36, 1)`) | `transform: translate3d`, `scale`, `box-shadow` | `.sk-glass-composer:focus-within` soft upward focus settle & frosted glass pill hover |
| **Chip & Border Snap** | `150ms` (`--duration-fast`) | `--ease-snap` (`cubic-bezier(0.4, 0, 0.2, 1)`) | `opacity`, `border-color`, `background-color` | `Deep Reason` / `Web Search` toggles, sidebar active state, send button press |
| **Stream Dot Pulse** | `1200ms` | `--ease-snap` (`cubic-bezier(0.4, 0, 0.2, 1)`) | `transform: scale`, `opacity` | `.sk-stream-dot` three-dot reasoning & token generation indicator (`160ms` stagger) |
| **Sky Halo Drift** | `14000ms` | `--ease-snap` (`alternate infinite`) | `transform: translate3d`, `scale`, `opacity` | `.sk-sky-halo-orb` ultra-slow atmospheric cloud drift behind hero composer |

---

## 2. Five Signature Motion Slugs & Stagger Matrix

| Motion Slug (`meta.json`) | Target Element | Choreography & Stagger Rule |
| :--- | :--- | :--- |
| **`sky-halo-drift`** | `.sk-sky-halo-orb` hero azure cloud wash | Gentle `14s` alternating drift (`translate3d(-1.5%, 0, 0)` → `translate3d(1.5%, 6px, 0) scale(1.03)`). Always wrapped in an observer container setting `[data-offscreen="true"]` when scrolled out of view. |
| **`bubble-pop-in`** | `.sk-bubble-in` user & assistant message bubbles | Crisp `240ms` exponential arrival (`translate3d(0, 8px, 0) scale(0.985)` → resting `scale(1)`). Single turn enters cleanly without bouncing older messages. |
| **`composer-focus-expand`** | `.sk-glass-composer` frosted prompt box | Focusing the textarea applies `.is-focused`, softly lifting the card `-1px`, intensifying the azure focus halo (`--sk-shadow-composer-focus`), and settling with `skComposerFocusExpand` (`240ms --ease-out`). |
| **`persona-hover-lift`** | `.sk-persona-card` specialist assistant cards | Smooth `-2px` compositor lift (`translate3d(0, -2px, 0)`) over `240ms --ease-sky` with border reinforcement (`--sk-border-strong`). Grid entrance staggers columns by `50ms` (`delayMs={(idx % 2) * 50}`). |
| **`stream-dot-pulse`** | `.sk-stream-dot` streaming status & thinking pills | Three royal sky blue dots pulsing sequentially (`0ms`, `160ms`, `320ms` offset) over `1.2s` so active generation is unmistakable without spinning loaders. |

---

## 3. CSS Keyframes (`tokens.css`)

All five Skylight keyframes operate solely on GPU-composited `transform` and `opacity`:

```css
@keyframes skSkyHaloDrift {
  0% { opacity: 0.84; transform: translate3d(-1.5%, 0, 0) scale(1); }
  100% { opacity: 1; transform: translate3d(1.5%, 6px, 0) scale(1.03); }
}

@keyframes skBubblePopIn {
  from { opacity: 0; transform: translate3d(0, 8px, 0) scale(0.985); }
  to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}

@keyframes skComposerFocusExpand {
  from { opacity: 0.92; transform: scale(0.992); }
  to { opacity: 1; transform: scale(1); }
}

@keyframes skStreamDotPulse {
  0%, 80%, 100% { opacity: 0.34; transform: scale(0.78); }
  40% { opacity: 1; transform: scale(1); }
}

@keyframes skSkeletonPulse {
  0%, 100% { opacity: 0.55; }
  50% { opacity: 0.95; }
}
```

---

## 4. Technical Contracts & Edge-Case Guards

### A. No-JS Safe `ScrollReveal` Contract (`templates/ScrollReveal.tsx`)
1. **Pre-Hydration & No-JS Visibility**: `tokens.css` hides `.sk-reveal` ONLY when `html.js-ready` is applied by client hydration, and `@media (scripting: none)` explicitly locks `opacity: 1; transform: none;`. Content is never hidden if JavaScript or observers fail to run.
2. **Immediate Mount Viewport Check**: On mount, `ScrollReveal` checks `el.getBoundingClientRect().top < window.innerHeight - 24` and immediately reveals above-the-fold or hash-jumped sections.
3. **Reduced-Motion & Observer Guard**: Immediately reveals without transition when `window.matchMedia("(prefers-reduced-motion: reduce)").matches` or `typeof IntersectionObserver === "undefined"`.
4. **Trigger-Once Disconnect + Passive Scroll Fallback**: Calls `io.disconnect()` on first intersection and maintains a `{ passive: true }` window scroll listener that cleans up on reveal or unmount.
5. **Horizontal Carousel Rule**: For any horizontal `overflow-x-auto` persona strip or starter prompt rail, wrap the **outer horizontal container** in `<ScrollReveal>`, never individual right-edge cards.

### B. Offscreen Ambient Animation Pause (`[data-offscreen="true"]`)
- Any hero section or chat session housing ambient `.sk-sky-halo-orb`, `.sk-stream-dot`, or `.sk-skeleton-bar` animations MUST toggle `data-offscreen="true"` via `IntersectionObserver` when scrolled out of the viewport.
- `tokens.css` automatically freezes animations inside offscreen containers:
  ```css
  [data-offscreen="true"] *,
  [data-offscreen="true"] *::before,
  [data-offscreen="true"] *::after {
    animation-play-state: paused !important;
  }
  ```

---

## 5. Reduced-Motion Accessibility (`prefers-reduced-motion: reduce`)

- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` enforces `opacity: 1 !important; transform: none !important; transition: none !important; animation: none !important;` across `.sk-reveal`, `.sk-sky-halo-orb`, `.sk-glass-composer`, `.sk-glass-pill`, `.sk-persona-card`, `.sk-btn-dark-pill`, `.sk-btn-send`, `.sk-bubble-in`, `.sk-composer-expand`, `.sk-stream-dot`, and `.sk-skeleton-bar`.
- **React (`ScrollReveal.tsx`)**: Sets `visible = true` synchronously on mount when reduced motion is preferred, keeping static high-contrast state indicators (`Reasoning with Skylight-4.2...`) legible without spatial motion.
