# APP_PATTERNS.md — Solis — Biometric Wellness Screen Blueprints (v2.2.0)

Every screen recipe below binds directly to one unified sample workflow (**Northstar Health Studio** / member **Clara Vance**, `clara@example.com`, wearable ring **Solis Band Gen-4**) so landing, workspace, journal list, nocturnal detail, settings, documentation, and footer read as one cohesive biometric product.

---

## §1. Editorial Wellness Landing

- **Goal**: Introduce personal biometric clarity through warm parchment restraint, serif scale, live recovery rings, and one decisive cobalt CTA.
- **Structure**:
  1. **Announcement Strip & Flush Top Nav**: Full-width `--background` (`#f7f1e8`) bar, `Solis` sun-ring mark + `Instrument Serif` wordmark left, 4 quiet `Inter` links (`Readiness`, `Sleep`, `Science`, `Membership`), outline pill `Sign in`, and single primary cobalt pill `Explore Solis` (`.sl-btn-primary`).
  2. **Editorial Hero**: Generous top breathing space (`pt-16 pb-12`), uppercase `JetBrains Mono` eyebrow (`CIRCADIAN TELEMETRY · ZERO SUBSCRIPTION NOISE`), `Instrument Serif` `<h1>` (`"Rest, measured with quiet precision."`), `max-w-[54ch]` `Inter` subhead, single primary cobalt CTA + outline stone secondary pill (`Inspect Live Demo`), followed by a 3-up `<BiometricScoreRing>` interactive preview (`Readiness 88`, `Sleep 84`, `Activity 91`).
  3. **Botanical Forest Feature Band (`.sl-forest-band`)**: Deep `#224228` full-width chapter highlighting nocturnal HRV & skin temperature baseline tracking with `#f5efe6` display type and cream pill CTA.
  4. **Sleep Architecture Interactive Showcase**: Live `<SleepStagesPanel>` beside a 3-card scientific validation strip (`98.4%` nocturnal RHR agreement, `42g` featherlight sensor, `7-day` battery autonomy) rendered in circular stat badges (`rounded-full`).
  5. **Espresso Editorial Digest & Footer**: `--sl-dark-band` (`#1b1815`) band floating warm parchment research clippings (`bg-[var(--background)] text-[var(--foreground)] rounded-[var(--radius)]`) above the §11 footer.

---

## §2. AppShell & Daily Biometric Workspace

- **Template**: `templates/WellnessAppShell.tsx` + `templates/BiometricScoreRing.tsx` + `templates/SleepStagesPanel.tsx` + `templates/Sparkline.tsx` + `templates/CommandPalette.tsx`.
- **Structure**:
  1. **Collapsible Left Sidebar (`w-64` expanded -> collapsed horizontally to `w-0`/hidden toggle on desktop; slide-over modal drawer closed by default on mobile `< 1024px`)**: Navigation groups for `Daily Readiness`, `Sleep Architecture`, `Heart & HRV`, `Strain & Movement`, `Journal & Tags`, and `Calibration & Settings`, plus live sensor battery meter (`84% · 5d remaining`).
  2. **Sticky Parchment Topbar (`h-14 bg-[var(--topbar-bg)] backdrop-blur-sm`)**: Sidebar toggle, current date switcher (`Thu, Dec 04`), `<CommandPalette>` trigger (`⌘K`), theme tone toggle (`Light` / `Espresso Night`), and single primary cobalt pill `Log Check-In`.
  3. **Main Canvas (`<main id="main-content">`)**:
     - Greeting header (`"Good morning, Clara"`) in `Instrument Serif` + `<StatusBadge tone="optimal" label="Readiness Optimal · +4 vs 14d" live />`.
     - 3-column responsive `<BiometricScoreRing>` triad (`Readiness 88`, `Sleep 84`, `Activity 91`).
     - Asymmetric 2-column telemetry row (`lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]`): `<SleepStagesPanel>` left; stacked Overnight HRV (`68 ms`) and Resting Heart Rate (`51 bpm`) `<Sparkline>` cards right.

---

## §3. Activity & Habit Journal List + Search / Filter

