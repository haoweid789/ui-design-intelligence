# APP_PATTERNS.md — Skylight Full-Stack Conversational AI Blueprints (v2.2.0)

**Purpose:** Production conversational AI products span far beyond a single prompt box—they unite an airy pale-sky front door, collapsible zinc chat workspaces, searchable persona galleries, citation inspectors, propagating model settings, API reference docs, transparent pricing, frictionless auth, custom persona builders, resilient async states, and quiet editorial footers. Apply these **11 Skylight screen blueprints** bound 100% to semantic CSS variables (`var(--background)`, `var(--app-bg)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--sk-glass)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--highlight)`, `var(--border)`, `var(--destructive)`) so Light and Dark modes work seamlessly on the first pass.

---

## 1. Landing — Pale-Sky Front Door & Frosted Hero Composer

The landing viewport centers around the live product surface itself rather than marketing clutter:
- **Atmospheric Hero Canvas**: `.sk-sky-backdrop min-h-[78vh] flex flex-col justify-between overflow-hidden` with a slow ambient `.sk-sky-halo-orb` behind the headline (`data-offscreen` observer attached).
- **Minimal Top Header (`h-16`)**: Transparent over the pale sky; left `Sparkle` + `Skylight` wordmark (`text-[var(--foreground)]`), center links (`Personas`, `Research`, `Pricing`, `Docs`), right theme toggle + decisive near-black pill `"Open Chat"` (`sk-btn-dark-pill px-4 py-2 text-xs font-semibold`).
- **Hero Center Stack (`max-w-[780px] mx-auto text-center`)**:
  - Subtle release-note announcement pill: `inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--sk-glass)] px-3.5 py-1 text-xs text-[var(--muted-foreground)]` with a small `Sparkle` icon in `text-[var(--primary)]` (`"Skylight 4.2 Reasoning is now live — Read release notes"`).
  - Calm display H1 (`text-[34px] sm:text-[48px] lg:text-[56px] font-medium tracking-[-0.025em] leading-[1.12] text-[var(--highlight)]`): `"Clarity at the speed of thought"`.
  - Embedded `<GlassPromptComposer />` with `Deep Reason` and `Web Search` toggles, circular royal blue send action, and three frosted glass entry pills beneath (`"Start Web Chat"`, `"Explore Personas"`, `"API Reference"`).

---

## 2. Workspace — Multi-Turn Companion Shell (`templates/ChatCompanionShell.tsx`)

Use drop-in `templates/ChatCompanionShell.tsx` paired with `templates/GlassPromptComposer.tsx` and `templates/CommandPalette.tsx`:
- **Universal Skip Link**: First focusable child in root: `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>`.
- **Collapsible Zinc Sidebar (`bg-[var(--app-bg)]`)**: Collapses horizontally on desktop (`SidebarSimple` toggle button) and defaults closed on mobile (`role="dialog" aria-modal="true"` drawer with `Escape` dismissal and focus return) while always preserving the active conversation document.
- **Conversation Stream (`max-w-[780px] mx-auto space-y-4`)**:
  - User bubbles align right (`bg-[var(--sk-surface-muted)] border border-[var(--sk-border-strong)] rounded-[var(--radius)]`).
  - Assistant bubbles sit full-width on crisp white (`bg-[var(--card)] border border-[var(--border)] shadow-[var(--sk-shadow-card)] rounded-[var(--radius)]`) with `.sk-bubble-in` arrival, collapsible `"Reasoning Steps (1.4s)"` summary block, inline `[1]` citation chips (`bg-[var(--info-wash)] text-[var(--info)]`), copy/regenerate actions, and token/latency footer (`font-mono tabular-nums`).
- **Docked Bottom Composer**: Sticky frosted `.sk-glass-composer` pinned cleanly above the bottom edge of `<main id="main-content">` so messages scroll independently underneath.

---

## 3. List & Activity — Persona Directory & Session Archive (`templates/PersonaCardGrid.tsx`)

- **Persona Directory**: Render `<PersonaCardGrid />` with search filter input, category pill bar (`All`, `Research`, `Writing`, `Engineering`, `Strategy`), star pinning (`aria-pressed`), starter-prompt copy action, and decisive `"Start Chat"` launch pills.
- **Conversation Activity Table**: For workspace audit logs and team session history:
  - Container: `overflow-x-auto rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] shadow-[var(--sk-shadow-card)]`.
  - Toolbar: Filter pills (`All`, `Grounded`, `Deep Reason`, `Pinned`) + search box + `<StatusBadge tone="ready" label="142 Sessions" />`.
  - Columns: `Session Title`, `Persona`, `Model`, `Tokens` (`font-mono tabular-nums text-right`), `Latency` (`font-mono tabular-nums text-right`), `Status` (`<StatusBadge />`), `Updated`.

