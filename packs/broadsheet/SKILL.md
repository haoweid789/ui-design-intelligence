---
name: uikit-broadsheet
description: Implements high-voltage dark tech magazines, chronological StoryStream feeds, saturated color-block feature stories, hardware review desks, headless editorial CMS storefronts, keyboard command palettes, auth flows, settings panels, and readership analytics using the Broadsheet — Tech Editorial design system (W3C DTCG tokens, Tailwind v4 @theme, dual Dark & Light paper parity, #3cffd0 acid-mint with #0b0d0e AAA ink, #6c2eff electric violet highlights, 1px crisp hairlines with zero soft drop shadows, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
version: "2.2.0"
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "broadsheet"
  version: "2.2.0"
  category: "media-editorial"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/broadsheet-hero.webp"
---

# uikit-broadsheet — Master Execution Protocol (v2.2.0)

You are building production technology journalism portals, chronological StoryStream newsrooms, hardware review magazines, and headless editorial CMS storefronts with the **Broadsheet — Tech Editorial** UI Skill Pack (`tokens/` + `templates/` + `lint.json` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application requires extended form controls or multi-route layout scaffolding beyond the 7 Broadsheet starter templates.

**HIGH-VOLTAGE EDITORIAL MANDATE:**
Never treat this pack as loose visual inspiration. Anchor the default canvas on near-black `#111114` (`var(--background)`), secondary slate story tiles on `#1c1c21` (`var(--surface)` / `var(--card)`), and crisp newsprint ink on `#f4f4f6` (`var(--foreground)`). Replace soft drop shadows entirely with **crisp 1px hairline borders** (`var(--border)`, `var(--primary)`, `var(--highlight)`) and **saturated color-block story tiles** (`#3cffd0` acid-mint ALWAYS paired with `#0b0d0e` AAA ink, `#6c2eff` electric violet paired with `#ffffff` ink, `#ffd60a` signal amber, `#ff4d79` hot coral). Set bold, tight-tracked headlines in `Space Grotesk`, body prose in `Inter`, and UPPERCASE timestamps, kickers, and review scores in `JetBrains Mono` with `tabular-nums`. Wire live-wire tickers with pause and offscreen guards, interactive StoryStream filtering, bookmark snap feedback, `⌘K` search, and full Dark ↔ Light Broadsheet paper parity **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md`, `tokens.css`, and `lint.json` first, then load the exact companion specifications and drop-in templates for the surface you are building:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Tech Magazine Front Page & Feature Hero** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/EditorialStreamShell.tsx`, `templates/FeatureBlockCard.tsx`, `templates/ScrollReveal.tsx`, `templates/StatusBadge.tsx` |
| **Chronological StoryStream Feed & Live Wire** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§3), `MOTION.md`, `CONTENT.md`, `tokens.css` | `templates/EditorialStreamShell.tsx`, `templates/StoryStreamTimeline.tsx`, `templates/StatusBadge.tsx`, `templates/CommandPalette.tsx` |
| **Hardware Reviews, Scores & Long-Form Articles** | `DESIGN.md`, `APP_PATTERNS.md` (§4, §10), `ASSETS.md`, `CONTENT.md`, `tokens.css` | `templates/FeatureBlockCard.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Headless Editorial CMS Desk & Schema Studio** | `DESIGN.md`, `APP_PATTERNS.md` (§2–§6, §9), `DATA_VIZ.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/EditorialStreamShell.tsx`, `templates/CommandPalette.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Readership Velocity & Subscriber Telemetry** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3–§4, §10), `tokens.css` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Reader Membership, Paywall Pricing & Auth** | `DESIGN.md`, `APP_PATTERNS.md` (§7–§8), `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `tokens.css` | `templates/EditorialStreamShell.tsx`, `templates/FeatureBlockCard.tsx`, `templates/StatusBadge.tsx` |
| **Newsroom Settings, Alerts & Publishing Forms** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §9–§10), `ACCESSIBILITY.md`, `CONTENT.md`, `tokens.css` | `templates/EditorialStreamShell.tsx`, `templates/StatusBadge.tsx` |
| **Token Export / Design-System Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates bound strictly to semantic CSS variables |
| **Any UI Task (Mandatory Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Run `npx uikits-md check broadsheet --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

Complete all four setup steps before authoring application views:

1. **Load Typefaces in `src/app/layout.tsx`**:
   Import `Space_Grotesk` (`--font-space-grotesk`, weights `500`, `600`, `700`), `Inter` (`--font-inter`, weights `400`, `500`, `600`, `700`), and `JetBrains_Mono` (`--font-jetbrains-mono`, weights `400`, `500`, `600`, `700`) via `next/font/google`, attach all three CSS variable classes to `<html>`, and apply `.bs-root bg-[var(--background)] text-[var(--foreground)] antialiased` to `<body>`.
