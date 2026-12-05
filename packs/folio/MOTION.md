# MOTION.md — Folio — Block Workspace Motion Choreography (v2.2.0)

**Mandate:** Every page, document studio, and preview built with `uikit-folio` MUST ship with calm, tactile, compositor-only motion wired on the first pass. Folio motion feels like crisp paper and precision keyboard tooling—spring-snappy slash menus, smooth drawer collapses, gentle vertical block settles, and subtle chevron nudges—with **zero** `filter: blur()` transition paints or rubbery overshoots.

---

## 1. Timing & Easing Physics

| Motion Primitive | Duration / Token | Easing Function | Compositor Properties | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Snappy Micro-Hover** | `150ms` (`--duration-fast`) | `--ease-snappy` (`cubic-bezier(0.2, 0.8, 0.2, 1)`) | `opacity`, `transform` | Toolbar button presses, tab switches, status pill cycling |
| **Slash Menu Pop-In** | `180ms` | `--ease-spring` (`cubic-bezier(0.175, 0.885, 0.32, 1.275)`) | `transform: translate3d / scale`, `opacity` | `/` slash command tray, `<CommandPalette />`, inline block popovers (`.fl-pop-in`) |
| **Arrow CTA Slide** | `200ms` | `--ease-snappy` (`cubic-bezier(0.2, 0.8, 0.2, 1)`) | `transform: translateX(3px)` | `.fl-arrow-cta` directional icon nudge on hover |
| **Sparkle / Toast Pop** | `220ms` | `--ease-pop` (`cubic-bezier(0.3, 1.6, 0.5, 1)`) | `transform`, `opacity` | AI callout insertion feedback and toast notification entry |
| **Sidebar & Toggle Drawer** | `260ms` (`--duration-base`) | `--ease-drawer` (`cubic-bezier(0.76, 0, 0.24, 1)`) | `grid-template-rows`, `transform`, `opacity` | Collapsible teamspace sidebar, mobile drawer, `.fl-accordion-body` toggle blocks |
| **Block Scroll Reveal** | `420ms` (`--duration-slow`) | `--ease-out` (`cubic-bezier(0.22, 1, 0.36, 1)`) | `transform: translate3d`, `opacity` | Below-the-fold document sections, feature cards, database strips (`.fl-reveal`) |
| **Hero Frame Entrance** | `540ms` | `--ease-out` (`cubic-bezier(0.22, 1, 0.36, 1)`) | `transform: translate3d`, `opacity` | Hero headline and embedded workspace showcase entrance (`.fl-hero-enter`) |
| **Editor Caret Blink** | `900ms` | `steps(2, start) infinite` | `opacity` | Live document block cursor indicator (`.fl-caret`, paused offscreen) |
| **Skeleton Pulse** | `1600ms` | `ease-in-out infinite` | `opacity` (`0.45` ↔ `0.92`) | Calm warm-stone loading placeholders (`.fl-skeleton`, paused offscreen) |

---

## 2. Mandatory Element-to-Motion Mapping

| UI Element | Required Motion Behavior | Implementation Primitive |
| :--- | :--- | :--- |
| **Hero Headline & Workspace Frame** | Smooth upward settle (`12px -> 0`) on initial paint | `.fl-hero-enter` (`540ms var(--ease-out)`) |
| **Primary / Editorial CTAs** | Crisp `+3px` horizontal icon nudge on hover + `0.985` press feedback | `.fl-arrow-cta` + `.fl-btn-primary` |
| **Below-the-Fold Sections & Cards** | Compositor-only vertical settle (`10px -> 0`) with `45ms`–`65ms` sibling stagger | `<ScrollReveal delayMs={idx * 65}>` |
| **Horizontal Card Rails (`overflow-x-auto`)** | Entire horizontal track reveals together so off-screen right items never stall | `<ScrollReveal>` wrapping the **outer** rail container |
| **Slash Command Popover (`/`)** | Spring pop-in (`translate3d(0, 6px, 0) scale(0.97) -> 1`) on open | `.fl-pop-in` inside `templates/BlockSlashEditor.tsx` |
| **Command Palette (`⌘K`)** | Fast spring dialog entry over tinted backdrop (`var(--backdrop)`) | `.fl-pop-in` inside `templates/CommandPalette.tsx` |
| **Block Drag / Reorder Settle** | Crisp vertical settle into target slot without bounce jitter | `transition: transform var(--duration-fast) var(--ease-snappy)` |
| **Collapsible Sidebar & Toggle Blocks** | Smooth height & width collapse without abrupt unmount jumps | `.fl-accordion-body[data-open="true"]` (`--ease-drawer`) |
| **Live Editor Caret & Loading Skeletons** | Subtle ambient cadence when visible; paused automatically offscreen | `.fl-caret` / `.fl-skeleton` + `[data-offscreen="true"]` |

