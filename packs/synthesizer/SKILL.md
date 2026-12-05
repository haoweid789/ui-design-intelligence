---
name: uikit-synthesizer
version: "2.2.0"
description: Implements dark cinematic AI voice synthesis studios, text-to-speech prompt decks, procedural audio waveform canvases, voice-clone timbre sliders, multilingual dubbing consoles, generation history drawers, developer API docs, pricing calculators, and command palettes using the Synthesizer — AI Voice Lab design system (W3C DTCG tokens, CSS v4 @theme bridge, design variables JSON, Dark & Light modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and WCAG 2.2 AA governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, CSS v4 @theme, TypeScript 5+"
metadata:
  id: "synthesizer"
  version: "2.2.0"
  category: "ai-voice"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  wcag: "2.2 AA"
  preview: "/previews/synthesizer-hero.webp"
---

# uikit-synthesizer — Master Execution Protocol (v2.2.0)

You are building commercial AI voice generation, multilingual dubbing, and acoustic streaming interfaces with the **Synthesizer — AI Voice Lab** UI Skill Pack (`tokens/` + `templates/` + empirical screen & governance specs). Pair with `registry/backbone/` (`uikit-backbone`) when an application requires additional enterprise forms or standard layout primitives while preserving Synthesizer's dark obsidian studio aesthetic.

**CINEMATIC VOICE STUDIO EXECUTION MANDATE:**
Never treat this pack as a generic neon dark SaaS template. Ground every default Dark screen on deep cinematic obsidian (`#0c0c0e`), elevate acoustic console decks on `#16161a` framed by specular top hairlines (`inset 0 1px 0 rgba(255, 255, 255, 0.14)`) and `1px` charcoal borders (`#26262e`), set display titles in serene `Instrument Serif` at weight `400`, carry controls in `Plus Jakarta Sans`, reserve inverted ivory pills (`#f5f5f7` with `#0c0c0e` obsidian ink at `18.63:1 AAA`) for primary actions, illuminate active playheads and acoustic telemetry with sky `#38bdf8` (`#0c0c0e` ink on fills at `9.75:1 AAA`), enforce `0.75rem` (`12px`) deck radii with full-pill CTAs and voice chips, drive real `devicePixelRatio`-crisp procedural `<canvas>` waveforms that pause offscreen and freeze into static harmonic bars under `prefers-reduced-motion: reduce`, and guarantee warm Studio Paper Light mode (`#fafaf9` / `#ffffff` / `#101014`) parity **automatically on the very first pass**.

---

## 1. Task Routing Table

Always inspect `DESIGN.md` and `tokens.css` first, then load the companion specs and starter templates matching the active user request:

| User Task | Required Spec Files | Machine Tokens & Lint | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- | :--- |
| **Voice Studio Landing & Pricing** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ScrollReveal.tsx`, `templates/WaveformSynthesisCanvas.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Audio Console App Shell** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§4), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css`, `lint.json` | `templates/VoiceStudioShell.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Procedural Audio Waveform Deck** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `APP_PATTERNS.md` (§1–§2), `tokens.css` | `tokens/tokens.json` | `templates/WaveformSynthesisCanvas.tsx`, `templates/StatusBadge.tsx` |
| **Voice Lab & Timbre Controls** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §4, §9), `MOTION.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json` | `templates/VoiceTimbreControls.tsx`, `templates/WaveformSynthesisCanvas.tsx`, `templates/StatusBadge.tsx` |
| **Global `⌘K` Studio Palette** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CommandPalette.tsx`, `templates/VoiceStudioShell.tsx` |
| **Settings, Audio Quality, Auth & Forms** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7–§9, §11), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/VoiceStudioShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Streaming Audio API Docs** | `DESIGN.md`, `APP_PATTERNS.md` (§6–§7, §11), `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/WaveformSynthesisCanvas.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Acoustic Latency & Usage Analytics** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3, §10), `tokens.css` | `tokens/tokens.json` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Any UI Task (Pre-Flight Gate)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Run `npx uikits-md check synthesizer --dir .` and verify Dark + Light parity |

---

## 2. Step-0 Bootstrap Procedure

1. **Install via CLI, Registry, or MCP**:
   - CLI: `npx uikits-md@latest add synthesizer --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/synthesizer.json`
   - MCP: invoke `get_ui_kit_skill` and `get_ui_kit_file` for `synthesizer`.
   - Peer dependencies: `npm install @phosphor-icons/react` (plus `react` and `react-dom`).
