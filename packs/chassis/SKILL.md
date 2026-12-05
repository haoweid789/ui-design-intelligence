---
name: uikit-chassis
description: Implements cohesive industrial hardware landing pages, molded matte aluminum consoles, tactile rotary encoder grids, 16-step pattern sequencers, command palettes, auth flows, settings, and DSP telemetry using the Chassis — Industrial Hardware design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, dual Light/Dark mode, 7 CSS-variable-first TSX templates, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "chassis"
  version: "2.2.0"
  category: "hardware-industrial"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/chassis-hero.webp"
---

# uikit-chassis — Master Execution Protocol (v2.2.0)

You are building production web interfaces with the **Chassis — Industrial Hardware** UI Skill Pack (`tokens/` + `templates/` + `lint.json` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application requires extended form controls or multi-route page skeletons beyond the 7 Chassis starter templates.

**ANTI-VIBECODE MANDATE:**
Never treat this pack as a loose visual mood board. Apply the CNC bead-blasted matte aluminum palette (`#d3d4d7` -> `#e5e5e5` -> `#eaeae8`), pitch-black OLED schematic meter bays (`#000000` / `#f1f2f2` ink), sharp `0px` structural grid geometry paired with `8.67px` milled enclosure bezels (`--ch-bezel-radius`) and `4px` physical keycaps (`--ch-keycap-radius`), two-sided aluminum embossing (`--ch-emboss`), `#ff4d00` safety-orange tactile detents, full Light/Dark parity, compositor-only mechanical motion, keyboard contracts, accessibility landmarks, and real local media rules **automatically on the very first pass**. The user must NEVER have to follow up with *"add animations"*, *"fix dark mode"*, *"make it responsive"*, *"wire up keyboard controls"*, or *"replace those placeholder boxes"*.

---

## 1. Task-Based Read Routing

Always load `DESIGN.md`, `tokens.css`, and `lint.json` first, then read the exact companion specifications and drop-in templates for the surface you are building:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Hardware Product Grid / Landing** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx`, `templates/HardwareKnobGrid.tsx` |
| **Rotary Mixer & DSP Console** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§3, §9), `DATA_VIZ.md`, `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/HardwareGridShell.tsx`, `templates/HardwareKnobGrid.tsx`, `templates/CommandPalette.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **16-Step Pattern Sequencer Matrix** | `DESIGN.md`, `APP_PATTERNS.md` (§9), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/SequencerStepMatrix.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Command Palette / Unit Search (`⌘K`)** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §4), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/CommandPalette.tsx`, `templates/HardwareGridShell.tsx` |
| **Auth (`/login`, `/signup`, `/magic-link`)** | `DESIGN.md`, `APP_PATTERNS.md` (§7), `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Device Inventory, Forms & Settings** | `DESIGN.md`, `APP_PATTERNS.md` (§4–§6, §8, §10–§11), `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/HardwareGridShell.tsx`, `templates/StatusBadge.tsx`, `templates/CommandPalette.tsx` |
| **DSP Metering & Data Visualization** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3, §9), `ACCESSIBILITY.md`, `tokens.css` | `templates/Sparkline.tsx`, `templates/HardwareKnobGrid.tsx`, `templates/StatusBadge.tsx` |
| **Token Export / Design-System Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates verified against semantic CSS variables |
| **Any UI Task (Mandatory Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Run `npx uikits-md check chassis --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

Complete all four setup actions before authoring feature components:

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Space_Grotesk` (`weight: ["300", "400", "500", "600", "700"]`, `--font-space-grotesk`) and `Space_Mono` (`weight: ["400", "700"]`, `--font-space-mono`) via `next/font/google`, attach both CSS variable classes to `<html>`, and apply `.ch-root` (`bg-[var(--background)] text-[var(--foreground)] font-sans antialiased`) to `<body>`.
2. **Import `tokens.css` and `tokens/tailwind.css`**:
   Import `tokens.css` (and `tokens/tailwind.css` for Tailwind v4 `@theme` utility classes) immediately after `@import "tailwindcss";` in `src/app/globals.css`. Confirm both Light Aluminum (`:root`, `[data-theme="light"]`, `.light`) and Dark Obsidian Rig (`[data-theme="dark"]`, `.dark`) blocks are loaded intact.
3. **Install All 7 Starter Primitives**:
   Ensure `templates/HardwareGridShell.tsx`, `templates/HardwareKnobGrid.tsx`, `templates/SequencerStepMatrix.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` are installed in `src/components/uikit-chassis/` (`npx uikits-md add chassis --platform all --out .` installs them automatically).
4. **Peer Dependencies & Scope Boundaries**:
   - Install required peer package: `npm install @phosphor-icons/react` (enforced by `lint.json`).
   - Compatible with React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, and TypeScript 5+.
   - Do **not** use for native mobile apps (React Native) or legacy styling layers that strip CSS custom properties.

---

## 3. The 12-Point Automatic First-Pass Contract

Every time you create or update UI under `uikit-chassis`, implement all 12 engineering contracts automatically:

1. **Anodized Aluminum & Pitch-Black OLED Duality**:
   Anchor exterior hardware enclosures on matte aluminum (`#d3d4d7` / `#e5e5e5` / `#eaeae8` via `--background`, `--surface`, `--card`; `#111111` / `#1c1c1a` / `#242422` in `.dark`) paired with pitch-black OLED schematic readout bays (`--bay-bg: #000000`, `--bay-foreground: #f1f2f2`) that stay crisp across both Light and Dark themes.
2. **Sharp `0px` Grid Geometry & Audited Hardware Chamfers**:
   Keep `--radius: 0px` (`rounded-none` or `rounded-[var(--radius)]`) across industrial shell bars, forms, inputs, tables, badges, and drawers. Reserve `--ch-keycap-radius` (`4px`) for physical keycaps, buttons, and sequencer pads, and `--ch-bezel-radius` (`8.67px`) strictly for embossed module enclosures (`--ch-emboss`).
3. **100% Semantic CSS Variables & Dual-Mode Parity**:
   Bind every surface, ink, border, badge, dial, and OLED readout to semantic CSS custom properties (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--accent)`, `var(--destructive)`, `var(--bay-bg)`, `var(--bay-foreground)`, `var(--border)`). Never hardcode `#hex` colors or light-only Tailwind grays in React JSX so Light and Dark modes switch without orphaned surfaces.
4. **Safety-Orange `#ff4d00` Detent Restraint**:
   Reserve `--accent` / `--primary` (`#ff4d00`) strictly for focal rotary encoders, armed 16-step sequencer cells, active transport Play buttons, status LEDs, and `:focus-visible` rings. Reserve `--destructive` (`#d92d20` / `#f87171`) strictly for channel `MUTE` LEDs, DSP clip/overload alerts, and factory-reset Danger Zone actions.
5. **Precision Technical Typography & Tabular Telemetry**:
   Use `Space Grotesk` for crisp industrial headings and UI prose alongside `Space Mono` uppercase panel engravings (`10px`–`11px`, `+0.06em` tracking) and `font-mono tabular-nums` on every BPM counter, dB gain, Hz frequency, sample rate, firmware version, and step coordinate so live readouts never jitter.
6. **Interactive Rotary Encoder Console (`HardwareKnobGrid.tsx`)**:
   Ship live rotary channel strips (`PREAMP GAIN`, `LP FILTER`, `TAPE DRIVE`, `WET / DRY`) with physical `+`/`-` keyboard-accessible detent steppers rotating live SVG arcs (`-135deg` to `+135deg`), channel `MUTE` / `ON` switches (`aria-pressed`), Play/Pause transport, and live BPM controls inside the top OLED readout bay.
7. **Interactive 16-Step Matrix Sequencer (`SequencerStepMatrix.tsx`)**:
   Ship tactile `KICK` / `SNARE` / `SYNTH` pattern rows with quarter-beat visual cadence, `aria-pressed` step triggers, active step cursor ring, armed trigger counter, `RANDOM` pattern generator, and `CLEAR` rack reset.
8. **Compositor-Only Detent Motion, ScrollReveal & Offscreen Pause**:
   Wire `120ms` physical `translateY(1px)` keycap presses, `chBulge` detent feedback, `chLedPulse` OLED beacons, `chSweep` clock scanlines, and `<ScrollReveal delayMs={...}>` on below-the-fold sections. Always wrap the **outer horizontal scroll track** (never individual offscreen right cards), pause ambient animations under `[data-offscreen="true"]`, and honor `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)`.
9. **Keyboard Command Palette (`⌘K`) & Drawer Focus Discipline**:
   Wire `Cmd+K` / `Ctrl+K` to `<CommandPalette />` with ArrowUp/ArrowDown selection, Enter execution, and `Esc` dismissal. Give mobile drawers and modals `role="dialog"`, `aria-modal="true"`, Tab focus trapping, body scroll lock, nested `Esc` handling, and focus restoration to the trigger control on close.
10. **Full 4-State Application Parity**:
    Every console and async view MUST ship styled **Loading Skeletons** (sharp `.ch-skeleton` rack bars matching final geometry), **Empty States** (`"Rack bay empty"` + embossed module slot + `Mount Module` CTA), **Error Banners** (`var(--destructive)` DSP Overload fault with error code + `Reset`), and **OLED Toast Notifications** (`role="status"`).
11. **Mandatory Real Media & Strict `@phosphor-icons/react` Rules**:
    Render every hardware product render, schematic illustration, or studio photograph via verified local `<img>` from `/media/chassis-*.webp` or `/generated/chassis-*.webp` (`complete === true && naturalWidth > 0`), invoking `image-generator` with the 6 brand-locked prompts in `ASSETS.md` if absent. Import all UI icons (`Faders`, `Disc`, `Equalizer`, `Waveform`, `SlidersHorizontal`, `Play`, `Pause`, `MagnifyingGlass`) exclusively from `@phosphor-icons/react`.
12. **Universal Skip Link, Settings Propagation & Pre-Flight CLI Gate**:
    Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element on every page, verify saved Settings propagate live to target console/header screens, verify zero horizontal overflow at `390×844` and `1440×900`, and pass `CHECKLIST.md`, `npx uikits-md check chassis --dir .`, and `tsc --noEmit`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Soft bubbly radii (`rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`) or blurry drop shadows (`shadow-xl`, `shadow-2xl`) on industrial controls, cards, inputs, or tables (use `0px` default radius, `4px` keycaps, `8.67px` milled bezels, and `--ch-emboss`).
- **BANNED**: Generic purple/indigo/cyan AI gradients (`bg-gradient-to-r from-indigo-500 ...`, `bg-gradient-to-r from-purple-500 ...`) or generic dark-mode Tailwind grays (`bg-slate-900`, `bg-zinc-950`)—Chassis's dark canvas is strictly anodized obsidian (`#111111` / `#1c1c1a` / `#000000`).
- **BANNED**: Hardcoding `#eaeae8`, `#d3d4d7`, `#000000`, `#ff4d00`, or Tailwind utility grays (`text-zinc-400`, `bg-white/15`, `border-emerald-500/30`) inside reusable templates instead of semantic CSS variables.
- **BANNED**: Sluggish `filter: blur()` scroll reveals, springy bounce curves, unpaused offscreen CSS keyframes, or elements left stuck at `opacity: 0`.
- **BANNED**: Third-party trademarks or brand assets, borrowed product copy, external stock placeholder URLs, bare `"Image here"` containers, raw ASCII arrow glyphs, or unstyled browser `alert()` / `confirm()` dialogs.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.
