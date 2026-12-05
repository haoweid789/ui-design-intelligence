---
name: uikit-solis
description: Implements warm cream-parchment biometric wellness dashboards, sleep architecture panels, live SVG recovery rings, Cmd+K biometric command palettes, editorial health landings, preventive clinic portals, auth flows, settings consoles, and clinical data-viz using the Solis — Biometric Wellness design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, dual Light & Espresso-Night Dark mode, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and governance/eval specs).
version: "2.2.0"
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "solis"
  version: "2.2.0"
  category: "health-wellness"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/solis-hero.webp"
---

# uikit-solis — Master Execution Protocol (v2.2.0)

You are building UI with the **Solis — Biometric Wellness** UI Skill Pack (`tokens/` + `templates/` + governance and evaluation specifications). Pair with `registry/backbone/` (`uikit-backbone`) when full multi-page application scaffolding is requested.

**WARM PARCHMENT BIOMETRIC MANDATE:**
Never treat this pack as loose mood inspiration. Deliver calm, editorial biometric wellness interfaces anchored on warm cream parchment (`#f7f1e8`), crisp `#ffffff` reading cards, espresso ink (`#2f241f`), stone muted metadata (`#5d554d`), `Instrument Serif` regular-weight display headlines, earth clay (`#6b443d`), ochre (`#bc924c`), and deep botanical forest (`#224228`) surfaces, a single decisive cobalt primary CTA (`#2a72de` with `#ffffff` ink), and live animated recovery rings **automatically on the very first pass**. The user must never have to follow up with *"add animations"*, *"support dark mode"*, *"fix mobile drawers"*, or *"replace missing media"*.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md` and `tokens.css` first, then load the companion specifications and starter templates matching the requested surface:

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Editorial Wellness Landing** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/BiometricScoreRing.tsx`, `templates/StatusBadge.tsx` |
| **Daily Readiness & Sleep App** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§4), `MOTION.md`, `DATA_VIZ.md`, `tokens.css` | `templates/WellnessAppShell.tsx`, `templates/BiometricScoreRing.tsx`, `templates/SleepStagesPanel.tsx`, `templates/CommandPalette.tsx` |
| **HRV, Recovery & Trend Analytics** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3–§4, §10), `tokens.css` | `templates/Sparkline.tsx`, `templates/SleepStagesPanel.tsx`, `templates/BiometricScoreRing.tsx`, `templates/StatusBadge.tsx` |
| **Member Onboarding & Auth** | `DESIGN.md`, `APP_PATTERNS.md` (§8, §9), `ACCESSIBILITY.md`, `CONTENT.md` | `templates/ScrollReveal.tsx`, `templates/StatusBadge.tsx` |
| **Sensor Calibration & Settings** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §9, §10), `ACCESSIBILITY.md`, `tokens.css` | `templates/WellnessAppShell.tsx`, `templates/StatusBadge.tsx`, `templates/CommandPalette.tsx` |
| **Clinical Docs, Science & Pricing** | `DESIGN.md`, `APP_PATTERNS.md` (§6, §7, §11), `CONTENT.md`, `ASSETS.md` | `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Token Export / Design Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates verified against semantic CSS custom properties |
| **Any UI Task (Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | All 7 templates checked across Light & Espresso-Night Dark modes |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Load Fonts in `src/app/layout.tsx`**:
   Register `Instrument_Serif` (`weight: ["400"]`, `style: ["normal", "italic"]`, `--font-instrument-serif`), `Inter` (`--font-inter`), and `JetBrains_Mono` (`--font-jetbrains-mono`) via `next/font/google`, attach all three font variable classes to `<html>`, and place `.sl-root` on `<body>`.
2. **Import `tokens.css` and `tokens/tailwind.css`**:
   Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`. This activates Light (`:root, [data-theme="light"], .light`) and Espresso-Night Dark (`[data-theme="dark"], .dark`), all semantic `--sl-*` variables, and compositor `@keyframes`.