2. **Import `tokens.css` & `tokens/tailwind.css`**:
   Place `@import "./uikit-broadsheet.tokens.css";` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`. Default `:root` mounts dark Broadsheet tokens (`#111114`), while `[data-theme="light"]` / `.light` switches cleanly to broadsheet paper (`#fafaf9` / `#ffffff` / `#111114` / `#0f766e`).
3. **Install All 7 Starter Templates**:
   Copy `EditorialStreamShell.tsx`, `StoryStreamTimeline.tsx`, `FeatureBlockCard.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-broadsheet/` (`npx uikits-md@latest add broadsheet --platform all --out .`).
4. **Peer Dependencies**:
   Install `@phosphor-icons/react` alongside `react` and `react-dom`. Do not mix alternative icon libraries or bare ASCII/emoji controls.

---

## 3. First-Pass Mandatory Execution Rules (12 Rules)

Every interface built under `uikit-broadsheet` MUST fulfill all 12 rules automatically on the first pass:

1. **Dark-First Editorial Canvas with Broadsheet Paper Parity**:
   Anchor default screens on `#111114` (`var(--background)`), recessed CMS workspaces on `#0b0b0e` (`var(--app-bg)`), slate story cards on `#1c1c21` (`var(--surface)` / `var(--card)`), and crisp newsprint copy on `#f4f4f6` (`var(--foreground)`). Bind 100% of TSX styling to CSS custom properties—zero hardcoded `#hex` utilities—so `[data-theme="light"]` (`#fafaf9` paper, `#ffffff` card, `#111114` ink, `#0f766e` deep mint-teal) switches seamlessly with AA/AAA contrast.
2. **Mandatory AAA Ink Pairing on Acid-Mint (`#3cffd0`) & Electric Violet (`#6c2eff`)**:
   Whenever `#3cffd0` (`var(--primary)` / `var(--bs-tile-mint)`) fills a button, active pill, or feature block, pair it exclusively with `#0b0d0e` (`var(--primary-foreground)` / `var(--bs-tile-mint-ink)`, **15.22:1 AAA**)—NEVER white ink. Whenever `#6c2eff` (`var(--highlight)` / `var(--bs-tile-violet)`) fills a block, pair it with `#ffffff` (`var(--highlight-foreground)`, **6.05:1 AA**). For small violet text over dark `#111114`, read `var(--bs-violet-text)` (`#b794ff`, **7.80:1 AAA**).
3. **Zero Soft Drop Shadows — Hairline & Color-Block Elevation Only**:
   Communicate hierarchy exclusively through `1px` crisp hairline borders (`var(--border)`, `var(--primary)`, `var(--bs-border-strong)`) and saturated solid color blocks (`FeatureBlockCard` variants `mint`, `violet`, `amber`, `coral`, `spotlight`). Never apply `shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`, or decorative glow washes.
4. **Nested Broadsheet Corner Geometry**:
   Use `1.25rem` (`20px`, `var(--radius)`) on standard StoryStream tiles, panels, and dialogs; `1.5rem` (`24px`, `var(--radius-feature)` / `var(--radius-btn)`) on saturated feature cards and primary CTA buttons; `0.25rem` (`4px`, `var(--radius-input)` / `var(--radius-sm)`) on typewriter inputs and nested image frames; and `9999px` (`rounded-full`) on category pills and status tags. Never use `rounded-2xl` or `rounded-3xl` utility classes.
5. **Dual-Register Editorial Typography (`Space Grotesk` + `JetBrains Mono` + `Inter`)**:
   Set bold masthead and cover headlines in `Space Grotesk` (`font-display` / `.bs-display`) with tight negative tracking (`-0.03em`) and compressed leading (`0.94`–`1.08`). Set body decks and long-form articles in `Inter` (`1.55`–`1.65` line-height). Set EVERY kicker, timestamp (`14:42 UTC`), category label, byline meta, and review score (`9.2 / 10`) in UPPERCASE `JetBrains Mono` with `tabular-nums` and `+0.09em` tracking (`.bs-mono-caps`).
6. **Chronological StoryStream Feed (`StoryStreamTimeline.tsx`)**:
   Anchor vertical feeds on a `1px` dashed ultraviolet rail (`border-l border-dashed border-[var(--bs-rail)]`) with left-aligned mono timestamps, desk filter pills (`aria-pressed`), live text search, saved-queue filter, bookmark snap feedback (`.bs-bookmark-snap`), safe clipboard permalink copy, and an empty state with a working `"Reset Stream Filters"` CTA.
7. **Live-Wire Ticker with Pause & Offscreen Guard (`EditorialStreamShell.tsx`)**:
   Render continuous breaking-wire headlines inside `.bs-ticker-track` with an accessible pause/resume button (`aria-pressed`), pause-on-hover, `IntersectionObserver` offscreen pause (`data-offscreen="true"`), and complete halt under `prefers-reduced-motion: reduce`.
