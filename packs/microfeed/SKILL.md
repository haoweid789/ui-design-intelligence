---
name: uikit-microfeed
description: Implements monochrome content-first social streams, 640px hairline conversation rails, instant reply composers, verified author badges, keyboard command palettes, mentions inboxes, settings panels, and activity telemetry using the Microfeed — Social Stream design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, dual Light/Dark mode, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "microfeed"
  version: "2.2.0"
  category: "social-stream"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/microfeed-hero.webp"
---

# uikit-microfeed — Master Execution Protocol (v2.2.0)

You are building production text-first social streams, community conversation feeds, mentions inboxes, and creator reply shells with the **Microfeed — Social Stream** UI Skill Pack (`tokens/` + `templates/` + `lint.json` + subpage and governance specs). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application needs extended form primitives or multi-route scaffolding beyond the 7 Microfeed starter templates.

**ANTI-VIBECODE MANDATE:**
Never wrap individual posts in heavy drop-shadow cards or loud neon gradients. Apply Microfeed's pure `#ffffff` stream canvas (`#101010` in `.dark`), subtle `#fafafa` composer and field surfaces (`#181818` in `.dark`), ultra-crisp `1px` `#e5e5e5` hairline dividers (`#262626` in `.dark`), jet `#0a0a0a` typography and solid black pill CTAs (`#f5f5f5` inverted pill with `#101010` ink in `.dark`), verified `#2563eb` cobalt links and badges (`#60a5fa` in `.dark`), `15px`/`21px` `Inter` reading cadence with `JetBrains Mono` `tabular-nums` counters, GPU-composited micro-motion, and full Light/Dark parity **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md`, `tokens.css`, and `lint.json` first, then load the exact companion specifications and drop-in templates for the surface you are building:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Centered 640px Stream Shell & Landing** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/SocialStreamShell.tsx`, `templates/HairlinePostFeed.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Following / For You / Media Feed** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§2), `MOTION.md`, `tokens.css` | `templates/HairlinePostFeed.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Instant Post & Reply Composer** | `DESIGN.md`, `APP_PATTERNS.md` (§3, §9), `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/ReplyComposerModal.tsx`, `templates/StatusBadge.tsx` |
| **Mentions, Replies & Activity Inbox** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4, §10), `CONTENT.md`, `tokens.css` | `templates/HairlinePostFeed.tsx`, `templates/StatusBadge.tsx`, `templates/CommandPalette.tsx` |
| **Stream Command Palette (`⌘K`)** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `ACCESSIBILITY.md`, `MOTION.md`, `tokens.css` | `templates/CommandPalette.tsx`, `templates/SocialStreamShell.tsx` |
| **Creator Verification, Auth & Settings** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7–§8), `ACCESSIBILITY.md`, `CONTENT.md`, `tokens.css` | `templates/SocialStreamShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Conversation Velocity & Analytics** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§1–§2), `tokens.css` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Token Export / Design-System Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates bound strictly to semantic CSS custom properties |
| **Any UI Task (Mandatory Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Run `npx uikits-md check microfeed --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Load Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`weight: ["400", "500", "600", "700", "800"]`, `--font-inter`) and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, `--font-jetbrains-mono`) via `next/font/google`, attach both variable classes to `<html>`, and set `.mf-root bg-[var(--background)] text-[var(--foreground)] antialiased` on `<body>`.
2. **Import `tokens.css` & `tokens/tailwind.css`**:
   Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`. Verify Light (`:root, [data-theme="light"], .light`) and Dark (`[data-theme="dark"], .dark`) variable blocks, keyframes, `.mf-reveal`, `[data-offscreen="true"]`, and `@media (forced-colors: active)` remain intact.
3. **Install All 7 Starter Primitives**:
   Copy `templates/SocialStreamShell.tsx`, `templates/HairlinePostFeed.tsx`, `templates/ReplyComposerModal.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-microfeed/` (`npx uikits-md add microfeed --platform all --out .`).
4. **Dependencies & Scope Boundaries**:
   - Peer dependencies: `react`, `react-dom`, `@phosphor-icons/react`.
   - Use `@phosphor-icons/react` exclusively (`weight="regular"` for inactive rail items and post actions; `weight="fill"` for active rail links, liked hearts, and verified cobalt checks).

---

## 3. The 12-Point Automatic First-Pass Contract

1. **Monochrome Hairline Architecture**:
   Anchor feeds on pure `var(--background)` (`#ffffff` light / `#101010` dark) inside a centered `640px` column framed by `1px solid var(--mf-border-column)`. Separate post rows strictly with `1px solid var(--border)` (`#e5e5e5` / `#262626`) hairlines — never box individual posts in floating cards or drop shadows.
2. **AAA Jet Black Pill CTAs & Inverted Dark Pills**:
   Reserve solid `var(--primary)` pill buttons (`#0a0a0a` with `#ffffff` ink in Light mode, `19.8:1` AAA; `#f5f5f5` with `#101010` ink in Dark mode, `17.5:1` AAA) for the single primary action per view (`Publish`, `New post`, `Upgrade`).