---

## 4. Detail — Citation Inspector & Persona Detail Drawer

Clicking a citation chip (`[1]`), tool call, or persona header opens a non-destructive right slide-over inspector:
- **Drawer Frame**: `fixed inset-y-0 right-0 z-40 w-full max-w-md border-l border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-[var(--sk-shadow-composer)] flex flex-col`.
- **Anatomy**:
  - Sticky header: Source/Persona title, `<StatusBadge tone="grounded" label="Verified Source" />`, and `X` close button (`Escape` closes inspector before underlying drawers).
  - Scrollable body: Quoted passage card (`border-l-2 border-[var(--primary)] bg-[var(--background)] p-3.5 text-xs`), source domain (`research.example.com`), retrieval latency & confidence score (`font-mono tabular-nums`), embedded `<Sparkline />` for persona response consistency, and system instruction excerpt.
  - Sticky footer: `"Insert Citation"` or `"Launch Persona"` decisive pill CTA (`sk-btn-dark-pill`).

---

## 5. Settings Affecting Target Screens & Danger Zone

- **Two-Column Layout**: Left category rail (`w-56 shrink-0`, active link `rounded-[var(--radius-btn)] bg-[var(--sk-sky-tint)] text-[var(--primary)] font-semibold border-l-2 border-[var(--primary)]`) beside stacked `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-6` cards:
  1. **Model & Reasoning Defaults**: Default model (`Skylight-4.2`, `Skylight-Reason`, `Skylight-Fast`), default `Deep Reason` switch, default `Web Search` switch.
  2. **Response Voice & Density**: Prose compactness (`Concise` / `Balanced` / `Detailed`), citation badge visibility toggle, and Light/Dark theme switcher.
  3. **Privacy & Retention**: Conversation history retention window (`30 days` / `90 days` / `Off`) with explicit confirmation switches (`role="switch" aria-checked`).
- **Observable State Propagation**: Saving defaults MUST visibly update `<GlassPromptComposer />` (selected model & toggle pills), `<ChatCompanionShell />` (active header persona/model pill), and message citation visibility across workspace screens immediately, confirmed via a toast notification.
- **Danger Zone Card**: `rounded-[var(--radius)] border border-[var(--destructive-border)] bg-[var(--destructive-wash)] p-6` requiring explicit typed confirmation (`Type "PURGE HISTORY" to confirm`) before activating the `bg-[var(--destructive)] text-[var(--destructive-foreground)] rounded-full` purge button.

---

## 6. Docs — API Reference & Rule-Separated Research Index

- **Editorial Research Index**: Keep list items unboxed on `bg-[var(--surface)]` separated strictly by `1px var(--border)` top hairlines (`py-5 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8`): a `w-36 shrink-0 font-mono text-xs tabular-nums text-[var(--muted-foreground)]` date column left, article title (`text-base font-medium text-[var(--foreground)]`) center, and outlined topic pill right.
- **Copyable Code & SDK Panels**: `rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--app-bg)] p-4 font-mono text-[13px] text-[var(--foreground)]` with top bar holding language tag (`curl`, `TypeScript`, `Python`) and safe `"Copy"` button (`Check` confirmation for `1.8s`).

---

## 7. Pricing — Transparent Seat & Token Plans