2. **Load Fonts in `src/app/layout.tsx`**:
   Import `Instrument_Serif` (`weight: ["400"]`, variable `--font-instrument-serif`), `Plus_Jakarta_Sans` (`weight: ["400", "500", "600", "700"]`, variable `--font-plus-jakarta-sans`), and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, variable `--font-jetbrains-mono`) via `next/font/google`. Attach all three variables to `<html>` and apply `.sy-root` to `<body>`.
3. **Import `tokens.css` and `tokens/tailwind.css`**:
   Import `tokens.css` (or `uikit-synthesizer.tokens.css`) and `tokens/tailwind.css` below your root stylesheet import. This enables Dark default (`:root, [data-theme="dark"], .dark`) and Light companion (`[data-theme="light"], .light`) bridges, `.sy-stage`, `.sy-deck`, `.sy-panel`, `.sy-btn-pill`, all 5 compositor keyframes, offscreen animation pause, and reduced-motion rules.
4. **Install All 7 Starter Templates**:
   Copy `VoiceStudioShell.tsx`, `WaveformSynthesisCanvas.tsx`, `VoiceTimbreControls.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-synthesizer/`.

---

## 3. The 12 Mandatory First-Pass Rules

Every surface built under `uikit-synthesizer` MUST satisfy all 12 rules on the first pass:

1. **Cinematic Obsidian Default + Studio Paper Light Parity**: Ground Dark mode on `#0c0c0e` (`var(--background)`), recess sidebar rails and transport wells to `#08080a` (`var(--app-bg)`), and elevate interactive voice decks to `#16161a` (`var(--surface)` / `var(--card)`). Switching to `[data-theme="light"]` / `.light` shifts cleanly to `#fafaf9` paper, `#ffffff` decks, `#101014` charcoal ink, and `#0369a1` sky highlight with zero contrast regressions.
2. **100% Semantic CSS Variables (Zero Hardcoded `#hex` in TSX)**: Never write `#0c0c0e`, `#16161a`, `#f5f5f7`, `#38bdf8`, `bg-black`, `bg-slate-900`, or `bg-zinc-950` inside reusable template JSX. Bind every surface, border, text color, and channel badge strictly to CSS variables (`var(--background)`, `var(--surface)`, `var(--foreground)`, `var(--primary)`, `var(--highlight)`, `var(--sy-*-wash)`).
3. **Inverted Monochrome Pill CTA Discipline**: Reserve inverted ivory pills (`#f5f5f7` fill + `#0c0c0e` ink in Dark = `18.63:1 AAA`; `#101014` fill + `#ffffff` ink in Light = `19.04:1 AAA`) for one primary action per section (`Generate Speech`, `Start Free Studio`, `Export Master WAV`). Pair secondary actions with `1px` outlined pills (`.sy-btn-outline`). Never saturate primary CTAs with neon gradients.
4. **Quiet `Instrument Serif` Display + `Plus Jakarta Sans` UI + `JetBrains Mono` Telemetry**: Render hero and studio headlines in `Instrument Serif` at weight `400` (`-0.02em` tracking, never bolded), body prose and controls in `Plus Jakarta Sans` (`15px–16px / 1.5`), and EVERY sample rate (`48.0 kHz`), TTFB latency (`118 ms`), timestamp (`00:14.2`), character counter, and slider percentage in `.sy-mono` (`JetBrains Mono` + `tabular-nums`).
5. **Specular Deck Hairline & `0.75rem` Geometry**: Frame flagship console decks at `0.75rem` (`12px`) with `box-shadow: var(--sy-shadow-deck)` featuring `inset 0 1px 0 rgba(255, 255, 255, 0.14)` top specular lighting. Keep inputs at `0.5rem` (`8px`) and reserve full pills (`9999px`) for CTA buttons, voice selector chips, play controls, and range thumbs.
6. **Procedural `devicePixelRatio`-Crisp `<canvas>` Waveforms (`WaveformSynthesisCanvas.tsx`)**: Render live oscillating multi-harmonic audio bars on a `<canvas>` scaled by `window.devicePixelRatio`. Pause animation automatically when scrolled offscreen via `IntersectionObserver` (`[data-offscreen="true"]`), and render crisp static harmonic bars immediately when `prefers-reduced-motion: reduce` is active.
7. **Interactive Timbre & Voice Persona Lab (`VoiceTimbreControls.tsx`)**: Provide selectable studio voice personas (`Narrator`, `Broadcast`, `Studio`, `Multilingual`), keyboard-accessible range sliders (`Stability`, `Clarity`, `Pace`) with `.sy-detent-snap` numeric readouts, live estimated TTFB latency calculation, and a primary `Generate Speech` callback.
8. **Acoustic Sky Highlight Contrast Discipline**: Whenever `#38bdf8` (`--highlight` in dark) appears as a button, active pill, or badge fill, pair it strictly with `#0c0c0e` (`var(--highlight-foreground)`) dark ink (`9.75:1 AAA`). In Light mode, `--highlight` shifts to `#0369a1` with `#ffffff` ink (`5.93:1 AA`).
9. **Global `⌘K` Studio Palette & Nested `Escape` (`CommandPalette.tsx`)**: Bind `Cmd/Ctrl+K` to `<CommandPalette />` with live instant filtering across voices, studio screens, and audio settings, `ArrowUp`/`ArrowDown` wrap navigation, `Enter` execution, and nested `Escape` (first press clears query via `stopPropagation()`, second press closes and restores focus).
10. **All 5 Registered Motion Profiles + Offscreen Pause + No-JS Safety**: Implement `waveform-oscillate`, `playhead-smooth-flow`, `slider-detent-snap`, `voice-card-lift`, and `pill-invert-press` via compositor-only `@keyframes` in `tokens.css`. Respect `[data-offscreen="true"]`, `@media (scripting: none)`, and `@media (prefers-reduced-motion: reduce)`.
11. **Verified `@phosphor-icons/react` Exclusive Iconography**: Use `@phosphor-icons/react` exclusively (`Waveform`, `Microphone`, `SpeakerHigh`, `Play`, `Pause`, `SlidersHorizontal`, `Sparkle`, `Globe`, `DownloadSimple`, `Copy`, `CheckCircle`, `WarningCircle`, `BookOpen`, `GearSix`). Never embed external stock placeholder URLs or primitive clipart SVGs of microphones/speakers.
12. **Skip Link, Independent Scroll Panes & Zero Overflow**: Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">` on every route, ship styled Loading/Empty/Error/Toast states, default mobile sidebars closed with focus restoration, and verify `0px` horizontal overflow from `390px` to `1440px`.