3. **Install All 7 Starter Primitives**:
   Copy `templates/WellnessAppShell.tsx`, `templates/BiometricScoreRing.tsx`, `templates/SleepStagesPanel.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-solis/` (installed automatically via `npx uikits-md@latest add solis`).
4. **Peer Dependencies & Scope Boundaries**:
   - Required dependencies: `react`, `react-dom`, `@phosphor-icons/react`.
   - Do **not** apply Solis to high-frequency trading terminals, arcade entertainment HUDs, or heavy neon-dark entertainment catalogs where warm parchment pacing clashes with dense real-time alerts.

---

## 3. First-Pass Mandatory Execution Rules (12 Concrete Rules)

Every interface built under `uikit-solis` MUST satisfy all 12 rules on the first pass:

1. **Warm Cream Parchment Ground & Zero Hardcoded Hexes**: Anchor the page canvas to `bg-[var(--background)]` (`#f7f1e8` light / `#141210` dark), secondary bands to `bg-[var(--app-bg)]` (`#efe6db` / `#191613`), and elevated editorial cards to `bg-[var(--card)]` (`#ffffff` / `#1e1b18`). Never hardcode `#hex` values in TSX utilities or inline styles so Light and Espresso-Night Dark toggle cleanly.
2. **Instrument Serif Display + Inter Prose + JetBrains Mono Biometrics**: Set editorial hero titles and section headings in `.sl-display` (`Instrument Serif`, weight `400`, tight `-0.025em` to `-0.04em` tracking, never bolded); set UI navigation and body prose in `Inter` (`15px`–`16px`, `line-height: 1.55`); lock every score, HRV millisecond value, heart rate, temperature delta, and duration in `font-mono tabular-nums` (`JetBrains Mono`).
3. **Single Decisive Action Cobalt Discipline**: Reserve `--primary` / `--accent` (`#2a72de` light with `#ffffff` ink; `#5c9dff` dark with `#141210` ink) strictly for primary conversion CTAs, active ring sweeps, and focus-visible rings. Use warm espresso-stone buttons (`.sl-btn-stone`) or parchment-outlined pills for secondary actions so cobalt retains visual authority.
4. **Earth & Botanical Surface Blocking (Never Garish Gradients)**: Pace long editorial pages and dashboards through three calm surface worlds — warm cream parchment (`--background`), deep botanical forest highlight bands (`.sl-forest-band`, `#224228`), and warm espresso-charcoal editorial bookends (`--sl-dark-band`, `#1b1815`) — accented by earth ochre (`--sl-ochre`) and clay (`--sl-clay`) for scores, sleep stages, and tags rather than decorative buttons.
5. **Full-Pill Buttons & Soft `1rem` Card Geometry**: Render every button, tab switcher, stage filter, and status badge as a full pill (`rounded-full` / `var(--radius-pill)`), paired with tactile active press feedback (`active:scale-95`), `1rem` (`16px`) cards (`rounded-[var(--radius)]`), `0.75rem` (`12px`) form inputs, and `1.5rem` (`24px`) botanical hero bands. Never exceed `1.5rem` card radius (`rounded-3xl` is blocked by `lint.json`).
6. **Live Animated Recovery Rings & Nocturnal Hypnograms**: Present core readiness, sleep, and activity metrics through `<BiometricScoreRing>` (`ring-arc-sweep` SVG arc + `metric-count-ease` tabular score + `breath-halo-pulse` ambient ring) and `<SleepStagesPanel>` (interactive Deep / REM / Light / Awake breakdown with contextual insight switching).
7. **Collapsible Biometric Workspace Shell & `⌘K` Command Palette**: Compose application screens inside `<WellnessAppShell>` featuring a horizontally collapsible desktop navigation rail, mobile slide-over dialog drawer with focus restoration, sticky parchment top bar, and global `Cmd/Ctrl+K` `<CommandPalette>` for jumping between metrics, journal tags, and sensor settings.
8. **Whisper-Soft Layered Elevation**: Use `--sl-shadow-card` (three low-opacity espresso-tinted layers) on resting white cards and hairline borders (`border-[var(--border)]`) on parchment bands. Never stack heavy black drop shadows (`shadow-2xl` is banned).
9. **Compositor-Only Motion, Offscreen Pause & No-JS Safety**: Apply `<ScrollReveal>` (`parchment-drift-in`, `520ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`) with `html.js-ready` + `@media (scripting: none)` visibility guarantees, wrap outer horizontal rails rather than individual offscreen cards, pause `.sl-breath-halo` and `.sl-skeleton` automatically via `[data-offscreen="true"]`, and respect `prefers-reduced-motion: reduce`.
10. **Keyboard-First Controls & Nested Escape Hygiene**: Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to biometric overview</a>` first on every screen; support `Cmd/Ctrl+K`, `ArrowUp`/`ArrowDown`, `Enter`, and nested `Escape` (`stopPropagation`) across modals, command palettes, and mobile drawers with `2px solid var(--focus-ring)` rings.
11. **Complete Async, Clinical & Empty State Coverage**: Ship every biometric feed and journal list with calm parchment `.sl-skeleton` loading frames, helpful sensor-syncing empty states, inline validation copy (`var(--destructive)`), retryable sync banners, and non-alarmist clinical guidance per `CONTENT.md`.
12. **Verified Iconography & Palette-Locked Visual Media**: Use `@phosphor-icons/react` exclusively for UI iconography and procedural SVG/Canvas or palette-locked generated photography (`ASSETS.md`) for editorial banners and sensor visuals. Never ship unverified stock placeholder domains or bare text stubs.

---

## 4. Blueprint Recipes (Quick Reference)

- **Hero Biometric Statement**: Warm parchment canvas (`bg-[var(--background)]`), `Instrument Serif` `<h1>` (`text-[44px] sm:text-[64px] lg:text-[80px] leading-[1.06] tracking-[-0.03em]`), concise `Inter` subhead (`max-w-[54ch] text-[var(--sl-ink-soft)]`), single cobalt pill CTA (`.sl-btn-primary px-6 py-3`), and three `<BiometricScoreRing>` tiles (`Readiness 88`, `Sleep 84`, `Activity 91`).
- **Botanical Feature Band**: Full-width `.sl-forest-band` (`#224228` background, `#f5efe6` display headline, muted botanical copy, cream-filled pill CTA with espresso ink, and paired sensor lifestyle frame).
- **Daily Recovery Workspace**: `<WellnessAppShell>` + top 3-up `<BiometricScoreRing>` row + 2-column split (`<SleepStagesPanel>` left + HRV & Resting Heart Rate `<Sparkline>` cards right) + interactive morning journal check-in strip.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED**: Cold pure-white (`#ffffff`) full-page backgrounds as the default canvas — warm parchment (`#f7f1e8`) is the resting ground; white is reserved for elevated cards.
- **BANNED**: Pure black (`bg-black`), cold slate dark mode (`bg-slate-950`, `bg-zinc-950`), `shadow-2xl`, `rounded-3xl`, or multi-stop neon/indigo/purple/pink gradients.
- **BANNED**: Putting earth ochre (`#bc924c`) or olive (`#224228`) on primary conversion CTAs, or putting action cobalt (`#2a72de`) on decorative charts/links where it competes with the single primary button.
- **BANNED**: Setting body paragraphs in `Instrument Serif` or applying `font-bold` to `Instrument Serif` display titles (scale creates editorial authority, not synthetic faux-bold strokes).
- **BANNED**: Hardcoded `#hex` colors in React templates, bare text stubs in image frames, unverified stock image domains, or any third-party brand names, logos, or product trademarks.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.
