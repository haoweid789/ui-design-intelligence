# APP_PATTERNS.md — Vectorlab 11 Complete Screen Blueprints (v2.2.0)

All 11 screens share one coherent workflow: a product designer inspects and tunes vector geometry for the `Northstar Crest` icon system, tracks native plugin releases, configures studio inspector preferences, and reviews team licensing.

---

## §1. Landing & Flagship Hero Card

- **Header**: Sticky translucent silver-grey bar (`--vl-bg`), diamond emblem + `Vectorlab` wordmark on the left, 6 screen links (`Home`, `Inspector`, `Releases`, `Pricing`, `Settings`, `Docs`) centered with horizontal overflow safety, and right utilities (`⌘K` command trigger, Light/Dark toggle, glossy black `Open Inspector` pill). At narrow drawer widths (`<= 1160px`), cleanly shifts to a 2-row header so zero items overlap or clip.
- **Hero Grid**: Two-column layout (`1.05fr 1fr`, stacking below `960px`).
  - Left column: Tinted chapter capsule (`NATIVE VECTOR ENGINE · v2.2`), monumental `Cormorant Garamond` H1 (`Craft every curve with quiet precision.`), concise `Inter` lead (`<= 56ch`), **single** pastel-halo glossy jet-black CTA pill (`Launch Inspector`), and secondary outline pill (`Explore Releases`).
  - Right column: **Floating Desktop Artboard Hero Card** with specular top hairline, pastel ambient back-glow (paused offscreen), interactive geometry preset switcher (`Diamond Crest`, `Bezier Wave`, `Squircle Badge`), precision X/Y coordinate ruler grid, live Bezier anchor & tangent SVG with opaque `rx="6"` coordinate pills (`P1`, `C1`, `C2`, `P2`), and tabular telemetry footer.
- **Bento Chapters**: Three themed chapters (`VECTOR`, `PROTOTYPE`, `INSPECT`) each opening with a tinted capsule (`--vl-capsule-peach`, `--vl-capsule-mint`, `--vl-capsule-sky`), serif heading, and `20px` bento cards mixing white, dark (`#121216`), and midnight (`#161d31`) scenes.
- **Hairline Feature Matrix & FAQ**: Two-sided `1px solid var(--vl-border)` feature cells followed by interactive accordion FAQ rows.

---

## §2. Workspace — Live Vector Inspector

- **Layout**: Left artboard stage (`1.35fr`) + right floating pure-white Inspector panel (`340px`–`380px`, stacking cleanly below `900px`).
- **Artboard Stage**: Interactive coordinate-grid SVG canvas reflecting live settings (`Show pixel grid`, `Show inspector coordinates`, `Dark mode`) and real-time vector parameters (`Corner Radius 0–48px`, `Shadow Blur 0–48px`, `Stroke Width 1–8px`, `Fill Swatch`, `Anchor Preset`, `Zoom 75%–150%`).
- **Inspector Controls**: Real `<input type="range">` sliders paired with `JetBrains Mono` `tabular-nums` badges, 5 accessible fill swatches, a layer stack selector (`Crest Frame`, `Inner Facet`, `Outer Halo`), Reset to Defaults button, and Export SVG snippet copy button with live confirmation.

---

## §3. List / Activity — Plugin & Build Releases

- **Toolbar**: Live text search filtering by release ID, build number, plugin name, or summary; custom keyboard-accessible Channel Select (`All Channels`, `Stable`, `Beta`, `Plugin SDK`) with capture-phase `Escape`; live result counter (`tabular-nums`).
- **Release Feed**: Structured floating cards displaying release version (`v2.2.4`), semantic `StatusBadge`, release date, compact `<Sparkline>` adoption telemetry, highlighted keycaps, and action to open the full Release Notes Drawer.
- **Empty State**: If search + filter yields zero items, renders a calm studio card with a one-click `Reset filters` glossy pill.

---

## §4. Detail — Slide-Over Release Notes Drawer

