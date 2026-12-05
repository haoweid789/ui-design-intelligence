---
name: uikit-chrono
description: Implements cohesive scheduling landing pages, interactive booking consoles, 3-pane slot pickers, weekly availability schedule editors, command palettes, auth flows, settings, and analytics using the Chrono — Scheduling & Booking design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, dual Light/Dark mode, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "chrono"
  version: "2.2.0"
  category: "productivity-scheduling"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/chrono-hero.webp"
---

# uikit-chrono — Master Execution Protocol (v2.2.0)

You are building production web interfaces with the **Chrono — Scheduling & Booking** UI Skill Pack (`tokens/` + `templates/` + `lint.json` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application requires extended form controls or multi-route skeletons beyond the 7 Chrono starter templates.

**ANTI-VIBECODE MANDATE:**
Never treat this skill pack as loose inspiration. Apply Chrono's crisp `#ffffff` / `#f3f4f6` / warm `#fbfaf7` stage triad, bold `700`-weight tight-tracked display headings (`-0.03em` H1 → `-0.02em` H2), `#242424` charcoal pricing contrast bands, tactile `inset 0 1px 0 0 rgba(255, 255, 255, 0.16)` primary button bevels, interactive 3-pane slot selection (`BookingSlotPicker.tsx`), weekly working hours (`AvailabilityScheduleEditor.tsx`), full Light/Dark semantic tokens, compositor-only motion, keyboard accessibility, and real verified media **automatically on the very first pass**. The user must NEVER have to follow up with *"fix dark mode"*, *"add slot switching"*, *"wire up Escape"*, *"make it responsive"*, or *"replace placeholder boxes"*.

---

## 1. Task-Based Read Routing

Always load `DESIGN.md`, `tokens.css`, and `lint.json` first, then read the exact companion specifications and drop-in templates for the surface you are building:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Marketing / Landing Page** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/BookingSlotPicker.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **3-Pane Public Booking Flow** | `DESIGN.md`, `APP_PATTERNS.md` (§9), `MOTION.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/BookingSlotPicker.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Scheduling Admin Console & Bookings** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§6, §10–§11), `DATA_VIZ.md`, `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/BookingCalendarShell.tsx`, `templates/AvailabilityScheduleEditor.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Availability & Working Hours Editor** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §8–§9), `ACCESSIBILITY.md`, `tokens.css` | `templates/AvailabilityScheduleEditor.tsx`, `templates/BookingCalendarShell.tsx`, `templates/StatusBadge.tsx` |
| **Command Palette & Global Search (`⌘K`)** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/CommandPalette.tsx`, `templates/BookingCalendarShell.tsx` |
| **Auth (`/login`, `/signup`, `/magic-link`)** | `DESIGN.md`, `APP_PATTERNS.md` (§7), `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Booking Analytics & Throughput** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3), `ACCESSIBILITY.md`, `tokens.css` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Token Export & Design-System Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates verified against semantic CSS variables |
| **Any UI Task (Mandatory Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Run `npx uikits-md check chrono --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

Complete all four setup steps before authoring application routes or components:

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`weight: ["400", "500", "600", "700"]`, `--font-inter`) and `JetBrains_Mono` (`weight: ["400", "500", "600", "700"]`, `--font-jetbrains-mono`), attach both CSS variable classes to `<html>`, and apply `.cr-root` (`bg-[var(--background)] text-[var(--foreground)] font-sans antialiased`) to `<body>`.
2. **Import `tokens.css` and `tokens/tailwind.css`**:
   Place `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`. Verify both Light (`:root`, `[data-theme="light"]`, `.light`) and Dark (`[data-theme="dark"]`, `.dark`) semantic token scopes are loaded intact.
3. **Install All 7 Starter Primitives**:
   Copy `templates/BookingCalendarShell.tsx`, `templates/BookingSlotPicker.tsx`, `templates/AvailabilityScheduleEditor.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-chrono/` (`npx uikits-md add chrono --platform all --out .` installs them automatically).
4. **Peer Dependencies & Scope Boundaries**:
   - Install `@phosphor-icons/react` (`npm install @phosphor-icons/react`), strictly required by `lint.json`.
   - Compatible with React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, and TypeScript 5+.
   - Do **not** use for native mobile (React Native) or runtime CSS-in-JS stylesheets that block CSS custom properties.

---

## 3. The 12-Point Automatic First-Pass Contract

Every time you create or update UI under `uikit-chrono`, implement all 12 engineering contracts automatically:

1. **Crisp Surface Triad & 100% Semantic CSS Variables**:
   Anchor primary canvases on `--background` (`#ffffff` light / `#111111` dark), workspace and booking backdrops on `--app-bg` / `--cr-surface-warm` (`#fbfaf7` light / `#0d0d0f`–`#18181b` dark), toolbars on `--surface` (`#f3f4f6` light / `#1c1c1c` dark), and high-contrast showcase bands on `--cr-pricing-contrast` (`#242424` light / `#141416` dark). Never hardcode light-only `#hex` colors or raw Tailwind color utilities in reusable JSX so Light ↔ Dark parity stays lossless.
2. **Bold Tight-Tracked Display Hierarchy**:
   Render marketing Hero H1 at `clamp(38px, 5vw, 80px)` weight `700` with `-0.03em` tracking, directory/integration headers up to `72px`, and section H2 at `56px` (`-0.02em` tracking). Keep body copy calm (`14px`–`16px`) with crisp `#242424` / `#f5f5f5` ink contrast.
3. **Strict `tabular-nums` Time Discipline**:
   Apply `font-mono tabular-nums` (or `.cr-tabular`) to every clock face (`12:30`), slot button (`09:30 AM` / `14:00`), duration (`30 min`), notice buffer (`15m`), timezone offset (`UTC+07:00`), and weekly KPI counter so vertical columns never jitter.
4. **Tactile Top-Bevel CTAs & Disciplined Rounded Geometry**:
   Use `--radius: 0.5rem` (`8px`) on primary buttons, inputs, and time slot pills; `--radius-sm` (`6px`) on compact selects and badges; `--radius-lg` (`14px`) on `.cr-card` booking widgets; `--radius-xl` (`22px`) on hero showcase containers; and `9999px` only on switches and status dots. Pair primary buttons with `shadow-[var(--cr-inset-bevel)]` (`inset 0 1px 0 0 rgba(255, 255, 255, 0.16)`).
5. **Interactive 3-Pane Booking Slot Picker (`templates/BookingSlotPicker.tsx`)**:
   Ship a working `[Host Meta] | [Monthly Date Grid] | [Available Time Slots]` layout that divides cleanly on desktop (`lg:border-r`) and stacks at `390px`, wiring clickable dates, `12h`/`24h` toggle, timezone `<select>`, slot selection, and live `role="status"` confirmation feedback (`Confirmed for ...`).
6. **Interactive Weekly Working Hours Editor (`templates/AvailabilityScheduleEditor.tsx`)**:
   Ship semantic `role="switch"` weekday toggles, accessible start/end `<select>` time bounds, timezone picker, one-click `"Copy Mon to M–F"` shortcut with `aria-live="polite"` confirmation, and notice buffer controls (`0m` / `15m` / `30m`).
7. **Keyboard Command Palette (`⌘K`) & Drawer Focus Contract**:
   Wire `Cmd+K`/`Ctrl+K` to `<CommandPalette />` with `ArrowUp`/`ArrowDown`/`Enter` navigation and `Escape` dismissal. Give mobile navigation drawers and modals `role="dialog"`, `aria-modal="true"`, `Tab` focus trapping, body scroll lock, nested `Escape` dismissal, and focus restoration to the triggering button.
8. **Compositor-Only Motion & Horizontal-Track Safety**:
   Use `--ease-expo` (`cubic-bezier(0.16, 1, 0.3, 1)`), `--ease-slot` (`cubic-bezier(0.19, 1, 0.22, 1)`), and `--ease-bounce` (`cubic-bezier(0.2, 0.9, 0.25, 1.15)`). Wrap below-the-fold sections in `<ScrollReveal delayMs={...}>` (always wrapping the **outer container** of any `overflow-x-auto` rail, never individual offscreen right cards), pause offscreen ambient sweeps/skeletons via `[data-offscreen="true"]`, and honor `prefers-reduced-motion: reduce` and `@media (scripting: none)`.
9. **Complete 4-State Application Parity**:
   Every scheduling list, calendar grid, or analytics card MUST implement **Ready**, **Loading Skeleton** (`.cr-skeleton` matching final card/slot geometry), **Empty State** (e.g., `"No open slots on this date"` + `"Jump to next available day"` CTA), **Error Banner** (`--destructive` / `--destructive-wash` with `Retry`), and **Toast Notifications** (`role="status"`).
10. **Mandatory Real Media & Multi-Path SVG Mark Rule**:
    Render verified local `<img>` assets from `/media/chrono-*.webp` or `/generated/chrono-*.webp` with explicit width/height and `complete === true && naturalWidth > 0`. Invoke `image-generator` using the 6 Chrono prompt templates in `ASSETS.md` when a visual asset is absent. Use `@phosphor-icons/react` exclusively for UI icons (`14px`–`24px`) and multi-path `<svg>` marks for OAuth/CalDAV identity buttons.
11. **Accessible Scheduling Analytics (`DATA_VIZ.md`)**:
    Bind booking velocity sparklines (`templates/Sparkline.tsx`) and utilization charts strictly to `--chart-1`..`--chart-5` with `role="img"`, descriptive `aria-label`, `tabular-nums`, and visually hidden summaries for complex multi-series charts.
12. **Universal Skip Link, Responsive Polish & CLI Gate**:
    Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` first in DOM order on EVERY page, confirm saved Settings propagate live to booking/availability views, test zero horizontal overflow at `390×844` and `1440×900`, and pass `CHECKLIST.md` + `npx uikits-md check chrono --dir .` + `tsc --noEmit`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Hardcoding light-only `#ffffff`, `#f3f4f6`, `#18181b`, `text-white`, `bg-white`, or raw Tailwind color palettes (`emerald-500`, `amber-500`, `red-500`) inside reusable templates where `.dark` / `[data-theme="dark"]` must adapt seamlessly.
- **BANNED**: Generic purple/indigo/fuchsia SaaS gradients (`bg-gradient-to-r from-indigo-500`, `bg-purple-600`), overly soft `rounded-3xl` cards, heavy frosted `backdrop-blur-3xl` slabs, or generic `bg-slate-900` dark canvases (blocked by `lint.json`).
- **BANNED**: Sluggish `filter: blur()` scroll reveals or leaving below-the-fold `.cr-reveal` elements stuck at `opacity: 0`.
- **BANNED**: ASCII glyphs (`▾`, `→`, `●`, `x`) or single-letter OAuth icons (`"G"`) instead of `@phosphor-icons/react` and crisp multi-path `<svg>` marks.
- **BANNED**: Third-party trademarks or brand assets, borrowed customer testimonials, stock placeholder image URLs, bare `"Image here"` rectangles, or unstyled browser `alert()` / `confirm()` dialogs.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.