8. **Color-Block Feature Architecture (`FeatureBlockCard.tsx`)**:
   Interleave saturated color-block cards (`mint`, `violet`, `amber`, `coral`, `spotlight`) alongside slate tiles to pace the editorial rhythm. Frame nested photography inside `4px` (`var(--radius-sm)`) `1px` bordered containers (`var(--bs-image-frame)`) with static imagery on hover (headline color shift or underline carries hover feedback).
9. **Keyboard Command Palette (`⌘K`) & Nested Escape Hygiene**:
   Bind `Cmd+K` / `Ctrl+K` to `<CommandPalette />` with `ArrowDown`/`ArrowUp`/`Enter`/`Esc` navigation. Give every modal, palette, and mobile navigation drawer `role="dialog"`, `aria-modal="true"`, focus restoration to the triggering button, and nested `Escape` dismissal (`e.stopPropagation()`).
10. **Compositor-Only Motion & Bulletproof Reveals (`ScrollReveal.tsx`)**:
    Animate exclusively `transform` and `opacity` using Broadsheet's 5 motion signatures (`headline-slam-in`, `story-tile-border-pop`, `stream-ticker-glide`, `bookmark-snap`, `category-pill-shift`). Wrap below-the-fold sections in `<ScrollReveal />` with `html.js-ready` no-JS visibility safety, mount viewport detection, passive scroll fallback, and outer-wrapper discipline for horizontal rails.
11. **Complete 4-State Application Parity**:
    Ship every feed, CMS schema table, and analytics strip with flat hairline **Loading Skeletons** (`.bs-skeleton`), **Empty States** (dashed hairline card + primary reset CTA), **Error / Correction Banners** (`var(--destructive-border)` + `Retry`), and **Toast / Status Announcements** (`role="status" aria-live="polite"`).
12. **Skip Link, Brand Hygiene & Zero Placeholders**:
    Include `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element on every route. Use `@phosphor-icons/react` exclusively, neutral original publication names (`Broadsheet`, `Northstar Press`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`), RFC 2606 domains (`example.com`), verified local media or procedural flat editorial swatches per `ASSETS.md`, and pass `npx uikits-md check broadsheet --dir .` + `tsc --noEmit`.

---

## 4. Blueprint Recipes (Quick Reference)

- **Flagship Tech Magazine Front Page**: `<EditorialStreamShell>` (live-wire ticker + hairline masthead) + 2-column `<FeatureBlockCard variant="mint">` & `<FeatureBlockCard variant="violet">` hero band + 12-column editorial layout pairing `<StoryStreamTimeline>` (8 cols) with a right-hand hardware review verdict stack + readership `<Sparkline>` telemetry rail (4 cols).
- **Headless Editorial CMS Desk**: `<EditorialStreamShell>` (`CMS Desk` active) + structured document schema filter table + live `<Sparkline>` webhook/API throughput strip + `<CommandPalette>` (`⌘K`) schema switcher + split draft preview drawer.
- **Long-Form Review & Dispatch Reader**: `<EditorialStreamShell>` + full-width `<ScrollReveal variant="headline">` Space Grotesk display title + `<StatusBadge tone="review" label="SCORE 9.2" />` + `1px` framed `16:9` hero photograph + `68ch` Inter reading column with pull quotes + chronological related StoryStream footer.
- **Complete 11-Screen Architecture**: Read `APP_PATTERNS.md` for full copy-paste recipes across Landing, Workspace, List/Activity, Detail, Settings, Docs/API, Pricing, Auth, Create/Edit Form, Empty/Loading/Error States, and Footer.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED**: White text (`#ffffff`) placed over `#3cffd0` acid-mint fills (`1.29:1` fails WCAG)—always use `var(--primary-foreground)` (`#0b0d0e`, `15.22:1 AAA`).
- **BANNED**: Soft drop shadows (`shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`) or glassmorphic blur cards—Broadsheet elevates strictly with `1px` hairlines and solid color blocks.
- **BANNED**: Generic vibecode gradients (`bg-gradient-to-r from-indigo-500`, `from-purple-500`, `from-fuchsia-500`, `to-pink-500`), `rounded-3xl`, or hardcoded `bg-zinc-950` / `bg-slate-900` utilities (`lint.json` fails immediately).
- **BANNED**: Lowercase mono metadata or unaligned non-tabular timestamps/scores—always apply `.bs-mono-caps` (`font-mono uppercase tabular-nums tracking-[0.09em]`).
- **BANNED**: Unpaused infinite tickers when offscreen or under `prefers-reduced-motion: reduce`, or individual `<ScrollReveal>` wrappers inside horizontal `overflow-x-auto` carousels.
- **BANNED**: Any third-party publication, CMS, or SaaS trademarks, external stock placeholder image services, bare empty placeholder boxes, or non-Phosphor icon sets.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.
