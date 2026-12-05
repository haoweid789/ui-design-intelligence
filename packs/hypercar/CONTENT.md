# CONTENT.md — Hypercar — Bespoke Cathedral (v2.2.0)

## 1. Editorial Voice & Cadence

Write with **machined architectural restraint**. Copy should sound like an engineering curator presenting a one-of-sixteen carbon monocoque inside a private gallery—never hype-driven consumer marketing.

- **Headlines**: Short, monumental, uppercase (`MONOLITH V16`, `BESPOKE CARBON COMMISSION`, `NUMBERED CHASSIS REGISTRY`). Maximum 2–5 words per display block.
- **Technical Specs**: Precise, unadorned, unit-explicit (`1,650 PS`, `420 km/h`, `1,285 kg dry`, `860 kgf @ 300 km/h`).
- **Avoid**: Exclamation marks, casual slang, inflated superlatives (`"revolutionary!"`, `"game-changing"`), or third-party automotive brand references.

---

## 2. Tabular Figures & Formatting Rules

- Apply `font-variant-numeric: tabular-nums` and `JetBrains Mono` to all speeds, downforce values, weights, serial codes, and currencies so live configurator updates never jitter horizontally.
- Always format numbers `>= 1,000` using `.toLocaleString("en-US")` (e.g., `$3,850,000`, `1,285 kg` — never `$3850000` or `1285kg`).
- Format chassis serials with zero-padded uppercase prefix codes (`#VA-001`, `#VA-014`).
- Respect active Metric (`km/h`, `kg`, `kgf`) vs Imperial (`mph`, `lb`, `lbf`) unit preferences consistently across every screen.

---

## 3. Microcopy Patterns (Actions, Empty & Error States)

| Context | Approved Microcopy |
| :--- | :--- |
| **Primary CTA** | `Commission Chassis`, `Reserve Chassis Build`, `Save Preferences` |
| **Secondary Outline CTA** | `Inspect Registry`, `Load Spec in Commission`, `Restore Defaults` |
| **Copy Confirmation** | `Copy Command` → `Copied` (persists `1.8s`, falls back to inline error if clipboard blocked) |
| **Empty Registry Search** | *"No numbered chassis matched your current series filter or serial query."* + `Reset Registry Filters` |
| **Validation Error** | *"Enter a client principal name (minimum 2 characters) to lock this chassis allocation."* |
| **Session Notice** | *"Preferences apply immediately across Home, Commission, and Registry for this preview session."* |
