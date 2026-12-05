# APP_PATTERNS.md — Aperture Generative Cinema 11-Screen Architecture (v2.2.0)

All 11 screens below follow one unified sample creative workflow: **Northstar Pictures** producing the short reel **"Nocturne in Rain (Reel 04)"** inside **Aperture Studio** (`aperture.example.com`). Every screen binds to `tokens.css` variables, supports both Theater Dark (`#0a0c14`) and Editorial Paper Light (`#fafafa`), and keeps interactive controls connected to observable state.

---

## 1. Landing & Festival Showreel (`/`)
- **Purpose**: Introduce Aperture's generative cinema engine with film-festival editorial poise—minimal chrome, full-bleed still/reel dominance, and immediate interactive try-it entry.
- **Structure**:
  - **Sticky Frosted Topbar (`.ap-glass`)**: `Aperture` emblem + wordmark left; `Showreel`, `Studio`, `Models`, `Docs`, `Pricing` center; `⌘ K` search trigger, theme toggle, and translucent indigo `.ap-pill` (`Open Studio`) right.
  - **Cinematic Hero Stage**: Full-width `21:9` darkened frame with top `--ap-radial-stage` wash, `Space Grotesk` H1 (`Direct light, motion, and lens physics from a single prompt.`), 1-line `Inter` subcopy (`max-w-[54ch]`), and centered frosted pill tray containing 3 color-coded `.ap-pill` buttons (`Launch Studio` indigo, `Watch Reel 04` rose, `Explore Frames` emerald).
  - **Asymmetric Showreel Contact Sheet**: 1 hero `16:9` frame (`58%`) paired with 2 stacked `4:3` companion stills (`42%`), each stamped with `JetBrains Mono` camera metadata (`21:9 · 24fps · Seed 84720911`) and `-2px` `.ap-tile` lift.
  - **Interactive Prompt Preview Strip**: Embedded `<PromptParameterDeck />` allowing visitors to tweak aspect ratio, CFG scale, or camera dolly preset and preview live estimated render time.
- **Motion**: Hero `.ap-shutter-reveal`, ambient `.ap-pill-glow` (paused via `[data-offscreen="true"]`), and `<ScrollReveal>` on below-the-fold editorial bands.

---

## 2. Studio Workspace (`/studio`)
- **Purpose**: Primary creation desk for generating images, extending video shots, and assembling multi-shot sequences.
- **Structure**: Built inside `<CinemaStudioShell activeRoute="studio">`:
  - **Left Collapsible Rail (`220px` desktop / drawer mobile)**: Reel selector (`Nocturne in Rain — Reel 04`), navigation (`Studio`, `Render Queue`, `Shot Library`, `Settings`, `Docs`), and active GPU credit meter in `JetBrains Mono`.
  - **Center Screening Canvas**: Aspect-locked frame viewport (`21:9`, `16:9`, `4:3`, `1:1`, `9:16`) displaying the active shot with toggleable safe-area crop guides, live timecode overlay (`00:04:18 / 00:18:00`), and quick actions (`Upscale 4K`, `Extend +4s`, `Lock Seed`).
  - **Right Parameter Deck (`320px`)**: `<PromptParameterDeck />` with monospace prompt composer, negative prompt drawer, aspect presets, CFG guidance slider (`1.0–15.0`), deterministic seed lock/shuffle button, and camera motion selector (`Static`, `Slow Push`, `Dolly Left`, `Crane Up`, `Handheld`).
  - **Bottom Storyboard Dock**: `<StoryboardTimelineRail />` showing ordered sequence clips (`SH-001` .. `SH-006`), `Space` play/pause, `ArrowLeft`/`ArrowRight` scrubbing, cinema-rose playhead line, and `.ap-render-sweep` over clips currently synthesizing.

---

