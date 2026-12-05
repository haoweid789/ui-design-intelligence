---
name: uikit-skylight
description: Implements airy pale-sky conversational AI assistants, frosted glass prompt boxes, multi-turn chat workbenches, persona directories, citation drawers, command palettes, auth flows, settings consoles, and token usage telemetry using the Skylight — Conversational AI design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, dual Light/Dark mode, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "skylight"
  version: "2.2.0"
  category: "ai-chat"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/skylight-hero.webp"
---

# uikit-skylight — Master Execution Protocol (v2.2.0)

You are building production conversational AI assistants, multi-turn chat workbenches, custom persona studios, grounded search interfaces, and AI lab landing pages with the **Skylight — Conversational AI** UI Skill Pack (`tokens/` + `templates/` + `lint.json` + empirical subpage & governance specs). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application requires extended form primitives or multi-route scaffolding beyond the 7 Skylight starter templates.

**ANTI-VIBECODE MANDATE:**
Never treat this pack as a loose mood board. Apply Skylight's airy pale-sky canvas (`#f4f8ff` light / `#0d111a` dark), pure white translucent surfaces (`#ffffff` / `#151c29`), quiet zinc conversation shells (`#f4f4f5` / `#0a0e16`), near-black ink (`#18181b` / `#f1f5f9`), decisive deep slate-black pill CTAs (`#0f172a` light with white ink; `#f1f5f9` dark with `#0d111a` ink), royal sky blue (`#2563eb` light / `#60a5fa` dark) reserved deliberately for the circular send action, active reasoning/search chips, and focus rings, crisp `16px` (`1rem`) rounded shells with `24px` frosted prompt composers, GPU-composited motion, and full Light/Dark parity **automatically on the very first pass**. The user must NEVER have to follow up with *"make the prompt box frosted glass"*, *"add streaming states"*, *"wire up persona filters or dark mode"*, or *"fix keyboard accessibility"*.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md`, `tokens.css`, and `lint.json` first, then load the exact companion specifications and drop-in templates for the surface you are building:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Pale-Sky Hero & Frosted Prompt Landing** | `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (§1, §11), `ASSETS.md`, `CONTENT.md`, `tokens.css` | `templates/GlassPromptComposer.tsx`, `templates/ScrollReveal.tsx`, `templates/StatusBadge.tsx` |
| **Multi-Turn Chat Companion Workspace** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §4, §10), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/ChatCompanionShell.tsx`, `templates/GlassPromptComposer.tsx`, `templates/StatusBadge.tsx`, `templates/CommandPalette.tsx` |
| **Persona & Specialist Agent Directory** | `DESIGN.md`, `APP_PATTERNS.md` (§3, §9), `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/PersonaCardGrid.tsx`, `templates/ScrollReveal.tsx`, `templates/StatusBadge.tsx` |
| **Keyboard Launcher (`⌘K`) & Quick Switch** | `DESIGN.md`, `APP_PATTERNS.md` (§2–§3), `ACCESSIBILITY.md`, `MOTION.md`, `tokens.css` | `templates/CommandPalette.tsx`, `templates/ChatCompanionShell.tsx` |
| **Model Defaults, Tone & Safety Settings** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §10), `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/ChatCompanionShell.tsx`, `templates/StatusBadge.tsx` |
| **Sign-In Card, Pricing & Research Docs** | `DESIGN.md`, `APP_PATTERNS.md` (§6–§8, §11), `ASSETS.md`, `CONTENT.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/StatusBadge.tsx` |
| **Token Throughput & Latency Analytics** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§4), `ACCESSIBILITY.md`, `tokens.css` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Token Export / Design-System Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates verified against semantic CSS variables |
| **Any UI Task (Mandatory Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Run `npx uikits-md check skylight --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

