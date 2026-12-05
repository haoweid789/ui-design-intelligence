# MOTION.md — Catalog Component Workshop Motion Choreography (v2.2.0)

**Mandate:** Workshop motion feels like a **precision hardware test bench**: immediate `150ms` switch clicks, silky `260ms` viewport frame glides, crisp `180ms` inspector tab shifts, and restrained coral highlight pin breathing. Every animation stays strictly on GPU compositor properties (`transform`, `opacity`) except controlled viewport frame width resizing (`transition-[width]`) inside isolated stage containers, pauses ambient loops when offscreen, keeps content visible without JavaScript, and honors `prefers-reduced-motion: reduce`.

---

## 1. Timing & Cubic-Bezier Physics

| Motion Profile / Class | CSS Token | Duration | Cubic-Bezier Curve | Purpose |
| :--- | :--- | :---: | :--- | :--- |
| **`prop-knob-snap`** | `--ct-ease-snap` | `150ms` (`--ct-dur-knob`) | `cubic-bezier(0.34, 1.4, 0.64, 1)` | Boolean prop switch rebound, keycap depression, copy confirm |
| **`inspector-tab-shift`** | `--ct-ease-tab` | `180ms` (`--ct-dur-tab`) | `cubic-bezier(0.2, 0.85, 0.3, 1)` | Controls / Actions / A11y / Code inspector panel cross-slide |
| **`story-tree-reveal`** | `--ct-ease-glide` | `180ms` (`--ct-dur-tab`) | `cubic-bezier(0.16, 1, 0.3, 1)` | Collapsible component folder branch reveal (`-6px -> 0`) |
| **`stage-resize-glide`** | `--ct-ease-glide` | `260ms` (`--ct-dur-stage`) | `cubic-bezier(0.16, 1, 0.3, 1)` | Device viewport bezel switch (`390px`/`768px`/`1080px`) & `⌘K` open |
| **Scroll Section Reveal** | `--ct-ease-glide` | `420ms` (`--ct-dur-reveal`) | `cubic-bezier(0.16, 1, 0.3, 1)` | Below-the-fold catalog cards, addon grids, and feature bands |
| **`glow-accent-pulse`** | `ease-in-out` | `5400ms` (`--ct-dur-pulse`) | `ease-in-out infinite` | Subtle coral highlight pin luminance breath (paused offscreen) |
| **Hover / Border Settle** | `--ct-ease-standard` | `150ms` (`--duration-fast`) | `cubic-bezier(0.4, 0, 0.2, 1)` | Toolbar buttons, story rows, card border hover emphasis |

---

## 2. CSS `@keyframes` Registry (`tokens.css`)

All six `@keyframes` defined in `tokens.css` animate strictly on `transform` and `opacity`:

1. **`@keyframes ctStageResizeGlide` (`.ct-stage-glide`)**:
   - `0%`: `opacity: 0.78; transform: translate3d(0, 4px, 0) scale(0.985);`
   - `100%`: `opacity: 1; transform: translate3d(0, 0, 0) scale(1);`
   - Runs (`260ms var(--ct-ease-glide) both`) when switching viewport device presets in `ViewportDeviceFrame` or mounting `CommandPalette`.
2. **`@keyframes ctPropKnobSnap` (`.ct-knob-snap`)**:
   - `0%`: `transform: translate3d(0, 0, 0) scale(1);`
   - `45%`: `transform: translate3d(0, 0, 0) scale(0.92);`
   - `100%`: `transform: translate3d(0, 0, 0) scale(1);`
   - Fires (`150ms var(--ct-ease-snap)`) on boolean switch thumbs inside `ComponentPropStage` whenever a prop flips.
3. **`@keyframes ctStoryTreeReveal` (`.ct-tree-reveal`)**:
   - `0%`: `opacity: 0; transform: translate3d(-6px, 0, 0);`
   - `100%`: `opacity: 1; transform: translate3d(0, 0, 0);`
   - Reveals nested story lists inside `WorkshopShell` when a component folder expands.
4. **`@keyframes ctGlowAccentPulse` (`.ct-glow-pulse`)**:
   - `0%, 100%`: `opacity: 0.72; transform: translate3d(0, 0, 0) scale(1);`
   - `50%`: `opacity: 1; transform: translate3d(0, -2px, 0) scale(1.03);`
   - Ambient `5.4s` coral-pink pin indicator pulse; automatically suspends when `[data-offscreen="true"]`.
