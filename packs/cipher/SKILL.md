---
name: uikit-cipher
description: Implements cohesive dark-first developer API platforms, editorial serif marketing stages, interactive multi-language SDK testers, signed webhook delivery inspectors, command palettes, auth flows, settings consoles, and delivery telemetry using the Cipher — Developer API Craft design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, dual Dark/Light parity, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "cipher"
  version: "2.2.0"
  category: "devtools-api"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/cipher-hero.webp"
---

# uikit-cipher — Master Execution Protocol (v2.2.0)

You are building production web interfaces with the **Cipher — Developer API Craft** UI Skill Pack (`tokens/` + `templates/` + `lint.json` + empirical subpage and governance specs). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application requires extended form controls or multi-route page skeletons beyond the 7 Cipher starter templates.

**ANTI-VIBECODE MANDATE:**
Never treat this pack as loose aesthetic inspiration. Apply the pitch-black obsidian luminance ladder (`#000000` -> `#0a0a0c` -> `#141517` -> `rgba(24,25,28,0.88)`), metallic silver top hairlines (`.cp-card-sheen`), cyan-ice washes (`--cp-cyan-wash`), monumental `Newsreader` editorial serif headlines (`-0.96px` H1 / `-0.05em` H2 tracking), `"ss01", "ss04", "ss05", "ss11"` OpenType UI typography, `JetBrains Mono tabular-nums` HTTP/latency metrics, full Dark & Light semantic CSS variable parity, interactive SDK & webhook workflows, compositor-only expo/panel motion, and strict media/accessibility gates **automatically on the very first pass**. The user must NEVER have to follow up with *"add animations"*, *"fix light mode"*, *"wire up the SDK tabs"*, *"add keyboard shortcuts"*, or *"replace those empty boxes"*.

---

## 1. Task-Based Read Routing

