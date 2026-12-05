# CONTENT.md — Aperture Editorial Voice & Studio Microcopy Guide (v2.2.0)

Aperture speaks like a **seasoned director of photography and finishing editor**: calm, precise, evocative without hype, and technically exact wherever optics, timing, or render compute matter.

---

## 1. Voice & Tone Principles

| Dimension | Aperture Standard | Avoid |
| :--- | :--- | :--- |
| **Editorial Headings** | Grounded cinema craft (`Direct light, motion, and lens physics.`, `Nocturne in Rain — Reel 04`) | Inflated AI buzzwords (`Revolutionary Next-Gen Magic AI`) |
| **Control Labels** | Concise optical nouns (`Aspect`, `CFG Scale`, `Seed`, `Camera Motion`, `Take`) | Verbose conversational labels (`Choose how strict the AI should follow your words`) |
| **Status Feedback** | Factual render state (`Synthesizing · 64%`, `Rendered · 24 fps`, `Queued · Slot 02`) | Vague filler (`Working on it...`, `Almost there!`) |
| **Error Recovery** | Transparent cause + credit assurance + single recovery button | Blameful phrasing or raw stack traces |

---

## 2. Tabular Numerals & Technical Formatting (`JetBrains Mono`)

Every numeric studio readout MUST apply `font-mono tabular-nums` so columns stay rock-steady during live scrubbing and render updates:

- **Timecodes**: `HH:MM:SS` or `MM:SS:FF` with leading zeros (`00:04:18`, `00:12:04`).
- **Frame Rates & Aspect Ratios**: `24 fps`, `30 fps`, `21:9`, `16:9`, `4:3`, `1:1`, `9:16`.
- **Diffusion Parameters**: Fixed decimal precision (`CFG 7.5`, `Steps 36`, `Seed 84720911`, `Motion 0.62`).
- **Compute & Latency**: Explicit units with zero ambiguity (`04.2s`, `148.4 f/m`, `12 / 16 GPUs`, `18 credits`).
- **Shot Identifiers**: Zero-padded slate codes (`SH-001`, `SH-014`, `TAKE-B`).

---

## 3. Canonical Microcopy Library

### Prompt Deck & Action Pills
- **Prompt Placeholder**: `Describe lens, lighting, subject motion, and atmosphere — e.g. 35mm anamorphic dolly across rain-slick basalt harbor at dusk...`
- **Primary Generate CTA**: `Generate Shot` (shows live cost badge `12 cr`)
- **Active Rendering Label**: `Synthesizing Pass...`
- **Seed Actions**: `Lock Seed` / `Unlock Seed` / `Shuffle Seed`
- **Timeline Transport**: `Play Sequence (Space)` / `Pause Sequence (Space)` / `Step Previous Frame` / `Step Next Frame`

### Empty States
- **Empty Storyboard Rail**:
  - Heading: `Timeline is clear`
  - Body: `Compose a prompt in the deck above or load a reference sequence to begin assembling shots.`
  - CTA: `Load Nocturne Preset`
- **No Filter Matches (Render Queue / Command Palette)**:
  - Heading: `No matching shots or commands`
  - Body: `Try clearing your status filter or searching by shot slate ID (for example, SH-004).`
  - CTA: `Clear Filters (Esc)`

### Loading & Error States
- **Loading Frame Label (`aria-label`)**: `Loading storyboard contact sheet`
- **GPU Timeout Error Banner**:
  - Title: `Render pass interrupted on SH-014`
  - Body: `Worker node timed out during motion interpolation. No render credits were deducted.`
  - CTA: `Retry Render`
- **Settings Saved Toast**:
  - Copy: `Studio defaults saved — 21:9 · 24 fps applied to workspace and timeline.`

---

## 4. Sample Brand-Safe Studio Fixtures

Use neutral original productions and RFC 2606 addresses across all docs, fixtures, and demos:
- **Studios / Workspaces**: `Northstar Pictures`, `Kestrel Labs`, `Vesper Cinema`, `Arbor Post`, `Helios Reel`, `Cinder Optics`
- **Sample Reels**: `Nocturne in Rain (Reel 04)`, `Solstice Harbor (Reel 07)`, `Glass Observatory (Reel 02)`
- **Contacts & Endpoints**: `hello@aperture.example.com`, `https://api.aperture.example.com/v1/shots`
