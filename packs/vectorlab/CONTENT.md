# CONTENT.md — Vectorlab Voice, Microcopy & Numeric Formatting (v2.2.0)

## 1. Editorial Voice & Tone

Vectorlab speaks like a seasoned industrial designer and toolmaker: calm, exact, confident, and allergy-free of marketing hype.

- **Headlines**: Short, rhythmic editorial statements set in `Cormorant Garamond` (`Craft every curve with quiet precision.`, `Native speed, down to the sub-pixel.`). Avoid exclamation points and buzzword stuffing.
- **Controls & Actions**: Direct verb-first labels in `Inter` weight `600` (`Open Inspector`, `Save preferences`, `Reset geometry`, `Copy SVG`). Never use vague labels like `Click here` or `Submit`.
- **Inspector Labels**: Crisp single or two-word technical nouns (`Corner Radius`, `Shadow Blur`, `Stroke Width`, `Fill Swatch`, `Pixel Grid`).

---

## 2. Tabular Figures & Metric Formatting

Always pair numeric telemetry with `font-variant-numeric: tabular-nums` and consistent locale formatting:

- **Currency & Counts**: Format thousands cleanly with `.toLocaleString("en-US")` (e.g., `$1,240`, `42,800 installs`)—never unformatted integers like `$12400`.
- **Coordinates & Units**: Space units cleanly (`24 px`, `2.5 px`, `140%`, `X 116 · Y 172`) with consistent decimal precision so values never bounce horizontally during slider dragging.
- **Release Identifiers**: Use structured IDs (`VL-224`, `v2.2.4`, `Build 4820`) in `JetBrains Mono`.

---

## 3. Microcopy Templates for Key States

| State | Copy Pattern |
| :--- | :--- |
| **Empty Search Results** | Title: `No releases match your filter.` · Body: `Try another keyword or clear the active channel filter.` · Action: `Reset filters` |
| **Clipboard Success** | `Copied command to clipboard.` |
| **Clipboard Failure** | `Clipboard access blocked. Select and copy the command manually.` |
| **Settings Saved** | `Studio preferences updated for this session.` |
| **Validation Error** | `Enter a valid manifest ID using lowercase letters and dots (e.g., com.example.grids).` |
| **Simulated Action Notice** | `Preview mode — changes update the local Inspector session only.` |