- **Goal**: Let members inspect how daily habits (`Evening Sauna`, `Magnesium 400mg`, `Late Caffeine`, `Trail Run 6km`) correlate with next-day HRV and Deep Sleep.
- **Structure**:
  1. **Filter Toolbar**: Search input (`rounded-[var(--radius-md)] border-[var(--input)] bg-[var(--card)]`), horizontal pill filter bar (`All Tags`, `Recovery +`, `Strain`, `Nutrition`, `Sleep Environment`), and sort select (`Newest`, `Highest HRV Delta`).
  2. **Journal List Rows**: Crisp `--card` rows separated by `border-[var(--border)]`, each showing `JetBrains Mono` date/time (`21:40`), habit tag pill, subjective energy rating (`4 / 5`), and computed next-morning biometric delta badge (`+9 ms HRV` in botanical forest wash or `-6% Deep` in clay wash).
  3. **Keyboard Support**: Typing `/` focuses the search field; clearing filters restores the full timeline without losing scroll context.

---

## §4. Nocturnal Session Detail View

- **Goal**: Deep inspection of a single night's physiological signals, temperature shift, respiratory rate, and restorative milestones.
- **Structure**:
  1. **Breadcrumb & Back Action**: `Sleep Architecture / Thu, Dec 04` (`text-[var(--sl-cobalt-link)]`) + `Export Night CSV` outline pill.
  2. **Session Header**: `Instrument Serif` title (`"7h 48m Restorative Sleep"`), `<StatusBadge tone="optimal" label="92% Efficiency" />`, and tabular bedtime window (`22:54 -> 06:42`).
  3. **Full-Width Interactive `<SleepStagesPanel>`**: Click any stage (`Deep`, `REM`, `Light`, `Awake`) to isolate hypnogram segments and inspect personal 30-day range comparisons.
  4. **Four Contributor Telemetry Cards**: Overnight HRV (`68 ms` avg / `84 ms` peak), Lowest RHR (`48 bpm` at `03:18`), Skin Temp Deviation (`+0.1 °C` baseline), and Respiratory Rate (`14.2 br/min`), each paired with a 7-night `<Sparkline>`.

---

## §5. Settings Console Affecting Target Screens

- **Goal**: Preferences that visibly govern live dashboard screens (never decorative dead controls).
- **Interactive Controls & Observable Target Effects**:
  1. **Temperature & Distance Units (`°C / km` vs. `°F / mi`)**: Updates skin temperature deviations (`+0.1 °C` <-> `+0.2 °F`) and movement distances across §2 Workspace and §4 Detail View immediately upon save.
  2. **Readiness Baseline Window (`7 days`, `14 days`, `30 days`)**: Recomputes baseline reference dashed lines on `<Sparkline>` and delta labels inside `<BiometricScoreRing>`.
  3. **Target Bedtime Window (`22:30`–`06:30`)**: Updates circadian wind-down badge and bedtime latency targets on `<SleepStagesPanel>`.
  4. **Theme Mode (`Warm Parchment Light` / `Espresso Night Dark`)**: Toggles `data-theme="light"` / `data-theme="dark"` on `document.documentElement`.
  5. **Save Confirmation**: Unsaved-changes banner (`--warning-wash`), primary cobalt `Save Preferences` pill, and accessible `role="status"` toast announcing `"Biometric preferences applied to dashboard"`.

---

## §6. Clinical Docs & Sensor API Reference

- **Goal**: Calm, readable documentation for physiological scoring methodology, sensor sampling rates, and webhook exports.
- **Structure**:
  - 3-column desktop reading grid: left sticky section index (`Methodology`, `HRV Sampling`, `Sleep Staging`, `REST Export`), center `max-w-[65ch]` `Inter` prose with `Instrument Serif` section headers and `JetBrains Mono` endpoint snippets (`GET /v2/biometrics/readiness`), and right-hand `"On this page"` anchor tracker.
  - Code blocks rest on `--app-bg` (`#efe6db` light / `#191613` dark) with `1px solid var(--border)`, `rounded-[var(--radius-md)]`, and a working `Copy` icon button with `Check` confirmation.

---

## §7. Membership & Hardware Pricing