## 3. List / Activity & Render Queue (`/queue`)
- **Purpose**: Monitor active synthesis jobs, inspect historical batches, filter by model or status, and retry failed passes.
- **Structure**:
  - **Top Telemetry Strip**: 4 `<RenderMetricTile />` cards (`Frames / Min`, `Median Render`, `Active GPU Nodes`, `Queued Shots`) paired with `<Sparkline />` curves (`--chart-1..5`).
  - **Filter Bar**: Synchronous search input (`Filter by shot ID, seed, or prompt...`), status filter pills (`All`, `Rendered`, `Synthesizing`, `Queued`, `Failed`), and aspect ratio selector.
  - **Dense Activity Table / Contact Toggle**: Switch seamlessly between a `tabular-nums` tabular queue (Shot ID, Prompt excerpt, Model, Aspect, Seed, Duration, `<StatusBadge />`, Actions) and a 4-column tight-gutter contact sheet.
  - **Active Job Progress Bar**: Synthesizing rows display a subtle `.ap-render-sweep` fill bar with live elapsed seconds (`00:11.4s`).

---

## 4. Shot & Render Pass Detail (`/shots/[id]`)
- **Purpose**: Deep inspection of a single generated frame or motion clip with full reproducibility metadata, version history, and side-by-side seed comparison.
- **Structure**:
  - **Split Screening Layout**: `65%` high-resolution frame viewer with playback scrubber, frame-step buttons (`-1f` / `+1f`), and safe-zone overlay toggle; `35%` inspector panel on `--card`.
  - **Reproducibility Slate (`JetBrains Mono`)**: Copyable full prompt, model revision (`Kestrel-Motion 2.4`), seed (`84720911`), CFG (`7.5`), steps (`36`), FPS (`24`), resolution (`2560x1080`), and color profile.
  - **Take Strip & Actions**: Horizontal take thumbnails (`Take A`, `Take B`, `Take C` — wrapped as one outer `<ScrollReveal>`) plus translucent glass action pills (`Send to Timeline`, `Duplicate Parameters`, `Export ProRes / MP4`, `Archive`).

---

## 5. Studio Settings (`/settings`) — Live Cross-Screen Persistence
- **Purpose**: Configure workspace defaults that visibly propagate into **Studio Workspace (`/studio`)**, **Storyboard Rail**, and **Render Queue (`/queue`)**.
- **Structure**: Tabbed control panel (`Workspace Defaults`, `Render Engine`, `Appearance & Motion`, `API Keys`):
  - **Default Aspect Ratio (`21:9`, `16:9`, `4:3`, `1:1`, `9:16`)**: Saving updates the initial aspect selection in `<PromptParameterDeck />` and the screening frame mask in `/studio`.
  - **Default Frame Rate (`24 fps` Cinema / `30 fps` Broadcast / `60 fps` Smooth)**: Saving recalculates timeline ruler ticks and duration estimates inside `<StoryboardTimelineRail />`.
  - **Theme Mode (`Theater Dark` / `Editorial Paper Light`)**: Immediately updates `document.documentElement.dataset.theme`, shifting all `--ap-*` and semantic variables across every open screen.
  - **Deterministic Seed Lock & Reduced Motion Override**: Saving toggles default seed lock in `<PromptParameterDeck />` and honors reduced motion across timeline scrub transitions.
  - **Explicit Save Bar**: Unsaved changes trigger a sticky frosted confirmation ribbon (`Unsaved changes` + `Reset` + `Save Preferences`) with non-blocking confirmation toast.

---

## 6. Developer & Prompt Documentation (`/docs`)
- **Purpose**: Editorial 3-column technical documentation for prompt syntax, camera tokens, webhook payloads, and SDK references.
- **Structure**:
  - **Left Sidebar (`220px`)**: Section groups (`GETTING STARTED`, `PROMPT SYNTAX`, `MOTION ENGINE`, `REST API`), collapsible on mobile into a dialog drawer.
  - **Center Prose Column (`max-w-[720px]`)**: Clean `Inter` reading flow (`15px`, `1.6` line-height) paired with `JetBrains Mono` inline flag chips (`--ar 21:9`, `--cfg 7.5`, `--seed 84720911`), syntax-clean curl/TypeScript code blocks with one-click copy, and an interactive model specification table.
  - **Right Table of Contents (`180px`)**: Scroll-aware anchor links highlighting the active section in `var(--primary)`.