- **Behavior**: Opens from the right (or centered sheet on narrow viewports) via `.vl-inspector-fade`, retaining list scroll and filter context underneath.
- **Anatomy**: Build ID, semantic status pill, release date, SHA-256 checksum with copy action, categorized changelog entries (`Vector Engine`, `Inspector`, `Plugin API`), compatibility matrix, and primary action button (`Open in Inspector`).
- **Dismissal**: Closes on backdrop click, Close button, or `Escape` key without leaking `Escape` to parent shells.

---

## §5. Settings — Persistent Preview Preferences

- **Grouped by Target Screen**:
  - **Inspector Canvas**: `Show pixel grid` toggle, `Show inspector coordinates` toggle, `Snap increment` (`1px` / `4px` / `8px`).
  - **Appearance**: `Studio theme` (`Light Silver` / `Dark Slate`), directly toggling `data-theme="dark"` on the preview root.
  - **Releases Feed**: `Default channel filter` custom Select (`All`, `Stable`, `Beta`, `Plugin SDK`).
- **Draft & Save Lifecycle**: Clear dirty-state indicator, `Save preferences` glossy pill, `Restore defaults` outline pill, live toast confirmation, and explicit note stating changes persist within the preview session and visibly update the Inspector and Releases screens.

---

## §6. Docs / Help — Quickstart & Token Reference

- **CLI Quickstart**: Copyable `npx uikits-md add vectorlab` and `npx uikits-md check vectorlab --dir .` blocks with clipboard success AND explicit fallback error notice if clipboard permissions fail.
- **Interactive Swatch List**: Single hairline-divided palette list showing Light/Dark hex values, WCAG contrast ratios, and click-to-copy feedback.
- **Direct Pack Links**: Standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

---

## §7. Pricing — Sunlit Glass Licensing

- **Billing Switch**: Segmented `Yearly (Save 20%)` / `Monthly` pill track with active jet-black pill indicator and immediate `tabular-nums` recalculation.
- **Sunlit Panel**: Rounded glass panel washed in subtle radial `--vl-glow-sun` holding 3–4 translucent `--vl-surface` plan cards (`Solo Craft`, `Studio Team`, `Enterprise Cloud`) with `--vl-plum-shadow`, `Cormorant Garamond` plan titles and prices, crisp feature checklists, and outline/glossy CTAs.
- **Comparison Table**: Two-sided hairline feature matrix comparing desktop app, plugin SDK, design tokens sync, and SSO.

---

## §8. Auth — Studio Sign-In Card

- **Layout**: Centered `440px` floating white card on silver-grey canvas with diamond mark, serif title (`Sign in to Vectorlab`), email + password fields (`44px` height, `--vl-field` fill, `1px solid var(--vl-border-strong)`), inline validation, glossy black `Continue` pill, and clear simulated-auth disclosure notice when used in previews.

---

## §9. Create / Edit Form — Submit Custom Plugin

- **Fields**: Plugin Name, Manifest ID (`com.example.*`), Target Channel (custom Select), Description, and Permission checkboxes.
- **Lifecycle**: Client-side validation with `aria-invalid` and inline `--destructive` errors, saving spinner state, cancel action, and immediate insertion into the Releases / Plugins list on submit.

---

## §10. Empty, Loading & Error States

- **Loading**: `.vl-skeleton` silver pulse blocks matching exact card aspect ratios (zero layout shift).
- **Empty**: Quiet geometric diamond icon, concise explanation, and primary recovery pill (`Create first artboard` or `Clear filters`).
- **Error**: `--vl-destructive-surface` banner with `--vl-destructive-border`, actionable error copy, and `Retry sync` button.

---

## §11. Footer

- **Surface**: Soft elevated `--vl-bg-soft` band separated by a single `1px solid var(--vl-border)` top hairline.
- **Structure**: Compact brand identity + version badge (`v2.2.0`), newsletter/changelog input with glossy `Subscribe` pill, 3 concise navigation columns mirroring the 6 preview screens and pack documentation, and a `Back to top` button.