5. **`@keyframes ctInspectorTabShift` (`.ct-tab-shift`)**:
   - `0%`: `opacity: 0; transform: translate3d(0, 5px, 0);`
   - `100%`: `opacity: 1; transform: translate3d(0, 0, 0);`
   - Smoothly enters inspector body panels on tab switches (`Controls` -> `Actions` -> `A11y` -> `Code`).
6. **`@keyframes ctSkeletonPulse` (`.ct-skeleton`)**:
   - `0%, 100%`: `opacity: 0.45;` -> `50%`: `opacity: 0.85;`
   - Zero-reflow opacity shimmer for loading story lists, cards, and metric tiles (paused offscreen).

---

## 3. Stagger Matrix & Element Mapping

| Surface / Element | Motion Profile | Stagger Step | Max Total Stagger | Implementation |
| :--- | :--- | :---: | :---: | :--- |
| **Device Frame Switch** | `stage-resize-glide` | `0ms` | `260ms` | `.ct-stage-glide` + `transition-[width] duration-[260ms]` |
| **Prop Knob / Switch** | `prop-knob-snap` | `0ms` | `150ms` | `.ct-knob-snap` on switch thumb |
| **Story Folder Children** | `story-tree-reveal` | `0ms` (group) | `180ms` | `.ct-tree-reveal` on expanded `<ul>` |
| **Inspector Tab Panel** | `inspector-tab-shift` | `0ms` | `180ms` | Keyed `<div key={activeTab} className="ct-tab-shift">` |
| **Live Stage Coral Pin** | `glow-accent-pulse` | Ambient | `5400ms` loop | `.ct-glow-pulse` + offscreen `IntersectionObserver` |
| **Addon / Component Grid** | Scroll Reveal | `+45ms` / card | `270ms` cap | `<ScrollReveal delayMs={Math.min(idx * 45, 270)}>` |
| **KPI Metric Strip** | Scroll Reveal | `+50ms` / tile | `200ms` cap | `<ScrollReveal delayMs={idx * 50}>` |
| **Horizontal Showcase Row** | Scroll Reveal | `0ms` (outer) | `420ms` | Single `<ScrollReveal>` around outer `overflow-x-auto` track |

---

## 4. Technical Contracts: Offscreen Pause, Reduced Motion & No-JS Visibility

### A. Offscreen Ambient Animation Pause (`[data-offscreen="true"]`)
Attach an `IntersectionObserver` to hero coral pin indicators, atmospheric glows, and loading skeletons so that `el.dataset.offscreen = entry.isIntersecting ? "false" : "true"`. `tokens.css` pauses offscreen execution automatically:
```css
[data-offscreen="true"] .ct-glow-pulse,
.ct-glow-pulse[data-offscreen="true"],
[data-offscreen="true"] .ct-skeleton,
.ct-skeleton[data-offscreen="true"] {
  animation-play-state: paused;
}
```

### B. Bulletproof `ScrollReveal` & No-JS Visibility Contract
`templates/ScrollReveal.tsx` guarantees zero hidden or stuck elements:
1. **No-JS & SSR Default Visible**: `.ct-reveal` stays `opacity: 1` until client hydration appends `html.js-ready`. Under `@media (scripting: none)`, `tokens.css` forces `opacity: 1; transform: none;`.
2. **Immediate Mount Viewport Check**: On mount, `ScrollReveal` inspects `el.getBoundingClientRect().top < window.innerHeight - 24` and immediately sets `visible = true` for everything above or inside the viewport (including mid-page reloads and anchor jumps).
3. **Observer Fallback & Trigger-Once**: If `IntersectionObserver` is unavailable, content reveals immediately; otherwise it triggers once and disconnects.
4. **Horizontal Track Guard**: Never wrap individual items inside an `overflow-x-auto` track in `<ScrollReveal>`—wrap only the outer horizontal container.

### C. Strict `prefers-reduced-motion: reduce` Support
- In `tokens.css`, `@media (prefers-reduced-motion: reduce)` sets `animation: none !important` on all six `.ct-*` animation classes, removes `.ct-kbd` transform transitions, and forces `.ct-reveal` to `opacity: 1 !important; transform: none !important; transition: none !important;`.
- In `templates/ScrollReveal.tsx`, `window.matchMedia("(prefers-reduced-motion: reduce)").matches` short-circuits immediately to `visible = true`.