Complete all four setup steps before authoring application views:

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Plus_Jakarta_Sans` (`weight: ["400", "500", "600", "700"]`, `--font-plus-jakarta-sans`) and `JetBrains_Mono` (`weight: ["400", "500", "600", "700"]`, `--font-jetbrains-mono`) via `next/font/google`, attach both CSS variable classes to `<html>`, and apply `.sk-root bg-[var(--background)] text-[var(--foreground)] antialiased` to `<body>`.
2. **Import `tokens.css` & `tokens/tailwind.css`**:
   Place `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`. Verify both Light (`:root, [data-theme="light"], .light`) and Dark (`[data-theme="dark"], .dark`) scopes, all 5 `@keyframes`, `.sk-sky-backdrop`, `.sk-glass-composer`, `.sk-persona-card`, `.sk-reveal`, and `[data-offscreen="true"]` pause rules are intact.
3. **Install All 7 Starter Primitives**:
   Copy `templates/ChatCompanionShell.tsx`, `templates/GlassPromptComposer.tsx`, `templates/PersonaCardGrid.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-skylight/` (`npx uikits-md add skylight --platform all --out .` installs them automatically).
4. **Dependencies & Scope Boundaries**:
   - Peer dependencies: `react`, `react-dom`, `@phosphor-icons/react` (`npm install @phosphor-icons/react`, enforced by `lint.json`).
   - Import UI icons exclusively from `@phosphor-icons/react` (`weight="regular"` for controls, `weight="fill"` for active badges, sparkle emblems, stop controls, and pinned stars).
   - Compatible with React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, and TypeScript 5+.

---

## 3. The 12-Point Automatic First-Pass Contract

Every interface built under `uikit-skylight` MUST fulfill all 12 contracts on the first pass:

1. **Pale-Sky Canvas, Translucent Cards & Quiet Zinc Shells**:
   Anchor primary views on `var(--background)` (`#f4f8ff` light / `#0d111a` dark), sidebar rails and recessed navigation on `var(--app-bg)` (`#f4f4f5` light / `#0a0e16` dark), elevated cards and assistant responses on `var(--card)` (`#ffffff` / `#151c29`), and hero surfaces on `.sk-sky-backdrop` with subtle azure halo gradients (`--sk-sky-halo`).
2. **Restrained Royal Sky Blue & Decisive Near-Black Pill CTAs**:
   Reserve `var(--primary)` (`#2563eb` light with `#ffffff` ink at `5.17:1` AA; `#60a5fa` dark with `#0d111a` ink at `7.43:1` AAA) purposefully for the circular send button, active reasoning/search chips, focus rings, and key telemetry traces. Use `var(--highlight)` (`#0f172a` light / `#f1f5f9` dark) for decisive pill actions (`New Conversation`, `Start Chat`, `Create Persona`, `Sign In`).
3. **Rounded `16px` Shells & `24px` Frosted Composer Geometry**:
   Use `1rem` (`16px`, `--radius`) on persona cards, message bubbles, and modals; `1.5rem` (`24px`, `--radius-composer`) with `12px` backdrop blur on `.sk-glass-composer`; `0.75rem` (`12px`, `--radius-btn`) on form inputs and auth actions; and `9999px` (`--radius-pill`) on primary CTAs, mode toggles, and circular send buttons.
4. **Mandatory `tabular-nums` AI Telemetry**:
   Render every token count (`4.2k tok`), context window (`128k ctx`), streaming speed (`94 tok/s`), latency (`320ms`), citation index (`[1]`), and seat price (`$24/mo`) in `font-mono tabular-nums` so streaming updates never cause layout jitter.
5. **Interactive Frosted Glass Prompt Composer (`GlassPromptComposer.tsx`)**:
   Ship working `Deep Reason` and `Web Search` toggle chips (`aria-pressed`), model selector, live token counter, `Enter` to send (`Shift+Enter` for newline), focus elevation transition (`.sk-glass-composer:focus-within`), animated streaming stop state with `.sk-stream-dot`, clickable glass starter pills, and safe clipboard copy with fallback status reporting.
