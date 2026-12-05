---
name: uikit-beacon
description: Implements frosted obsidian command launchers, extension marketplaces, hotkey consoles, telemetry dashboards, auth flows, and atmospheric desktop landing pages using the Beacon Glass Launcher design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, full Dark & Light mode parity, 3+ compositor-only @keyframes, 7 TSX templates including GlassLauncher, StatusBadge & Sparkline, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "beacon"
  version: "2.2.0"
  category: "developer-tool"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/beacon-hero.webp"
---

# uikit-beacon — Master Execution Protocol (v2.2.0)

You are building UI with the **Beacon — Glass Launcher** UI Skill Pack (`tokens/` + `templates/` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage while preserving Beacon's unmistakable frosted obsidian visual identity.

**FROSTED LAUNCHER MANDATE:**
Never treat this pack as loose aesthetic inspiration. Craft deep `#07080a` obsidian canvases illuminated by diagonal crimson-coral `#ff6363` optical beams, translucent specular-edged `.bc-glass` launcher overlays (`backdrop-filter: blur(22px) saturate(135%)`), physical `.bc-kbd` hotkey keycaps (`⌘ Space`, `⌥ ↵`, `⇧ ⌘ V`), keyboard-navigable split command palettes, extension verification badges, and rich extension store grids **automatically on the very first pass**. The user must NEVER have to follow up with *"add keyboard navigation"*, *"fix light mode contrast"*, *"wire animations"*, or *"replace those broken images"*.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md` and `tokens.css` first, then load the exact companion specs and starter templates for the surface you are building:

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Desktop Utility / Product Landing Page** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/GlassLauncher.tsx`, `templates/HotkeyChord.tsx`, `templates/ProPricingGlass.tsx`, `templates/StatusBadge.tsx` |
| **Command Launcher / Keyboard Palette App** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§2, §9), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/GlassLauncher.tsx`, `templates/HotkeyChord.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Extension Store / Plugin Marketplace** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4, §9–§10), `DATA_VIZ.md`, `ASSETS.md`, `tokens.css` | `templates/ExtensionCard.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx`, `templates/HotkeyChord.tsx`, `templates/ScrollReveal.tsx` |
| **Telemetry Dashboard / Command Analytics** | `DESIGN.md`, `APP_PATTERNS.md` (§1, §3–§4, §10–§11), `DATA_VIZ.md`, `tokens.css` | `templates/StatusBadge.tsx` (`TelemetryCard` + `StatusBadge`), `templates/Sparkline.tsx`, `templates/ScrollReveal.tsx` |
| **Auth, Pro Cloud Sync & Hotkey Settings** | `DESIGN.md`, `APP_PATTERNS.md` (§5–§8), `ACCESSIBILITY.md`, `CONTENT.md`, `tokens.css` | `templates/HotkeyChord.tsx`, `templates/StatusBadge.tsx`, `templates/ProPricingGlass.tsx` |
| **Documentation / Release Changelog** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `templates/HotkeyChord.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Any UI Task (Final Acceptance Gate)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | All applicable templates verified with `npx uikits-md check beacon --dir .` |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`--font-inter`, weights `400`, `500`, `600`, `700`) and `JetBrains_Mono` (`--font-jetbrains-mono`, weights `400`, `500`, `600`) via `next/font/google` and attach both CSS variable classes to `<html>`.
2. **Import `tokens.css` & Optional Tailwind v4 Bridge**:
   Copy or import `tokens.css` (and optionally `tokens/tailwind.css`) into `src/app/globals.css` immediately after `@import "tailwindcss";`. This registers `:root` / `[data-theme="dark"]` / `.dark`, `[data-theme="light"]` / `.light`, all semantic shadcn/Tailwind tokens, `.bc-glass`, `.bc-kbd`, `.bc-reveal`, and the `@keyframes` suite (`bcLauncherPop`, `bcBeamPulse`, `bcKeycapSnap`, `bcSkeletonPulse`).
3. **Install All 7 Starter Primitives**:
   Ensure `templates/ScrollReveal.tsx`, `templates/GlassLauncher.tsx`, `templates/ExtensionCard.tsx`, `templates/ProPricingGlass.tsx`, `templates/HotkeyChord.tsx`, `templates/Sparkline.tsx`, and `templates/StatusBadge.tsx` exist in `src/components/uikit-beacon/` (installed automatically via `npx uikits-md add beacon --platform all --out .`).
4. **Peer Dependencies & Scope Boundaries**:
   - Peer dependencies: `react`, `react-dom`, `@phosphor-icons/react` (`npm install @phosphor-icons/react`).
   - Do **not** use this pack for native mobile frameworks (React Native/Flutter) or legacy CSS-in-JS themes that forbid CSS custom properties (`var(--...)`).

---

## 3. The 12-Point Automatic First-Pass Contract

Every time you build or modify UI under `uikit-beacon`, all 12 behaviors below MUST be implemented automatically on the first pass:

1. **Deep Obsidian Void & Semantic Dual-Mode Surfaces**: Default marketing and launcher surfaces anchor on obsidian `#07080a` (`var(--background)`) and solid bezel panels `#111215` (`var(--card)` / `var(--surface)`), wrapped by translucent frosted glass (`.bc-glass`). Bind every layout, card, input, and button to semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--border)`, `var(--accent)`, `var(--primary)`, `var(--chart-1..5)`) with zero hardcoded hex literals in TSX so `[data-theme="light"]` / `.light` and `[data-theme="dark"]` / `.dark` switch seamlessly.
2. **Specular Top-Edge Hairlines**: Give every floating glass capsule, launcher dialog, pricing card, and extension tile `1px` hairline framing (`border-[var(--border)]`) plus the specular top catchlight (`shadow-[var(--bc-specular)]` or `var(--bc-glass-shadow)`) so glass panes separate optically from pitch obsidian.
3. **Floating Frosted Top Nav Capsule**: Render marketing navbars inside a centered `rounded-[14px]` frosted `.bc-glass` capsule featuring a geometric `#ff6363` Beacon prism emblem + crisp wordmark left, keyboard-focusable navigation links center, and a high-contrast `Download` action pill with an official platform SVG mark right.
4. **Atmospheric Diagonal Crimson Beams**: Back hero sections with real diagonal optical light-shaft artwork (`/media/beacon-crimson-beams.webp` or a generated `/generated/beacon-hero-beams.webp` asset) paired with subtle `.bc-beam-pulse` luminance modulation that automatically pauses when `[data-offscreen="true"]`—never blurry rainbow CSS blobs.
5. **Bold Focused Centerpiece Typography**: Style hero `<h1>` at `clamp(36px, 4.8vw, 64px)` with `font-weight: 600`, tight `-0.02em` to `-0.035em` tracking, `line-height: 1`, `font-feature-settings: "liga" 0, "ss02", "ss08"`, crisp `var(--foreground)` fill, and centered max-`54ch` `var(--muted-foreground)` subcopy. All counters, shortcut tables, latencies, and prices MUST use `font-mono tabular-nums`.
6. **Split Command List + Live Inspector Pane**: Mirror the native Beacon launcher with `<GlassLauncher />`: top `role="combobox"` filter input (`Type to filter entries...`), instant category filter chips (`All Types`, `Commands`, `Colors`, `Extensions`), left `role="listbox"` keyboard-navigable results list (`ArrowUp` / `ArrowDown` / `Escape` filter clear), right live preview/metadata inspector, and sticky action footer (`Open ↵`, `Actions ⌘ K`).
7. **Tactile Keycap Chords & Glass Status Badges Everywhere**: Render every keyboard shortcut via `<HotkeyChord />` (`.bc-kbd` physical bevel depth + `150ms` press depression) and every extension/hotkey state (`Verified`, `Bound`, `Syncing`, `Conflict`, `Pro`) via `<StatusBadge />`.
8. **Snappy `150ms–200ms` Utility Motion & Bulletproof Reveals**: Keyboard selection glides at `150ms`, launcher overlays enter via `.bc-launcher-pop` (`200ms`, `0.985 -> 1`), keycaps depress via `.bc-keycap-snap`, and below-the-fold sections settle via `<ScrollReveal />` with mount viewport inspection (`getBoundingClientRect().top < window.innerHeight - 24`), `IntersectionObserver` fallback, horizontal-track outer wrapping, and strict `prefers-reduced-motion: reduce` compliance.
9. **Interactive Extension Store Grid & Telemetry**: Wire live search, category pills, interactive `Install` ↔ `Installed` toggles on `<ExtensionCard />` (zero layout shift), and command-frequency `<Sparkline />` + `<TelemetryCard />` tiles with accessible `sr-only` data tables.
10. **Complete App State Parity**: Every data-driven screen MUST ship with styled **Loading Skeletons** (`.bc-skeleton` matching exact row/card geometry), **Empty Results Frame** (`No matching entries` + `Clear Filters` `Esc` button), **Conflict / Sync Error Banner** (`var(--destructive)` glass strip + `Retry` button), and **Toast Notifications**.
11. **Mandatory Real Image & Official SVG Rule**: Whenever a UI slot expects diagonal crimson optical beams, desktop wallpaper, extension spotlight art, avatar emblem, or OAuth/platform icons, supply a verified local `<img>` from `public/media/` or `public/generated/` (or invoke `image-generator` with `ASSETS.md` prompts before finishing) or a crisp multi-path SVG mark. Never leave bare text glyphs, `"Image here"` blocks, or stock placeholder URLs.
12. **Universal Skip Link, Nested Escape & Zero Overflow**: Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable control on EVERY page (including standalone landing pages), ensure nested `Escape` clears filters before closing parent dialogs, verify zero horizontal overflow at `390×844` mobile and `1440×900` desktop, and clear every gate in `CHECKLIST.md`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Hardcoded dark-only `#hex` or `text-white` / `bg-black` literals inside reusable templates that break `[data-theme="light"]` / `.light` contrast—always use semantic CSS variables from `tokens.css`.
- **BANNED**: Overly puffy `rounded-3xl` bubbles, generic `bg-slate-900` dark fills, or blurry purple/indigo/fuchsia CSS gradients (`bg-gradient-to-r from-indigo-500`) masquerading as Beacon's crisp stippled crimson light beams.
- **BANNED**: Third-party trademarks or brand assets, borrowed product copy, placeholder stock URLs (`placeholder.com`, `picsum.photos`), bare `"Image here"` blocks, or single-letter text fallbacks (`"G"`, `"A"`) where official SVG marks or real rendered imagery belong.
- **BANNED**: Unresponsive keycaps, fake search bars that do not actually filter entries, stuck `opacity: 0` scroll reveals, unstyled browser `alert()`/`confirm()`, or raw ASCII glyphs in place of `@phosphor-icons/react`.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.