- **Billing Cadence Pill Toggle**: Centered `inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] p-1` switching `Monthly` vs. `Annual (Save 20%)` with live `tabular-nums` price updates (`$0`, `$24/mo`, `$68/seat`).
- **Three-Column Tier Grid (`grid-cols-1 lg:grid-cols-3 gap-5`)**:
  - **Personal (`$0/mo`)** & **Enterprise (`Custom`)**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[var(--sk-shadow-card)]` with outlined glass pill CTA.
  - **Pro Companion (`$24/mo` — Recommended)**: Elevated `border-[var(--primary)] bg-[var(--card)] shadow-[var(--sk-shadow-composer)]` with `<StatusBadge tone="grounded" label="Most Popular" />` and decisive `sk-btn-dark-pill` CTA (`"Start Pro Workspace"`).
- **Feature Matrix**: Crisp hairline-ruled rows comparing context window (`64k` / `128k` / `200k`), `Deep Reason` daily quota, grounded web search, and SSO/audit controls.

---

## 8. Auth — Floating White Sign-In Card Over Pale Sky

- **Split or Centered Sky Stage**: `min-h-screen sk-sky-backdrop flex items-center justify-center p-4 sm:p-8` showcasing an airy pale-sky atmosphere behind a floating `w-full max-w-sm rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-7 shadow-[var(--sk-shadow-composer)]`.
- **Card Anatomy**:
  - `Sparkle` brand emblem + calm heading (`"Sign in to Skylight"`) and concise subtitle (`"Continue with your workspace passkey or work email."`).
  - Demo-mode disclosure banner when running local previews: `"Demo Session — credentials never leave this browser"`.
  - Decisive dark rounded (`rounded-[var(--radius-btn)] h-12`) primary auth buttons (`bg-[var(--highlight)] text-[var(--highlight-foreground)]`) with multi-path SVG icons (never bare letters), crisp `"OR"` divider in `text-xs text-[var(--muted-foreground)]`, validated email input (`alex@example.com`), and `"Continue with Email"` outline button.
  - Compact two-line consent note (`text-[11px] text-[var(--muted-foreground)]`) linking to Terms and Privacy Policy.

---

## 9. Create / Edit Form — Custom Persona Builder

- **Split Builder Grid (`grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] gap-6`)**:
  - **Left Form Card (`bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius)] p-6 space-y-4`)**:
    - Persona Name (`input`, required), Category (`Research` / `Writing` / `Engineering` / `Strategy` segmented pill), System Instructions (`textarea` with live token count), Starter Prompt (`input`), Creativity / Temperature range slider (`0.0`–`1.0` in `font-mono tabular-nums`), and `Web Search Enabled` toggle (`role="switch"`).
    - Inline Validation: Empty name or overly short instructions trigger `border-[var(--destructive)] bg-[var(--destructive-wash)]` + `role="alert"` helper text.
    - Footer Actions: `"Cancel"` outline pill + `"Save Persona"` decisive dark pill (`sk-btn-dark-pill`).
  - **Right Live Preview Card**: Renders the exact `.sk-persona-card` appearance updating on every keystroke so authors verify truncation, badge tone, and starter copy before publishing.

---

## 10. Empty, Loading, Error & Toast States (4-State Parity)

- **Loading Skeleton**: Mirror bubble or persona card geometry inside `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-4 space-y-2.5` using `.sk-skeleton-bar` (`aria-busy="true"`). Pause under `[data-offscreen="true"]`.
- **Empty State**: `rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--background)] p-8 text-center space-y-3` featuring a `40×40` circular Phosphor `Sparkle` badge, calm explanation (`"No conversations yet. Pick a starter prompt or choose a specialist persona."`), and a decisive `sk-btn-dark-pill` action button.
- **Error Banner (`role="alert"`)**: `rounded-[var(--radius)] border border-[var(--destructive-border)] bg-[var(--destructive-wash)] p-4 flex flex-wrap items-center justify-between gap-3` displaying actionable copy (`"Model gateway timed out (504). Your draft prompt has been preserved."`) and an outline `"Retry Request"` button.
- **Toast Notifications**: Fixed bottom-right stack (`fixed bottom-5 right-5 z-50 flex flex-col gap-2`) inside `<div role="status" aria-live="polite">` using `rounded-full bg-[var(--highlight)] text-[var(--highlight-foreground)] px-4 py-2.5 text-xs font-medium shadow-[var(--sk-shadow-composer)]` with an accessible `X` dismiss button.

---

## 11. Footer — Quiet Four-Column Light & Compact Dark Footers

- **Light Marketing & Docs Footer**: `bg-[var(--app-bg)] border-t border-[var(--border)] pt-16 pb-10` inside `max-w-[1160px] mx-auto px-4 sm:px-6`:
  - Top grid (`grid-cols-2 md:grid-cols-5 gap-8`): Brand column (`Skylight` wordmark + short neutral mission line + compact newsletter input with circular send arrow) alongside four link columns (`Product`, `Research`, `Documentation`, `Legal & Trust`) in `text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)]`.
  - Bottom rule (`mt-12 pt-6 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--muted-foreground)]`): `"© 2026 Skylight Labs · hello@example.com"` and legal links.
- **Dark Mode Parity**: Automatically switches to `#0a0e16` (`var(--app-bg)`) with `rgba(241, 245, 249, 0.14)` hairline dividers and `#94a3b8` muted links—zero hardcoded light backgrounds.
