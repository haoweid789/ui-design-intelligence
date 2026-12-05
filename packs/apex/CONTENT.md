# CONTENT.md — Apex — Aerospace & Mobility (v2.2.0)

## 1. Voice & Editorial Tone

**Apex — Aerospace & Mobility** speaks with the calm, quantitative restraint of a flight director reading telemetry and a chief engineer presenting wind-tunnel test results.

- **Quantitative over Promotional**: Replace vague superlatives (`"Revolutionary blazing-fast rocket!"`) with exact engineering facts (`"150 t LEO payload · 33-engine booster · 24-hour pad turnaround"`).
- **Austere & Direct**: Keep headlines to 2–5 words in uppercase `Barlow Condensed`. Limit hero supporting copy to 1–2 concise sentences (`<= 28 words`).
- **Zero Exclamation Marks**: Even critical launch milestones (`ORBITAL INSERTION CONFIRMED`) and critical faults (`PROPELLANT VALVE HOLD · PAD 39B`) state facts calmly without exclamation points.
- **Neutral Sample Entities**: Always use original synthetic fixtures (`Northstar Orbital`, `Kestrel Mobility`, `Vesper Propulsion`, `Helios Avionics`, `Arbor Composite`, `Cinder Track`) and RFC 2606 domains (`example.com`). Never borrow third-party company or vehicle names.

---

## 2. Microcopy & Capitalization Rules

| Element | Case Style | Font & Tracking | Good Example | Avoid |
| :--- | :--- | :--- | :--- | :--- |
| **Hero / Section Display** | `UPPERCASE` | Barlow Condensed `700` `+0.04em` | `KESTREL HEAVY` / `ORBITAL ASCENSION` | `Welcome to our awesome rocket` |
| **Eyebrow / Channel Tag** | `UPPERCASE` | JetBrains Mono `500` `+0.12em` | `MISSION NST-14 · PAD 39B` | `mission updates` |
| **Ghost / Crimson CTAs** | `UPPERCASE` | JetBrains Mono `600` `+0.12em` | `INSPECT TELEMETRY` / `RESERVE SLOT` | `Click here to learn more!` |
| **Status Badges** | `UPPERCASE` | JetBrains Mono `600` `+0.10em` | `NOMINAL` · `HOLD` · `ABORT` · `TRACK READY` | `Everything is working great` |
| **Body & Option Descriptions** | Sentence case | Inter `400` `0` | `Tri-motor torque vectoring with ceramic thermal rotors.` | `TRI-MOTOR TORQUE VECTORING...` |
| **Input Labels** | `UPPERCASE` | JetBrains Mono `500` `+0.10em` | `PAYLOAD MASS (KG)` | `Enter your payload mass here:` |

---

## 3. Tabular Numeric & Telemetry Formatting

Every numerical string rendered in Apex MUST apply `font-mono tabular-nums` and obey consistent unit conventions:

- **Mission Clocks**: `T-00:14:22` (pre-ignition countdown) and `T+00:08:41` (mission elapsed time). Always zero-pad hours, minutes, and seconds.
- **Velocity & Altitude**: `7.68 km/s` (`17,180 mph`), `540.2 km` (`335.7 mi`). Always include one thin space between figure and SI unit symbol.
- **Performance Acceleration**: `1.98 s` (`0–100 km/h`), `1,080 kW` (`1,448 hp`), `840 km` WLTP range.
- **Signed Deltas**: Always include explicit sign (`+42 kN`, `-18 kg`, `+0.4%`) so positive/negative shifts scan effortlessly.
- **Timestamps**: Use unambiguous UTC (`2026-12-18 04:20 UTC`) in flight manifests and telemetry logs.
- **Currency & Reservations**: Format deposits and charter allocations with explicit currency code or symbol and zero-padded separators (`$148,500`, `$2,500 DEPOSIT`).

---

## 4. State Copy Templates (Empty, Loading, Error, Confirmation)

### Loading States
- Headline: `SYNCHRONIZING TELEMETRY STREAM`
- Subtext: `Acquiring latest orbital state vectors from Pad 39B.`

### Empty States
- Headline: `NO MATCHING FLIGHT RECORDS`
- Subtext: `Adjust mission phase filters or clear the active search query to inspect the full manifest.`
- Action CTA: `RESET FILTERS`

### Error States
- Headline: `DOWNLINK SIGNAL INTERRUPTED`
- Subtext: `Telemetry relay telemetry.example.com timed out after 5,000 ms (Code: ERR_LINK_504).`
- Action CTA: `RETRY CONNECTION`

### Inline Validation Copy
- Payload over limit: `Payload mass (26,400 kg) exceeds Kestrel Heavy LEO limit of 22,800 kg.`
- Invalid email: `Enter a verified flight operations address (e.g., ops@example.com).`

### Toast Confirmations
- Configurator save: `Build specification saved · Kestrel GT-R (Metric units active).`
- Clipboard copy: `Telemetry endpoint copied to clipboard.` (button text swaps to `COPIED` for `1.8s`).