Always load `DESIGN.md`, `tokens.css`, and `lint.json` first, then load the exact companion specification files and drop-in templates for the surface you are building:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Marketing / API Stage & Pricing** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/SdkEmailTester.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Developer Console & Webhooks** | `DESIGN.md`, `APP_PATTERNS.md`, `DATA_VIZ.md`, `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/ApiConsoleShell.tsx`, `templates/WebhookDeliveryTable.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Interactive SDK Playground & Docs** | `DESIGN.md`, `APP_PATTERNS.md` (§9), `CONTENT.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/SdkEmailTester.tsx`, `templates/ScrollReveal.tsx`, `templates/StatusBadge.tsx` |
| **Telemetry & Delivery Metrics** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3–§4), `ACCESSIBILITY.md`, `tokens.css` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx`, `templates/WebhookDeliveryTable.tsx` |
| **Command Palette / Quick Search** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/CommandPalette.tsx`, `templates/ApiConsoleShell.tsx` |
| **Auth, API Key Vault & Settings** | `DESIGN.md`, `APP_PATTERNS.md` (§5–§8, §10–§11), `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/ApiConsoleShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Token Export / Design-System Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates verified against semantic CSS variables |
| **Any UI Task (Mandatory Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Verify all 7 templates + run `npx uikits-md check cipher --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

Complete all four setup actions before authoring feature components:

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`--font-inter`), `Newsreader` (`--font-newsreader`), and `JetBrains_Mono` (`--font-jetbrains-mono`) via `next/font/google`, attach all three font CSS variables to `<html>`, and apply `.cp-root` (`font-feature-settings: "ss01" 1, "ss04" 1, "ss05" 1, "ss11" 1`) to `<body>`.
2. **Import `tokens.css` and `tokens/tailwind.css`**:
   Load `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`. Confirm both the dark-first default block (`:root, [data-theme="dark"], .dark`) and the complete light-mode override block (`[data-theme="light"], .light`) are active.
3. **Install All 7 Starter Primitives**:
   Copy `templates/ApiConsoleShell.tsx`, `templates/SdkEmailTester.tsx`, `templates/WebhookDeliveryTable.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-cipher/` (`npx uikits-md add cipher --platform all --out .` installs them automatically).
4. **Peer Dependencies & Scope Boundaries**:
   - Install `@phosphor-icons/react` (`npm install @phosphor-icons/react`) — required icon library per `lint.json`.
   - Compatible with React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, and TypeScript 5+.
   - Do **not** use for native mobile runtimes (React Native) or legacy CSS-in-JS stacks that strip CSS custom properties.

---

## 3. The 12-Point Automatic First-Pass Contract

Every time you create or update UI under `uikit-cipher`, implement all 12 engineering contracts automatically on the first pass:

1. **Obsidian Luminance Ladder & 100% Semantic CSS Variables**:
   Anchor hero stages on `var(--background)` (`#000000` dark / `#fafafa` light), app workspaces and inset code panes on `var(--app-bg)` / `var(--cp-surface-deep)` (`#0a0a0c` / `#f4f4f5`), elevated cards and pricing tiers on `var(--card)` / `var(--surface)` (`#141517` / `#ffffff`), and overlays on `var(--popover)` (`#18191c` / `#ffffff`). Never hardcode dark-only hexes or raw Tailwind color palettes (`emerald-*`, `red-*`, `bg-slate-900`) inside shared React components so `[data-theme="light"]` / `.light` switches seamlessly.
2. **Metallic Silver Hairlines & Cyan-Ice Accents**:
   Frame hero API cards, SDK playgrounds, command palettes, and pricing tiers with `.cp-card-sheen` (`--cp-silver-hairline` top bevel + `--cp-sheen-diagonal` wash) and use `.cp-pill-ice` (`--cp-cyan-wash`) on compact technical pills. Reserve `var(--accent)` (`#38bdf8` dark / `#0284c7` light) for primary developer CTAs, active tabs, and focus rings.
3. **Monumental Editorial Serif + OpenType Sans + Tabular Mono Scale**:
   Render marketing H1 at `clamp(40px, 6vw, 96px)` weight `400` (`-0.96px` tracking) and section H2 at `28px -> 56px` (`-0.05em` tracking) in `Newsreader`, body prose in `Inter` with `"ss01", "ss04", "ss05", "ss11"`, and every HTTP code, latency figure, email/webhook ID, and KPI delta in `JetBrains Mono` with `font-mono tabular-nums`.
4. **Crisp Rounded Geometry (`--radius: 0.5rem`)**:
   Enforce Cipher's engineered radius ladder: `0.375rem` (`--radius-sm`, `6px`) for buttons, filter tabs, and status badges; `0.5rem` (`--radius`, `8px`) for inputs and console surfaces; `0.75rem` (`--radius-lg`, `12px`) for API cards and modal panels; `9999px` only for compact pills and `6px` status dots. Never apply `rounded-3xl`.
5. **Interactive Multi-Language SDK Playground (`templates/SdkEmailTester.tsx`)**:
   Ship working `Node`, `Go`, and `cURL` tabs, an editable test recipient field that updates live inside the rendered snippet, clipboard copy with `"Copied"` feedback (`1.6s`), and an interactive `"Test Send"` trigger emitting `200 OK`, request ID (`cph_...`), and millisecond latency (`tabular-nums`) via `role="status" aria-live="polite"`.
6. **Signed Webhook Delivery Stream (`templates/WebhookDeliveryTable.tsx`)**:
   Support `all` / `2xx` / `errors` status filtering, smooth `.cp-accordion-body` expandable `POST` endpoint + signed JSON payload inspection, semantic status tags (`var(--success)` / `var(--destructive)`), one-click `"Replay"` re-delivery updating the row live to `HTTP 200`, and a resettable empty-filter recovery state.
7. **Keyboard Command Palette (`⌘K`) & Accessible Console Shell**:
   Bind `Cmd+K` / `Ctrl+K` to `<CommandPalette />` with `ArrowUp`/`ArrowDown`/`Enter` item execution and nested `Escape` isolation. Ensure `<ApiConsoleShell />` renders the `<a href="#main-content">` skip link first, sets `aria-current="page"` on active nav items, and implements a focus-trapped, scroll-locked mobile dialog drawer with focus restoration on close.
8. **Compositor-Only Expo, Panel & Offscreen-Paused Motion**:
   Apply `--ease-expo` (`cubic-bezier(0.16, 1, 0.3, 1)`), `--ease-panel` (`cubic-bezier(0.32, 0.72, 0, 1)`), and `--ease-bento` (`cubic-bezier(0.22, 1, 0.36, 1)`). Wrap below-the-fold sections in `<ScrollReveal delayMs={...}>` (wrapping the outer container for horizontal `overflow-x-auto` tracks), pause offscreen ambient sweeps/dots via `[data-offscreen="true"]`, and honor `prefers-reduced-motion: reduce` and `@media (scripting: none)`.
9. **Complete Application State Parity & Settings Persistence**:
   Every data-backed console view MUST ship with styled **Loading Skeletons** (`.cp-skeleton`), **Empty States** (with concrete CTA), **Error Banners** (`var(--destructive-wash)` + `Retry`), and **Toast Notifications** (`role="status"`). Changes saved in Settings (default region, sender domain, webhook retry policy, theme mode) MUST visibly propagate to target screens.
10. **Mandatory Real Media & Multi-Path SVG Identity Marks**:
    Render hero hardware/studio renders, editorial covers, and avatars as verified local `<img>` files from `/media/cipher-*.webp` or `/generated/cipher-*.webp` (`complete === true && naturalWidth > 0`, explicit dimensions, `fetchPriority="high"` for LCP hero, `loading="lazy" decoding="async"` below fold). Invoke `image-generator` with the 6 brand-locked prompts in `ASSETS.md` if raster artwork is missing. Use `@phosphor-icons/react` exclusively for UI icons (`12px`–`24px`) and crisp multi-path `<svg>` marks for SSO/integration badges.
11. **Accessible Delivery Telemetry (`DATA_VIZ.md`)**:
    Bind all sparklines and throughput charts to `--chart-1`..`--chart-5`, expose `role="img"` and descriptive `aria-label` on `<Sparkline />`, pair dense multi-series charts with `<table className="sr-only">` summaries, and never rely on color alone for HTTP status codes.
12. **Brand-Safe API Samples, Responsive Proof & Pre-Flight CLI Gate**:
    Use `Cipher`, `Northstar`, `Meridian`, `cipher-sdk`, `api.example.com`, `hooks.example.com`, `cph_live_99a1...`, and RFC 2606 addresses (`dev@example.com`, `team@example.com`) exclusively. Verify zero horizontal overflow at `390×844` and `1440×900`, pass `CHECKLIST.md`, and run `npx uikits-md check cipher --dir .` + `tsc --noEmit` cleanly.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Hardcoding dark-only hexes (`#000000`, `#141517`, `#05131d`) or built-in Tailwind color scales (`bg-slate-900`, `text-emerald-400`, `bg-black/50`) inside shared templates that claim Dark ↔ Light parity—always bind semantic `var(--...)` custom properties without redundant `#hex` fallbacks.
- **BANNED**: Multi-color purple/indigo/fuchsia cyber gradients (`bg-gradient-to-r from-indigo-500`, `from-purple-500`, `border-purple-500`, `shadow-purple-500/20`) around code panes or buttons—keep optical bevels monochromatic silver and cyan-ice (`.cp-card-sheen`, `.cp-pill-ice`).
- **BANNED**: Oversized bubbly corners (`rounded-3xl`) or sluggish `filter: blur()` scroll-reveal transitions that drop frames on dark canvases.
- **BANNED**: Third-party trademarks or brand assets, borrowed SDK package names, placeholder image services (`placeholder.com`, `picsum.photos`), bare `"Image here"` blocks, ASCII arrow controls (`>`, `x`), or unstyled browser `alert()` / `confirm()` popups.
- **BANNED**: Unwired tabs, dead `"Test Send"` or `"Replay"` buttons, missing skip links, missing `prefers-reduced-motion` guards, or elements left stuck at `opacity: 0`.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.