---

## 7. Pricing & Render Credit Plans (`/pricing`)
- **Purpose**: Transparent tier comparison for independent directors, boutique post houses, and studio teams.
- **Structure**:
  - **Billing Toggle**: Frosted pill switch (`Monthly` / `Annual — Save 20%`) updating all prices synchronously in `JetBrains Mono tabular-nums`.
  - **Three Plan Cards**:
    - **Independent (`$0` / mo)**: 120 fast credits, `16:9` & `1:1` stills, 2 concurrent jobs.
    - **Director (`$28` / mo — Featured)**: Border highlighted with `color-mix(in srgb, var(--primary) 42%, transparent)` and `--ap-pill-glow`, 2,400 priority credits, `21:9` anamorphic 4K motion, private reels, 8 concurrent jobs.
    - **Studio (`$96` / seat)**: Dedicated GPU pool, custom style checkpoints, SSO, audit log, unlimited team seats.
  - **Feature Matrix Table**: Crisp `1px` `--border` comparison rows with `@phosphor-icons/react` `Check` marks and accessible row headers.

---

## 8. Auth (`/auth`)
- **Purpose**: Frictionless sign-in and workspace onboarding without breaking the nocturnal screening-room mood.
- **Structure**:
  - **Split Layout (`50% / 50%` desktop; single column mobile)**: Left side displays an atmospheric cinema frame still with subtle studio metadata (`Northstar Pictures · Reel 04 · 24fps`); right side hosts a centered `420px` `--card` auth deck.
  - **Controls**: Email + Passkey / Magic Link form, inline validation errors in `var(--destructive)`, SSO button (`Continue with Studio SSO`), and keyboard-accessible show/hide password toggle.
  - **Zero Brand Clutter**: Uses clean geometric multi-path SVG marks for Passkey and SSO—never single-letter text fallbacks or third-party trademarks.

---

## 9. Create / Edit Form (`/projects/new` & Style Reference Modal)
- **Purpose**: Create a new film sequence or configure a reusable visual look/style reference.
- **Structure**:
  - **Structured Two-Column Form**: Sequence Title, Production Code (`NS-04`), Aspect Lock, Target FPS, Color Space (`Rec.709` / `P3 Cinema`), and 3-slot reference still uploader with aspect-matched previews.
  - **Inline Validation & Dirty State Guard**: Required fields validate on blur/submit with `aria-describedby` error messages; pressing `Esc` inside modal edit mode asks confirmation only if dirty.

---

## 10. Empty, Loading & Error States (Cross-App Standard)
- **Loading State**: `.ap-skeleton` blocks matching the exact `21:9` / `16:9` / `4:3` card geometry and `44px` timeline clip height so layout shift stays `0`.
- **Empty State**: Centered `rounded-[12px]` `--card` slate featuring a muted `FilmSlate` Phosphor icon, clear 1-sentence guidance (`No shots match your active filter.`), and an immediate primary recovery button (`Reset Filters (Esc)` or `Load Nocturne Preset`).
- **Error State**: `1px` `var(--destructive)` tinted glass banner with `WarningCircle` icon, specific failure cause (`GPU worker timeout on pass SH-014 — credit was not deducted.`), and an interactive `Retry Render` button.

---

## 11. Footer (Global Screening Band)
- **Purpose**: Quiet, high-craft closing anchor on `--ap-footer-bg` (`#070910` dark / `#f2f4f8` light) with `1px` top `--border`.
- **Structure**:
  - Top strip: `Aperture` wordmark + live cluster status `<StatusBadge tone="rendered" label="Render Cluster Nominal · 99.98%" />`.
  - 4 balanced link columns (`Studio`, `Models`, `Resources`, `Legal`) pointing to real internal routes, plus RFC 2606 studio contact (`hello@aperture.example.com`) and MIT attribution note.
