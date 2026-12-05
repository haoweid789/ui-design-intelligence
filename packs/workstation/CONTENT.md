# CONTENT.md — Workstation Retail Voice & Microcopy Standard (v2.2.0)

## 1. Editorial Voice

Write like an industrial hardware engineering team talking directly to technical buyers, creative directors, and IT fleet leads:

- **Direct, Concrete, Measurable**: Lead with acoustic floor (`22.4 dBA`), memory bandwidth (`5600 MT/s ECC`), optical latency (`9.8 ms`), and delivery SLA (`Ships in 4 business days`) instead of vague lifestyle hype.
- **Binary Clarity**: Keep marketing headlines concise (`4–9 words`), one crisp supporting sentence, and a single unambiguous signal-blue verb (`Configure Tower M4`, `Request Fleet Quote`, `Reserve Configuration`).
- **Neutral Original Naming**: Use original product and organization identifiers (`Workstation Tower M4`, `Northstar 6K Display`, `Kestrel Spatial Visor`, `Helios Thread`, `Arbor Labs`, `Vesper Robotics`, `example.com`).

## 2. Numeric & Technical Formatting

- Format every integer `>= 1,000` with `.toLocaleString("en-US")`: `$5,280`, `$168,960`, `1,600 nits`.
- Always apply `.ws-tabular` (`font-variant-numeric: tabular-nums`) and `JetBrains Mono` to SKUs (`WS-32C-128G-4T`), order numbers (`WS-2026-4108`), wattages (`453 W`), and noise ratings (`24.7 dBA`).
- Separate unit symbols with a single non-breaking or standard space (`453 W`, `24.7 dBA`, `4 TB`, `120 Hz`).

## 3. State Microcopy Patterns

- **Empty Search**: *"No fleet orders match your current filter. Clear your search query or reset status filters to inspect all 8 studio allocations."* + `[Reset Filters]`
- **Settings Saved**: *"Preferences applied for this preview session — prices and telemetry updated across Configure and Orders."*
- **Clipboard Success**: *"Copied `npx uikits-md add workstation` to clipboard."*
- **Clipboard Fallback**: *"Clipboard access is blocked in this frame — select the command text above and press Ctrl/Cmd+C."*