---

## 4. Blueprint Recipes

- **Flagship Hero Synthesis Deck**: Pair an `Instrument Serif` headline (`clamp(38px, 5vw, 68px)`, weight `400`) over low-opacity atmospheric radial studio halos with a specular `.sy-deck` card containing voice sample tabs (`Clara · Narrator`, `Orion · Broadcast`, `Maren · Studio`, `Kenji · Multilingual`), editable narration script box, Play/Pause transport pill, live `<WaveformSynthesisCanvas />`, and tabular telemetry (`118 ms TTFB`, `48.0 kHz PCM`, `29 Languages`).
- **Voice Lab Workbench**: Mount `<VoiceStudioShell />` with `<VoiceTimbreControls />` on the left and `<WaveformSynthesisCanvas />` + real-time character credit & latency readout on the right, appending new audio renders directly into the `Generations` ledger.
- **Generations Archive & Waveform Inspector**: Pair a searchable audio render table with a custom keyboard language dropdown, empty state reset button, and slide-over waveform inspector drawer displaying sample rate, timbre snapshot, and copyable streaming API cURL.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED — Hardcoded `#hex` Literals in JSX/TSX**: Never embed raw hex strings or `bg-black` / `bg-slate-900` / `bg-zinc-950` classes directly in reusable templates; use semantic CSS variables for Dark ↔ Light parity.
- **BANNED — Bolded Display Serif or Neon CTA Fills**: Never apply `font-bold` (`700+`) to `Instrument Serif` headlines or paint primary CTAs with multi-stop neon gradients (`from-indigo-500`, `from-purple-500`, `from-fuchsia-500`).
- **BANNED — Unpaused Offscreen Canvas Loops**: Never leave `requestAnimationFrame` running when the waveform canvas is offscreen or when `prefers-reduced-motion: reduce` is enabled.
- **BANNED — Clipart SVGs for Studio Hardware or Portraits**: Never draw microphones, mixing desks, or speaker portraits with primitive SVG polygons. Use procedural `<canvas>` acoustic telemetry or verified studio photography per `ASSETS.md`.
- **BANNED — External Stock Placeholder URLs & Third-Party Trademarks**: Never include external stock placeholder URLs, bare empty media boxes, or third-party company/product names anywhere in copy, schemas, or templates. Use neutral original entities (`Synthesizer`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Loomis`) and RFC 2606 domains (`example.com`).

## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw studio hardware, microphones, landscapes, or portraits using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated scrims for WCAG AA/AAA text legibility).
- **High-Craft Technical Hero Cards & Procedural Canvas**: Every audio Hero Deck MUST feature subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255, 255, 255, 0.14)` on dark decks), crisp `devicePixelRatio` procedural waveform rendering, `font-variant-numeric: tabular-nums`, interactive live voice switching and playback controls, and opaque rounded label backdrops (`rx="4"`) on any SVG overlay so text never collides.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.
