---
name: uikit-inboxzero
description: Implements keyboard-first dark inbox workspaces, split-inbox triage queues, async video-thread clip recorders, global Cmd+K command palettes, dual-mode marketing pages, settings consoles, docs, auth flows, and comms telemetry using the Inboxzero — Velocity Comms design system (W3C DTCG tokens, Tailwind CSS v4 @theme bridge, tokens/figma-variables.json, Light & Dark modes, 7 CSS-variable-first TSX templates, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "inboxzero"
  version: "2.2.0"
  category: "productivity-comms"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  wcag: "2.2 AA"
  preview: "/previews/inboxzero-hero.webp"
---

# uikit-inboxzero — Master Execution Protocol (v2.2.0)

You are building production communications UI with the **Inboxzero — Velocity Comms** UI Skill Pack (`tokens/` + `templates/` + subpage architecture and governance specifications). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application requires extended enterprise form controls or shared page scaffolds.

**VELOCITY EXECUTION MANDATE:**
Never treat this skill pack as loose dark-mode styling. Anchor dark workspaces on deep plum-obsidian (`#0c0b10`), elevated message-list and rail panels (`#16151d` -> `#1e1c28` -> `#272434`), crisp lilac-white ink (`#f4f3f8`), subtle overhead violet crown glow (`#8b5cf6` + `#3b82f6` radial veil), WCAG-verified solid violet action fills (`#7c3aed` with `#ffffff` ink at `5.70:1 AA` in dark mode; `#6d28d9` at `7.10:1 AAA` in light mode), and calibrated cobalt highlights (`#3b82f6` / `#60a5fa` dark; `#2563eb` light) for unread indicators, inline links, and async clip controls. Wire `Inter` (`460`/`540`/`600` weights, tight negative display tracking) + `JetBrains Mono` (`tabular-nums` timestamps and `<kbd>` hints `J`, `K`, `E`, `H`, `R`, `⌘K`), compositor-only motion (`izTriageSwipeSnap`, `izKbdHintFade`, `izVioletCrownBreathe`, `izThreadPaneSlide`, `izClipWavePulse`), and full Light (`#ffffff` / `#f6f6fa` / `#16151d` / `#6d28d9`) and Dark parity **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md` and `tokens.css` first, then open the companion specs and starter templates mapped to the target task:

| User Task | Required Spec Files | Machine Tokens & Rules | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- | :--- |
| **Velocity Inbox Workspace** | `DESIGN.md`, `APP_PATTERNS.md` (§2–§4, §10), `MOTION.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css`, `lint.json` | `templates/VelocityInboxShell.tsx`, `templates/TriageMessageList.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Async Video-Thread Clips** | `DESIGN.md`, `APP_PATTERNS.md` (§4, §9), `MOTION.md`, `ASSETS.md`, `tokens.css` | `tokens/tokens.json` | `templates/AsyncClipRecorderCard.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Keyboard Triage & `⌘K` Bar** | `DESIGN.md`, `APP_PATTERNS.md` (§2–§3), `ACCESSIBILITY.md`, `MOTION.md`, `tokens.css` | `tokens/tokens.json` | `templates/TriageMessageList.tsx`, `templates/CommandPalette.tsx`, `templates/VelocityInboxShell.tsx` |
| **Marketing Landing & Pricing** | `DESIGN.md`, `APP_PATTERNS.md` (§1, §7, §11), `CONTENT.md`, `ASSETS.md`, `MOTION.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ScrollReveal.tsx`, `templates/AsyncClipRecorderCard.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Settings, Rules & Compose Forms** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §9–§10), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/VelocityInboxShell.tsx`, `templates/StatusBadge.tsx`, `templates/CommandPalette.tsx` |
| **Auth, Docs & Shortcuts Guide** | `DESIGN.md`, `APP_PATTERNS.md` (§6, §8, §11), `ACCESSIBILITY.md`, `CONTENT.md`, `tokens.css` | `tokens/tailwind.css` | `templates/ScrollReveal.tsx`, `templates/StatusBadge.tsx` |
| **Response & Triage Telemetry** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3, §10), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Verify all 7 templates and run `npx uikits-md check inboxzero --dir .` |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Typography in `src/app/layout.tsx`**:
   Load `Inter` (`weight: ["400", "500", "600", "700"]`, variable `--font-inter`) and `JetBrains_Mono` (`weight: ["400", "500"]`, variable `--font-jetbrains-mono`) via `next/font/google`. Attach both font variables to `<html>` and apply `.iz-root` on `<body>` using semantic surfaces (`bg-[var(--background)] text-[var(--foreground)]`).
2. **Import `tokens.css` and `tokens/tailwind.css`**:
   Place `tokens.css` (or `uikit-inboxzero.tokens.css`) and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`. This activates the default dark plum-obsidian palette (`:root, [data-theme="dark"], .dark`), the crisp paper light palette (`[data-theme="light"], .light`), the semantic `@theme` variable bridge, and all compositor-only keyframes (`izTriageSwipeSnap`, `izKbdHintFade`, `izVioletCrownBreathe`, `izThreadPaneSlide`, `izClipWavePulse`, `izReveal`, `izCmdkPop`, `izSkeletonPulse`).
