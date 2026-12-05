# Kinetic — Motion Web Studio — Application Patterns (v2.2.0)

Complete 11-screen architectural reference for building visual website studios, breakpoint editors, and edge publishing consoles on `uikit-kinetic`. All screens revolve around one coherent sample workflow: **Northstar Launch Site** authored, animated, and published in **Kinetic Web**.

---

## 1. Studio Landing & Blue-Beam Hero (`Home`)

- **Sticky Studio Header**: Obsidian `#08090c` chrome with Kinetic mark, primary nav (`Home`, `Canvas`, `Publishes`, `Pricing`, `Settings`, `Docs`), `⌘K` studio shortcut pill, Light/Dark theme toggle, and electric-blue `Publish` CTA pill. Cleanly switches to a 2-row drawer-safe header below `1160px` with zero overlap or horizontal clipping down to `390px`.
- **Asymmetric Motion Hero**:
  - Left column: Studio release badge (`Spring Engine v2.2`), tightly tracked `Space Grotesk` display headline, clear studio value statement, primary `Open Visual Canvas` CTA, and secondary `View Publishes` pill.
  - Right column: Specular-framed **Hero Motion Workbench Card** featuring subtle offscreen-paused blue-beam sweep, interactive spring preset tabs (`Snappy`, `Elastic`, `Silk`), collision-free precision SVG spring curve with opaque coordinate badges (`0ms–400ms`), and a live playable spring transition card (`Replay Spring`).
- **3-Step Studio Pipeline**: Shared workflow strip (`Design on Canvas -> Tune Spring Curves -> Publish to Edge`) backed by the same site metrics shown in `Canvas` and `Publishes`.

## 2. Visual Breakpoint & Spring Editor (`Canvas` / Workspace)

- **Top Breakpoint Toolbar**: Interactive segmented toggle (`Desktop 1440px`, `Tablet 768px`, `Mobile 390px`), `Layout Guides` quick toggle, `Play Transition` electric-blue button, and `Publish Snapshot` action (appends a real entry to `Publishes`!).
- **Interactive Stage Viewport**: Smoothly resizes the framed preview site (`Northstar Launch`) with `.kn-stage-resize`, renders optional 12-column ice-cyan layout guides when enabled, and reflects live **Border Radius (`0–24px`)**, **Card Padding (`12–36px`)**, and **Spring Stiffness (`140–420`)** sliders in real time!
- **Keyframe Timeline Dock**: Interactive timeline bar (`0ms`, `120ms`, `260ms`, `400ms`) with clickable diamond keyframes (`.kn-diamond-pop`) highlighting the active animation phase (`Enter`, `Overshoot`, `Settle`).

## 3. Site Deployment Ledger (`Publishes` / Activity & List)

- **Search & Environment Filter**: Live search by release ID, branch, or author paired with custom keyboard `KineticSelect` environment dropdown (`All`, `Production`, `Staging`, `Preview`), live result counter, and empty-state reset button.
- **Deployment Cards / Rows**: Displays build ID (`kn-9f2a4c`), environment `StatusBadge` (`Live`, `Staging`, `Preview`, `Rolled Back`), breakpoint readiness summary, Lighthouse/CWV score (`99`), and `Inspect Diff` button.

## 4. Publish Diff & Rollback Drawer (`Detail`)

- Slide-over drawer triggered from any row in `Publishes`: displays changed tokens/properties (e.g., `radius: 12px -> 16px`, `stiffness: 240 -> 320`), bundle delta in `.kn-mono`, live preview URL (`northstar-v22.example.com`), and a `Promote to Production` or `Restore Snapshot` action that updates the ledger state while preserving list filters.

## 5. Studio Preferences (`Settings`)

- **Target-Screen Grouped Controls** with explicit Save Preferences + Restore Defaults + session persistence banner:
  - **Show Layout Guides (`Canvas`)**: Toggles the 12-column cyan grid overlay inside the `Canvas` artboard.
  - **Default Breakpoint (`Canvas`)**: Custom `KineticSelect` (`Desktop 1440px`, `Tablet 768px`, `Mobile 390px`) applied immediately to `Canvas`.
  - **Reduced Motion Preview (`Canvas`)**: Simulates `prefers-reduced-motion: reduce` on the live spring transition preview so authors can audit static fallbacks.
  - **Daylight Studio Theme (`Global`)**: Switches between Studio Black (`#08090c`) and Daylight Light (`#f7f8fa`).

## 6. Quickstart & Token Reference (`Docs`)

- Copyable CLI (`npx uikits-md@latest add kinetic`) and shadcn registry (`https://uikits.tech/r/kinetic.json`) snippets with clipboard status and fallback messaging, dual-mode WCAG contrast table, motion primitive index, and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

## 7. Studio Plans (`Pricing`)

- Monthly / Annual switch across 3 transparent plans (`Starter`, `Pro Studio`, `Enterprise`) with `.toLocaleString("en-US")` pricing, electric-blue halo featured card, and edge TTFB telemetry sparkline.

## 8. Authentication Modal (`Auth`)

- Specular dark modal for signing into a studio workspace (`email`, `password` validation, simulated sign-in confirmation, `Escape` dismissal).

## 9. Quick Publish Form (`Create / Edit`)

- Inline modal/bar on `Canvas` to enter a release note (`"Tighten hero spring stiffness to 320"`), pick target environment (`Production` / `Staging`), validate non-empty summary, and prepend the new publish record directly into `Publishes`.

## 10. Loading, Empty, Error & Toast States

- **Loading**: Subtle slate skeleton frames preserving exact canvas dimensions (`CLS === 0`).
- **Empty**: Clean reset panel when no deployments match query/environment filter.
- **Error**: Accessible `role="alert"` crimson wash banner with `Retry Build` control.
- **Toast**: Bottom-right studio capsule (`Published kn-9f8d1b to Staging`, `Settings applied to Canvas`) announced via `aria-live="polite"`.

## 11. Global Footer

- Studio hairline top border, Kinetic mark & version badge, direct screen links, standard internal documentation & resource links (`/docs`, `/settings`), and smooth `Back to top` control.