- **Goal**: Transparent comparison without dark-pattern urgency timers.
- **Structure**:
  - Annual / Monthly billing pill toggle (`Save 18%` botanical badge).
  - 3-column tier grid:
    1. **Core Sensor** (White `--card`, `border-[var(--border)]`, outline stone pill CTA): Hardware + daily readiness, sleep duration, and baseline HRV.
    2. **Solis Studio (Recommended)** (Polarity-flipped `.sl-forest-band` `#224228` card with `#f5efe6` text, ochre `"Most Popular"` badge, and crisp cream pill CTA): Full nocturnal hypnograms, skin-temp trend alerts, habit correlation journal, and clinician PDF exports.
    3. **Clinic & Research Cohort** (White `--card`, `border-[var(--border)]`, stone pill CTA): Multi-member dashboards, anonymized CSV/API streams, and HIPAA-aligned governance controls.

---

## §8. Member Onboarding & Auth

- **Goal**: Frictionless, welcoming entry into the biometric companion.
- **Structure**:
  - Asymmetric 50/50 split on desktop (`lg:grid-cols-2 min-h-screen`):
    - **Left Column**: Warm parchment (`--background`), `Solis` emblem, `Instrument Serif` heading (`"Return to your daily rhythm."`), white `--card` (`rounded-[var(--radius)] p-8`) housing email input (`clara@example.com`), password/passkey option, primary cobalt pill `Continue with Email`, and secondary outline passkey pill.
    - **Right Column**: Full-height framed botanical lifestyle photograph (`/media/solis-morning-ritual.webp`, `ASSETS.md` Prompt #1) with an editorial quote card pinned subtly at the bottom corner.

---

## §9. Create / Edit Morning Check-In & Habit Form

- **Goal**: Fast, tactile daily logging for energy, stress perception, and recovery tags.
- **Structure**:
  - Modal or inline card (`rounded-[var(--radius)] bg-[var(--card)] border-[var(--border)] p-6`).
  - Fields: Numeric stepper (`−` / `+` circular `36px` buttons for `Water glasses` or `Breathwork minutes`), multi-select habit tag pills (`Magnesium`, `Sauna`, `Morning Sunlight`, `Alcohol-Free`, `Strength`), resting mood selector (`Calm`, `Balanced`, `Fatigued`), and optional journal note textarea (`rounded-[var(--radius-md)]`).
  - Validation: Inline `aria-describedby` error messages in `var(--destructive)` with `Warning` icon and subtle `--destructive-wash` field tint; zero native browser `alert()` dialogs.

---

## §10. Empty, Loading & Sync Error States

- **Loading Skeleton**: Calm parchment `.sl-skeleton` blocks matching the exact silhouette of `<BiometricScoreRing>` circles and `<SleepStagesPanel>` bars (zero layout shift on hydration; automatically paused offscreen).
- **First-Night Empty State**: Centered white `--card` (`p-8 text-center`) with procedural concentric ring SVG, `Instrument Serif` title (`"Calibrating your nocturnal baseline"`), concise copy explaining that three nights establish personal HRV bounds, and a secondary stone pill `View Sample Night`.
- **Sensor Sync Error**: Inline banner (`border-[var(--destructive-border)] bg-[var(--destructive-wash)] text-[var(--destructive)]`) explaining Bluetooth range or low battery clearly, paired with a single retry button (`Retry Sync` with `ArrowsClockwise` icon) and offline cached readout notice.

---

## §11. Editorial Espresso Footer Bookend

- **Surface**: Full-width `--sl-dark-band` (`#1b1815` light / `#0e0c0a` dark) with `#f5efe6` primary ink and `#b2a99f` muted labels.
- **Structure**:
  - Top row: `Solis` wordmark + brief physiological manifesto left; newsletter digest input (`email@example.com`) with cobalt pill subscribe button right.
  - Middle row: 4-column link grid (`Platform`, `Physiology`, `Privacy & Ethics`, `Company`).
  - Bottom bar: `border-t border-[rgba(245,239,230,0.14)]`, copyright notice (`© 2026 Solis Health Labs · example.com`), clinical non-diagnostic wellness notice, and language/unit selector pill.
