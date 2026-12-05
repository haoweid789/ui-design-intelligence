---
name: uikit-monolith
description: Implements stark monochrome cloud dashboards, Cmd+K command palettes, streaming build logs, architectural product pages, auth flows, data-viz, and masked env vaults using the Monolith Stark Cloud design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Light & Dark modes, 7 CSS-variable-first TSX templates, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "monolith"
  version: "2.2.0"
  category: "cloud-infra"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/monolith-hero.webp"
---

# uikit-monolith — Master Execution Protocol (v2.2.0)

You are building production UI with the **Monolith — Stark Cloud** UI Skill Pack (`tokens/` + `templates/` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) when a project requires full 27-component and 6-page-recipe coverage.

**STARK ARCHITECTURAL MANDATE:**
Never treat this pack as loose moodboard inspiration. Deliver ultra-clean `#fafafa` light canvases (`#000000` in dark mode), crisp `#ffffff` hairline cards (`#0a0a0a` dark) separated by `1px solid var(--border)` orthogonal grid rails, `#171717` / `#000000` primary ink (`#ededed` / `#ffffff` dark), `Geist` + `Geist Mono` typography (`font-weight: 400` tight-tracked hero titles), `rounded-full` marketing CTAs contrasted against sharp `6px`–`8px` console controls, semantic-only status accents (`#50e3c2`, `#f5a623`, `#ee0000`, `#0070f3`), and full interactive keyboard choreography **automatically on the very first pass**. The user must never have to follow up with *"fix dark mode"*, *"add animations"*, *"wire keyboard navigation"*, or *"replace those broken images"*.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md` and `tokens.css` first, then load the exact companion specifications and drop-in templates for the surface you are building:

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Cloud Landing / Platform Launch** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `templates/BlueprintGridHero.tsx`, `templates/ScrollReveal.tsx`, `templates/DeployStatusPill.tsx`, `templates/Sparkline.tsx` |
| **Deployment Console / Observability** | `DESIGN.md`, `APP_PATTERNS.md`, `MOTION.md`, `DATA_VIZ.md`, `tokens.css` | `templates/DeploymentShell.tsx`, `templates/CommandPalette.tsx`, `templates/BuildLogStream.tsx`, `templates/DeployStatusPill.tsx`, `templates/Sparkline.tsx`, `templates/ScrollReveal.tsx` |
| **Auth (`/login`, `/signup`, SSO)** | `DESIGN.md`, `APP_PATTERNS.md` (§7), `ACCESSIBILITY.md`, `tokens.css` | `templates/DeployStatusPill.tsx` |
| **Env Vault, Domains & Settings** | `DESIGN.md`, `APP_PATTERNS.md` (§4–§6, §8), `ACCESSIBILITY.md`, `tokens.css` | `templates/DeploymentShell.tsx`, `templates/CommandPalette.tsx`, `templates/DeployStatusPill.tsx` |
| **Docs, Changelogs & Release Notes** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `templates/BlueprintGridHero.tsx`, `templates/ScrollReveal.tsx`, `templates/BuildLogStream.tsx` |
| **Token Sync & Design Systems** | `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | Bind all components strictly to semantic `var(--...)` custom properties |
| **Any UI Task (Final Gate)** | `CHECKLIST.md`, `ACCESSIBILITY.md`, `EVALS.md` | Every gate + `npx uikits-md check monolith --dir .` verified before reply |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Geist` (`--font-geist-sans`) and `Geist_Mono` (`--font-geist-mono`) via `next/font/google` (fallback to `Inter` + `JetBrains Mono` in non-Next projects) and attach both CSS variables to `<html>`.
2. **Import `tokens.css` and `tokens/tailwind.css`**:
   Copy `tokens.css` (and `tokens/tailwind.css` for Tailwind v4 `@theme` utilities) into `src/app/globals.css` immediately after `@import "tailwindcss";`. Never hardcode raw light-mode hex codes in JSX when a semantic token (`var(--background)`, `var(--card)`, `var(--foreground)`, `var(--border)`, `var(--accent)`) exists.
3. **Install All 7 Starter Primitives**:
   Place `templates/BlueprintGridHero.tsx`, `templates/BuildLogStream.tsx`, `templates/CommandPalette.tsx`, `templates/DeploymentShell.tsx`, `templates/DeployStatusPill.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-monolith/` (the CLI `add` command installs all seven automatically).
4. **Peer Dependencies & Scope Boundaries**:
   - Peer dependencies: `react`, `react-dom`, `@phosphor-icons/react` (`npm install @phosphor-icons/react`).
   - Do **not** apply this pack to native mobile UI toolkits (React Native / Flutter) or legacy apps locked to incompatible runtime CSS-in-JS themes.

---

## 3. The 12-Point Automatic First-Pass Contract

Every time you build or upgrade a screen under `uikit-monolith`, all 12 engineering contracts below MUST ship automatically:

1. **Stark Neutral Ground & Orthogonal Blueprint Grid (`BlueprintGridHero.tsx`)**: Anchor pages on `var(--background)` (`#fafafa` light / `#000000` dark) and `var(--card)` (`#ffffff` / `#0a0a0a`). Divide layout modules via crisp `1px solid var(--border)` orthogonal rails, `+` corner crosshair markers, and `-45deg` diagonal hatched spacer bands (`.mo-hatched-band` / `.mo-hatched-band`).
2. **Architectural Weight `400` Tight-Tracked Display Typography**: Style hero `<h1>` (`clamp(48px, 4.5vw, 64px)`) with `font-weight: 400`, `line-height: 1.04`, `"calt" 0, "rlig", "ss11"`, and tight `-0.055em` to `-0.06em` letter spacing paired with `var(--muted-foreground)` supporting copy.
3. **Marketing Pill vs Console Square Geometry Discipline**: Keep marketing hero CTAs (`Deploy now`, `Talk to sales`) in `rounded-full` pills while keeping console controls, search bars, table frames, filter tabs, log streams, and modals strictly within `6px` (`0.375rem`) to `8px` (`0.5rem`) crisp radii—never puffy `rounded-xl` / `rounded-2xl` / `rounded-3xl` cards.
4. **Pure Geometric Triangle Emblem & Brand-Safe Partner Strip**: Render Monolith's sharp geometric triangle SVG (`M12 2L2 20h20L12 2z`) beside monochrome neutral partner wordmarks (`Northstar`, `Canopy`, `Meridian`, `Solstice`, `Forge`) using RFC 2606 domains (`example.com`). Never introduce third-party trademarks or borrowed proof points.
5. **High-Signal Semantic Status Pills (`DeployStatusPill.tsx`)**: Reserve chromatic color strictly for live telemetry and status semantics: `var(--chart-3)` (`#50e3c2` Ready), `var(--chart-4)` (`#f5a623` Building with `moPulseDot` shimmer), `var(--destructive)` (`#ee0000` / `#ff4545` Error), and `var(--accent)` (`#0070f3` / `#3291ff` Edge focus & active links). Always pair indicator dots with visible text labels.
6. **Streaming Build Log Terminal (`BuildLogStream.tsx`)**: Pair deployment rows with expandable high-contrast `Geist Mono` build logs using `moLogLineIn` line arrivals (`180ms`), `tabular-nums` timestamps (`16:04:12.084`), semantic phase tags (`[build]`, `[edge]`, `[ready]`), `role="log"`, and clipboard copy confirmation (`"Copied"` for `1.8s`).
7. **Instant `Cmd+K` / `Ctrl+K` Command Palette (`CommandPalette.tsx`)**: Wire global `Cmd+K` / `Ctrl+K` navigation in every console workspace so operators jump between deployments, projects, build logs, and env vaults via `ArrowUp`/`ArrowDown`, `Enter`, and `Escape` (with clean focus restoration).
8. **Tabular Numerals & Monospace Operational Identifiers**: Apply `font-mono tabular-nums` unconditionally to commit SHAs (`9f42a1b`), region codes (`iad1`, `fra1`, `hnd1`), build durations (`18s`), request counts, latency figures, and masked secret prefixes.
9. **Masked Environment Variable Vault & Inline Validation**: Mask secret values by default (`sk_live_••••••••••••9f2a`), provide accessible Reveal/Hide (`Eye`/`EyeSlash`) + Copy buttons with `"Copied"` feedback, and display inline `var(--destructive)` validation errors directly beneath invalid inputs.
10. **Compositor-Only Motion, Viewport-Safe `ScrollReveal` & Dual-Theme Parity**: Wrap below-the-fold sections in `<ScrollReveal />` (`520ms cubic-bezier(0.22, 1, 0.36, 1)`) with immediate mount viewport checks, pause ambient shimmer when `[data-offscreen="true"]`, honor `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)`, and bind every surface to CSS custom properties so `[data-theme="dark"]` / `.dark` switches cleanly with zero orphaned light-mode hexes.
11. **Mandatory Real Image & Verified Mark Rule**: Whenever a UI slot expects a 3D prism centerpiece, architecture visual, editorial cover, avatar, or OAuth mark, supply a real local `<img>` (`public/media/monolith-prism-grid.webp` or `public/generated/monolith-*.webp`) or a crisp multi-path SVG mark. If a required raster asset is missing from `public/`, invoke your image-generation tool automatically using the brand-locked prompts in `ASSETS.md`—never leave blank boxes or text-letter stand-ins.
12. **Universal Skip Link, State Parity & Responsive Verification**: Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element on every page (including standalone landing pages), ship styled Loading Skeletons (`.mo-skeleton`), Empty States (CLI `npx monolith deploy` quickstart), Error Banners (with Retry), and Toasts, and verify `0px` horizontal overflow at `390x844` mobile and `1440x900` desktop against `CHECKLIST.md`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Neon purple/indigo/rainbow gradients (`bg-gradient-to-r from-indigo-500`), glassmorphic blobs, puffy `rounded-xl` / `rounded-2xl` / `rounded-3xl` cards, or heavy `shadow-xl` drop shadows over `#fafafa` or `#000000`.
- **BANNED**: Heavy `800`/`900` puffy display headings—Monolith headlines stay crisp architectural weight `400`–`500`.
- **BANNED**: Hardcoded light-only hex classes (`bg-white`, `bg-[#fafafa]`, `border-[#eaeaea]`, `text-[#171717]`) inside reusable components where dark mode would break; always bind to semantic CSS tokens (`var(--card)`, `var(--background)`, `var(--border)`, `var(--foreground)`).
- **BANNED**: Fake CSS gradient boxes, empty gray `"Image here"` blocks, stock placeholder URLs (`placeholder.com`, `picsum.photos`), raw single-letter logo stand-ins (`"G"`, `"M"`), or third-party trademarks and brand assets.
- **BANNED**: Unstyled browser `alert()` / `confirm()` dialogs, exposed plaintext secrets in environment tables, or static pages missing `<ScrollReveal>` and interactive keyboard states.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.