6. **Filterable AI Persona Directory (`PersonaCardGrid.tsx`)**:
   Wire real state for domain search, category pills (`All`, `Research`, `Writing`, `Engineering`, `Strategy`), star pinning (`aria-pressed`), starter-prompt clipboard sharing, decisive `"Start Chat"` launch buttons, and an empty state with `"Reset Persona Filters"`.
7. **100% Semantic CSS Variables Across Light & Dark**:
   Never hardcode `#f4f8ff`, `#ffffff`, `#18181b`, `#2563eb`, `#0f172a`, or dark Tailwind utility classes (`bg-black`, `bg-zinc-950`, `bg-neutral-950`) inside reusable TSX templates—always read semantic CSS variables so Light and Dark themes switch cleanly.
8. **Collapsible Zinc Rail, `⌘K` Palette & Nested Escape Hygiene**:
   Provide horizontal desktop rail collapse (`ChatCompanionShell.tsx`), mobile `role="dialog" aria-modal="true"` drawer with focus restoration, and `Cmd/Ctrl+K` `<CommandPalette />` with `↑`/`↓`/`Enter` navigation and nested `Escape` priority (clearing search text before dismissing the dialog).
9. **Compositor-Only Motion, Offscreen Pause & No-JS Safety**:
   Animate strictly GPU-composited `transform` and `opacity` properties (`--ease-sky`, `--ease-out`, `--ease-snap`), wrap below-the-fold sections in `<ScrollReveal>` (with mount viewport check, passive scroll fallback, and outer-wrapper rule for horizontal rails), pause ambient sky halos and stream pulses under `[data-offscreen="true"]`, and honor `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)`.
10. **Complete 4-State Conversational Parity**:
    Ship every conversation stream, persona directory, and usage panel with styled **Loading Skeletons** (`.sk-skeleton-bar`), **Empty States** (dashed card + reset CTA), **Error Banners** (`var(--destructive)` frame + `Retry`), and **Toast Notifications** (`role="status"`).
11. **Palette-Locked Media & Multi-Path Brand Mark Discipline**:
    Render hero illustrations, research covers, and persona avatars via verified local `<img>` assets (`/media/skylight-*.webp` or `/generated/skylight-*.webp`, `complete === true && naturalWidth > 0`) or documented semantic sky swatch tokens (`--sk-swatch-1..4`). Never ship unstyled empty boxes or external stock placeholder URLs.
12. **Universal Skip Link, Brand-Safe Copy & CLI Verification**:
    Include `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element on every route, use exclusively neutral original fixtures (`Skylight`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Loomis`, `example.com`), verify `0px` horizontal overflow at `390×844` and `1440×900`, and pass `npx uikits-md check skylight --dir .` + `tsc --noEmit`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Hardcoding light-only hex utilities (`bg-white`, `bg-[#f4f8ff]`, `text-[#18181b]`) or dark utility shortcuts (`bg-black`, `bg-zinc-950`, `bg-neutral-950`) inside shared templates that break `[data-theme="dark"]` / `.dark`.
- **BANNED**: Saturating every surface or secondary button with royal blue `#2563eb`—keep blue purposeful for the send action, active mode chips, and focus rings while primary page CTAs remain decisive near-black pills (`var(--highlight)`).
- **BANNED**: `rounded-3xl`, `rounded-2xl` (use semantic `rounded-[var(--radius)]` and `rounded-[var(--radius-composer)]`), heavy `shadow-2xl` drop shadows, or generic neon purple/indigo/fuchsia gradients (blocked by `lint.json`).
- **BANNED**: `filter: blur()` scroll reveals, individual `<ScrollReveal>` wrappers on cards inside horizontal `overflow-x-auto` carousels, or infinite animations missing `[data-offscreen="true"]` and `prefers-reduced-motion` guards.
- **BANNED**: Third-party trademarks, borrowed AI lab brand names or proof points, external stock placeholder URLs, unstyled rectangle placeholders, or native browser `alert()` / `confirm()` popups.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.