3. **Restrained Cobalt Accent Discipline**:
   Limit `var(--highlight)` (`#2563eb` light / `#60a5fa` dark) strictly to verified author checks, topic tags, `@mentions`, and keyboard focus rings. Keep `#fef08a` / `#14330c` trending markers strictly on promoted topic chips.
4. **15px / 21px Reading Rhythm & `tabular-nums`**:
   Set body copy, post text, and rail labels at `15px` (`21px` line-height), distinguishing hierarchy through font weight (`600` author name vs. `400` post text) and contrast rather than size jumps. Enforce `font-mono tabular-nums` on every like count, reply count, repost total, timestamp, and character counter.
5. **Instant Composer & Inline Reply Flow**:
   Provide real state for posting new entries directly into the top of the `640px` rail (`mf-row-insert`), replying inline or through `<ReplyComposerModal />`, tracking remaining character count, and validating empty or over-limit submissions with `role="alert"`.
6. **Live Micro-Interactions on Every Post Row**:
   Connect `aria-pressed` Heart likes (`.mf-heart-pop` with `var(--mf-like)` fill), Repost toggles (`.mf-repost-snap` with `var(--mf-repost)` emerald ink), inline Reply drawer expansion, and clipboard permalink copying with `"Copied"` feedback.
7. **Zero Hardcoded Hex Inside Reusable Templates**:
   Read every color from semantic CSS custom properties (`var(--background)`, `var(--surface)`, `var(--foreground)`, `var(--border)`, `var(--primary)`, `var(--highlight)`) with zero hardcoded `#hex` values or Tailwind zinc/neutral dark utilities so Light and Dark modes flip cleanly.
8. **Keyboard Command Palette (`⌘K`) & Nested Escape**:
   Bind `Cmd+K` / `Ctrl+K` to `<CommandPalette />` with `↑`/`↓`/`Enter`/`Esc` keyboard navigation. Every modal, dropdown, and drawer enforces `role="dialog"`, `aria-modal="true"`, focus restoration, and capture-phase nested `Escape`.
9. **Compositor-Only Motion & Reduced-Motion Guards**:
   Animate only `transform` and `opacity` across all five signature motion profiles (`like-heart-pop`, `post-row-insert`, `repost-spin-snap`, `composer-sheet-rise`, `tab-underline-glide`), pause ambient pulse dots under `[data-offscreen="true"]`, and obey `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)`.
10. **Complete 4-State Stream Coverage**:
    Ship loading hairline skeletons, empty-filter panels with a working reset button, error banners with a retry action, and polite live-region confirmation toasts (`role="status"`).
11. **Media Restraint & Precision Telemetry Craft**:
    Attach user images inside `8px`-rounded frames aligned to post copy (`max-width` flush with the text column, never bleeding past the avatar gutter). Render activity telemetry cards with crisp axes, opaque rounded label pills, and zero text collisions.
12. **Skip Link, Brand-Safe Sample Data & Verification**:
    Include a focusable skip link to `#main-content`, use neutral personas (`Nora Lin`, `Tomas Reed`, `Sana Khoury`, `Arbor Labs`, `example.com`), confirm `0px` horizontal overflow from `390px` to `1440px`, and pass `npx uikits-md check microfeed --dir .` + `tsc --noEmit`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Wrapping every post row in separate drop-shadow cards (`shadow-2xl`, `rounded-3xl`) or colorful gradient backgrounds (`from-indigo-500`, `from-purple-500`, `from-fuchsia-500`).
- **BANNED**: Using cobalt blue (`#2563eb`) or trending yellow (`#fef08a`) as full-width navigation fills or primary pill CTA buttons.
- **BANNED**: Hardcoding light-only hex values or `bg-zinc-950` / `bg-neutral-950` inside reusable TSX components.
- **BANNED**: Drawing physical subjects (people, cityscapes, products) with crude clipart `<svg>` polygons, or shipping external stock placeholder URLs or empty gray image boxes.
- **BANNED**: Unlabeled icon buttons, missing `aria-pressed` states on like/repost toggles, or animations lacking `prefers-reduced-motion` overrides.

---

## 5. Hero Card & Visual Craft Mandate

- **Precision Telemetry & Stream Centerpiece**: When rendering live conversation velocity, reply-depth curves, or engagement sparklines inside a hero telemetry card, apply subtle layered hairline framing, labeled time axes, `font-variant-numeric: tabular-nums` KPI readouts, and opaque rounded badge pills (`rx="4"`) so SVG annotations never overlap grid lines or adjacent labels.
- **Real Interactive Utility Above the Fold**: Pair the monochrome hero telemetry module with a live instant post composer and active stream tabs so visitors can publish an entry and inspect real-time metrics immediately.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.