---

## 3. Technical Contracts & Edge-Case Guards

### A. `ScrollReveal` Contract (Zero Stuck Invisible Blocks)
Implement via `templates/ScrollReveal.tsx` paired with `tokens.css`:
1. **No-JS & Pre-Hydration Visibility**: `tokens.css` hides `.fl-reveal` ONLY under `html.js-ready .fl-reveal`, and `@media (scripting: none)` explicitly forces `opacity: 1; transform: none;`. Reading content remains immediately legible if JavaScript or observers are unavailable.
2. **Immediate Mount Viewport Check**: Immediately inside `useEffect`, inspect `el.getBoundingClientRect().top < window.innerHeight - 24`. If the block is already within or above the viewport (including deep-link anchor jumps or mid-page refreshes), mark visible immediately (`setVisible(true)`).
3. **IntersectionObserver Fallback & Single-Trigger Disconnect**: If `typeof IntersectionObserver === "undefined"`, reveal immediately. Otherwise observe with `{ threshold: 0.08, rootMargin: "0px 0px -24px 0px" }` and call `io.disconnect()` as soon as `entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight`.
4. **Horizontal-Track Outer-Wrapper Rule**: NEVER wrap individual cards inside a horizontal `overflow-x-auto` track in `<ScrollReveal>`—items positioned beyond the right edge of the viewport never intersect vertically and would stay trapped at `opacity: 0`. Always wrap the **outer track container**.

### B. Offscreen Ambient Pause (`[data-offscreen="true"]`)
Any hero demo, editor preview, or loading strip containing continuous ambient keyframes (`.fl-caret`, `.fl-skeleton`, or `.fl-shimmer`) MUST observe viewport visibility via `IntersectionObserver` and toggle `data-offscreen="true"` on its container when out of view. `tokens.css` automatically enforces `animation-play-state: paused !important` on every descendant of `[data-offscreen="true"]`, preserving battery and compositor bandwidth.

### C. Signature Folio Micro-Motion Contracts
- **Slash Menu Pop (`slash-menu-pop`)**: Opening `/` in `BlockSlashEditor.tsx` or `⌘K` in `CommandPalette.tsx` mounts with `.fl-pop-in` (`180ms cubic-bezier(0.175, 0.885, 0.32, 1.275)`), keeping scale delta subtle (`0.97 -> 1`) so text remains crisp on low-DPI screens.
- **Block Drag Settle (`block-drag-settle`)**: When inserting, toggling, or reordering document blocks, animate only `transform` and `opacity` (never height or padding) to maintain zero Cumulative Layout Shift (`CLS === 0`).
- **Sidebar Collapse (`sidebar-collapse`)**: Collapsing the teamspace rail animates width/transform with `--ease-drawer` (`260ms cubic-bezier(0.76, 0, 0.24, 1)`), hiding the full sidebar horizontally on mobile while preserving the active document state.
- **CSS Keyframes (`tokens.css`)**:
  ```css
  @keyframes flPopIn {
    0% { opacity: 0; transform: translate3d(0, 6px, 0) scale(0.97); }
    100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
  }

  @keyframes flHeroEntrance {
    from { opacity: 0; transform: translate3d(0, 12px, 0); }
    to { opacity: 1; transform: translate3d(0, 0, 0); }
  }

  @keyframes flCaretBlink {
    0%, 45% { opacity: 1; }
    55%, 100% { opacity: 0; }
  }
  ```

---

## 4. Accessibility (`prefers-reduced-motion: reduce`)

Both CSS and React hooks MUST honor reduced-motion preferences automatically:
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` immediately sets `opacity: 1; transform: none; transition: none; animation: none;` across `.fl-reveal`, `.fl-pop-in`, `.fl-hero-enter`, `.fl-caret`, `.fl-skeleton`, `.fl-btn-primary`, `.fl-arrow-cta`, and `.fl-accordion-body`.
- **React (`ScrollReveal.tsx`)**: Evaluates `window.matchMedia("(prefers-reduced-motion: reduce)").matches` on mount and skips observer registration, immediately setting `visible = true`.
