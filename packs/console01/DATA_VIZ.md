# DATA_VIZ.md — Console01 — Y2K Chrome Web (v2.2.0)

## 1. Five-Series Console HUD Telemetry Palette

| Variable | Dark Hex | Light Hex | Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#f59e0b` | `#b45309` | Series 1 — Amber LED primary rating & save velocity |
| `--chart-2` | `#818cf8` | `#4338ca` | Series 2 — Periwinkle club activity & cartridge demand |
| `--chart-3` | `#38bdf8` | `#0369a1` | Series 3 — Signal cyan 60 FPS frame-pacing trace |
| `--chart-4` | `#34d399` | `#047857` | Series 4 — Emerald verified speedrun clears |
| `--chart-5` | `#f87171` | `#be123c` | Series 5 — Coral boss-tier difficulty index |

---

## 2. Colorblind-Safe & Accessibility Standards

1. **Dual Encoding**: Never convey status or chart series by color alone. Pair strokes with explicit mono legends, tabular min/max callouts, or dash-pattern cues.
2. **Screen-Reader Data Tables**: Every `<Sparkline />` and `<CircuitStatusHud />` includes `role="img"`, an informative `aria-label`, and an `.sr-only` data caption summarizing exact figures.
3. **Zero-Collision Opaque Pills**: Every SVG node annotation sits inside an opaque `rx="4"` pill padded away from polylines and PCB traces so glyphs never intersect strokes.
4. **Reduced Motion & Offscreen Pause**: Freeze signal dashes cleanly when offscreen (`data-offscreen="true"`) or under `prefers-reduced-motion: reduce`.