3. **Install All 7 Starter Primitives**:
   Copy `templates/VelocityInboxShell.tsx`, `templates/TriageMessageList.tsx`, `templates/AsyncClipRecorderCard.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-inboxzero/` (or run `npx uikits-md add inboxzero --platform all --out .`).
4. **Peer Dependencies & Scope**:
   - Required peer dependencies: `react`, `react-dom`, `@phosphor-icons/react` (`npm install @phosphor-icons/react`).
   - Theme switching: toggle `data-theme="light"` / `.light` and `data-theme="dark"` / `.dark` on `<html>` (or a scoped preview container). Every template reads CSS custom properties without hardcoded hex literals so mode transitions are instantaneous.
   - Scope boundary: web applications (React / Next.js); do not use in native runtimes that lack CSS custom property support.

---

## 3. The 12-Point Automatic First-Pass Contract

Every screen, panel, or widget built under `uikit-inboxzero` MUST satisfy all 12 rules automatically:

1. **Plum-Obsidian Ground + Subtle Violet Crown Glow**: Anchor dark views on `#0c0b10` (`var(--background)`) topped with `.iz-crown-stage` (a soft top-center radial wash blending `#8b5cf6` at low calibrated opacity with a whisper of `#3b82f6`). Never place garish neon blobs (`blur-3xl`) behind headlines or cards.
2. **Four-Step Plum-Obsidian Surface Ladder**: Express depth through calibrated surface steps (`#0c0b10` -> `#16151d` -> `#1e1c28` -> `#272434` in dark mode; `#ffffff` -> `#f6f6fa` -> `#edeaf5` -> `#e4dff0` in light mode) paired with `1px solid var(--border)` and `--iz-inset-hairline`.
3. **100% Semantic CSS Variable Dual-Mode Parity**: Every shell, triage row, async clip recorder, command palette, badge, sparkline, and modal MUST bind exclusively to semantic CSS custom properties (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--secondary)`, `var(--muted)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--border)`, `var(--input)`, `var(--accent)`, `var(--accent-foreground)`, `var(--highlight)`, `var(--destructive)`, `var(--chart-1)`..`var(--chart-5)`, and `--iz-*`) with zero hardcoded `#hex` literals in JSX.
4. **Accessible Violet CTA & Cobalt Highlight Split**: Use `#7c3aed` (`var(--accent)`) with `#ffffff` ink (`5.70:1` AA) in dark mode and `#6d28d9` (`7.10:1` AAA) in light mode for **at most one** solid primary CTA per pane (`Compose` or `Send clip`). Reserve luminous `#8b5cf6` (`--iz-violet`) for the crown glow, focus ring, and primary chart series, and cobalt (`--highlight` / `--iz-highlight-ink`) for unread dots, inline links, and async clip playback controls.
5. **Calibrated Inter Display + Tabular Monospace Shortcuts**: Pair `Inter` (`clamp(36px, 5vw, 64px)` H1 at `540` weight, `-0.025em` tracking, `0.98`–`1.04` tight leading; `15px`–`16px` body at `1.5` leading; `13px` dense triage rows at `1.4` leading) with `JetBrains Mono` (`tabular-nums`) across every timestamp, unread count, clip duration (`01:42`), triage metric, and `<kbd>` shortcut chip (`J`, `K`, `E`, `H`, `R`, `⌘K`).
6. **Zero-Friction Keyboard Triage (`J`/`K`/`E`/`H`/`R`/`⌘K`)**: Wire `J`/`K` (or `ArrowDown`/`ArrowUp`) to move row focus, `E` to archive/done, `H` to snooze, `R` to focus quick reply, `C` to compose, and `Cmd+K` / `Ctrl+K` to open `<CommandPalette />`. Always inspect `document.activeElement` so single-letter shortcuts never fire inside `<input>`, `<textarea>`, `<select>`, or `[contenteditable="true"]`.
7. **Distraction-Free Split Inbox & Async Video-Thread Ergonomics**: Structure the workspace into a collapsible left rail (`240px`), keyboard-triaged list (`44px` row rhythm with hover/focus `.iz-kbd-fade` chips), and a clean detail/clip split pane (`.iz-pane-slide`) embedding `<AsyncClipRecorderCard />` with live waveform pulse (`.iz-clip-wave`) and timestamped chapters.
8. **Strict Rounded Geometry Discipline (`--radius: 0.5rem`)**: Maintain crisp `8px` (`0.5rem`) default corners on buttons, inputs, and panels, `4px` on `<kbd>` chips and `<StatusBadge />`, `12px` on elevated modals and clip cards, and `9999px` only on status dots, pill toggles, and small avatar indicators. Never apply `rounded-2xl`, `rounded-3xl`, or `shadow-xl`.
9. **Compositor-Only Motion, Offscreen Pause & Zero Stuck Reveals**: Restrict every keyframe to `transform`, `opacity`, and `background-color` (`izTriageSwipeSnap`, `izKbdHintFade`, `izVioletCrownBreathe`, `izThreadPaneSlide`, `izClipWavePulse`, `izReveal`, `izCmdkPop`). Wrap below-the-fold sections in `<ScrollReveal />`, pause ambient motion via `[data-offscreen="true"]`, and honor `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)`.
10. **Settings That Mutate Real Target Screens**: Workspace settings (theme Light/Dark, split-inbox tabs, auto-advance after archive, shortcut hints visibility, default clip resolution) MUST visibly update live workspace and triage list behavior rather than acting as inert form mockups.
11. **Complete Async & System State Parity**: Implement styled **Loading** (`.iz-skeleton` matching `44px` row rhythm), **Empty** (`Inbox zero achieved` + `Undo` / `Record clip` CTA), **Error** (`var(--destructive)` bordered callout + single `Retry sync` button), and **Toast** (`role="status" aria-live="polite"` with inline `Undo` link) states.
12. **Verified Media, `@phosphor-icons/react`, Skip Link & Responsive Gate**: Import all UI icons from `@phosphor-icons/react`, include `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` on every route, ensure nested `Escape` closes only the topmost overlay and restores focus, and verify `0px` horizontal overflow at `1440×900`, `768×1024`, and `390×844`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED — Low-Contrast Violet Buttons**: Never put `#ffffff` text directly over `#8b5cf6` (only `4.23:1`, fails normal-text WCAG AA). Always fill primary buttons with `var(--accent)` (`#7c3aed` dark -> `5.70:1` AA; `#6d28d9` light -> `7.10:1` AAA).
- **BANNED — Hardcoded `#hex` Colors in Reusable Templates**: Never write raw `#0c0b10`, `#16151d`, `#f4f3f8`, `border-white/10`, or `#hex` fallbacks inside `var(...)` within TSX templates—every surface must flip cleanly between Dark and Light modes.
- **BANNED — Vibecode Gradients & Oversized Pillowy Cards**: Never use `bg-gradient-to-r from-indigo-500`, `from-purple-500`, `to-pink-500`, `blur-3xl`, `rounded-2xl`, `rounded-3xl`, or `shadow-xl` (blocked by `lint.json`).
- **BANNED — External Stock Placeholder URLs & Empty Media Boxes**: Never insert external stock placeholder image services, bare empty placeholder labels, or single text letters in place of SVG SSO/workspace marks.
- **BANNED — Third-Party Trademarks or Competitor References**: Never include third-party company names, product trademarks, proprietary font names, or borrowed customer metrics anywhere in copy, templates, or asset filenames. Always use neutral identities (`Northstar Labs`, `Kestrel Ops`, `Vesper Studio`, `Arbor Systems`, `Helios Cloud`) and RFC 2606 domains (`example.com`).
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.
