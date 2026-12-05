# APP_PATTERNS.md — Synthesizer (`uikit-synthesizer` v2.2.0)

Full blueprints for all 11 production screens sharing one coherent sample workflow: drafting a narration prompt, sculpting voice timbre (`Stability`, `Clarity`, `Pace`), generating low-latency audio renders, and inspecting waveforms across languages.

---

## 1. Landing Page with Flagship Hero Synthesis Deck
- **Header**: Sticky single-row studio navigation (`Synthesizer` wordmark + version pill, primary screen tabs, `⌘K` search trigger, Light/Dark studio toggle). Inside narrow drawers (`<= 1160px`), cleanly splits into Row 1 (`Brand ... Utilities`) and Row 2 (scrollable nav tabs) with zero overlap.
- **Hero Stage**: Split layout with `Instrument Serif` weight-400 headline (`clamp(36px, 5vw, 66px)`) and two pill CTAs (`.sy-btn-pill` primary `"Open Voice Lab"` + `.sy-btn-outline` `"Browse Generations"`) alongside the **Flagship Hero Synthesis Deck** (`.sy-deck`):
  - Specular top hairline (`inset 0 1px 0 rgba(255, 255, 255, 0.14)`).
  - Voice sample switcher pills (`Clara · Narrator`, `Orion · Broadcast`, `Maren · Studio`, `Kenji · Multilingual`).
  - Editable text-to-speech script textarea (`--sy-panel-inset`, live character count).
  - Real `devicePixelRatio`-crisp `<WaveformSynthesisCanvas />` with Play/Pause pill, scrubbing progress bar, and tabular `TTFB ms` / `48.0 kHz` / `00:08.4` readout.
- **3-Step Studio Workflow**: `01 Script & Persona` → `02 Sculpt Timbre` → `03 Stream or Export` tied directly to the live hero sample.
- **Palette & Acoustic Spec Strip**: Interactive token swatches with copy feedback and WCAG contrast badges.

## 2. Voice Lab (Primary Workspace)
- **Left Column — Voice Persona & Script Deck**: Select from 4 voice personas (`Narrator`, `Broadcast`, `Studio`, `Multilingual`), select target language (`English`, `Japanese`, `German`, `Spanish`, `French`), and edit the synthesis script with character credit estimator.
- **Right Column — Timbre & Live Render Chamber**:
  - Keyboard-accessible range sliders for `Stability` (`0–100%`), `Clarity` (`0–100%`), and `Pace` (`0.75x–1.35x`) with `.sy-detent-snap` tabular readouts.
  - Live `<WaveformSynthesisCanvas />` synced to current persona seed, sample rate setting (`44.1 kHz` or `48 kHz`), and `Show waveform canvas` preference.
  - Primary ivory pill CTA **Generate Speech** simulates synthesis (`~112–164 ms TTFB`), immediately starts waveform playback, and prepends the newly created audio track into the **Generations** ledger with toast confirmation.

## 3. Generations (Activity / Searchable Render Archive)
- **Filter Toolbar**: Instant search input filtering by Render ID (`#SY-904`), voice name, or script excerpt + custom keyboard `Select` dropdown for Language (`All`, `English`, `Japanese`, `German`, `Spanish`, `French`) + live match count (`tabular-nums`).
- **Render Rows**: Voice avatar glyph, Render ID, persona badge, script preview, language chip, sample rate (`44.1 kHz` / `48.0 kHz`), tabular duration & TTFB latency, inline Play/Pause toggle, and `Inspect` action.
- **Empty State**: Clean card with `Waveform` icon, clear query description, and `"Reset filters"` outline button.

## 4. Waveform Inspector (Detail Drawer)
- Slides from right (`--sy-shadow-drawer`) with `Escape` close and focus return.
- Displays full track metadata (Render ID, Persona, Language, Sample Rate, Bitrate, TTFB Latency), interactive `<WaveformSynthesisCanvas />`, timbre snapshot (`Stability / Clarity / Pace`), copyable streaming REST `curl` snippet (`https://api.synthesizer.example.com/v1/speech`), and `"Load in Voice Lab"` button that hydrates the Voice Lab with that render's exact script and timbre settings.

## 5. Settings (Live Cross-Screen Propagation)
- Grouped by target screen with explicit session-persistence note (`Saved in current preview session — no external network requests`):
  - **Audio Output — Sample Rate (`44.1 kHz` / `48 kHz`)**: Immediately updates live telemetry strips in Hero, Voice Lab, and Generations inspector.
  - **Visual Deck — Show Waveform Canvas (`On` / `Off`)**: Toggles the procedural `<canvas>` display across Hero, Voice Lab, and Inspector (falls back to a compact tabular dB bar meter when disabled).
  - **Studio Appearance — Light Studio Mode (`Dark Obsidian` / `Light Studio Paper`)**: Flips `[data-theme="dark"]` ↔ `[data-theme="light"]` across the entire application immediately.
  - Includes `Save preferences` confirmation + `Reset defaults` button.

## 6. Docs & Streaming API Reference
- Quickstart CLI & registry installation snippets (`npx uikits-md@latest add synthesizer`, `npx shadcn@latest add https://uikits.tech/r/synthesizer.json`) with clipboard Copy buttons and graceful clipboard-error feedback.
- Streaming WebSocket / HTTP PCM reference (`api.synthesizer.example.com`), template API table, and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

## 7. Pricing & Character Credit Tiers
- Monthly / Annual billing toggle recalculating tabular USD rates (`Starter $0`, `Creator $29`, `Studio $99`, `Enterprise Custom`) with `.toLocaleString("en-US")` character allowances (`10,000` / `150,000` / `1,000,000` chars/mo) and a specular highlighted `Studio` tier card.

## 8. Authentication (Studio Sign-In)
- Centered `.sy-deck` card (`max-width: 420px`) with labeled work email and password inputs, inline validation feedback, simulated sign-in notice, and monochrome ivory pill submit button.

## 9. Create / Clone Voice Form
- Labeled fields for Voice Name, Language, Acoustic Profile (`Narrator` / `Broadcast` / `Studio`), consent checkbox, validation errors (`aria-describedby`), Save / Cancel controls, and immediate insertion into the active persona list.

## 10. Empty, Loading, Error & Toast States
- **Loading**: Subtle pulsing harmonic bars honoring `prefers-reduced-motion`.
- **Empty**: Descriptive filter reset CTA without jargon.
- **Error**: Inline `role="alert"` crimson wash banner with actionable `Retry synthesis` button.
- **Toast**: Bottom-right `role="status" aria-live="polite"` obsidian notification confirming generated tracks, copied snippets, and saved settings.

## 11. Global Footer
- Anchored bottom chrome displaying `Synthesizer` wordmark, pack version (`v2.2.0`), quick screen navigation (`Home`, `Voice Lab`, `Generations`, `Pricing`, `Settings`, `Docs`), resource links (`Install Pack`, `Skill Files`), and `Back to top` smooth-scroll trigger.
