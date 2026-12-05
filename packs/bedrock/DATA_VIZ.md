# DATA_VIZ.md — Bedrock — Carbon Infra (v2.2.0)

## 1. Five-Series Colorblind-Safe Telemetry Palette

Bedrock telemetry maps directly onto declarative infrastructure states with explicit textual labels and distinct visual patterns so charts remain legible under color-vision deficiencies:

| Series Token | Light Hex | Dark Hex | Primary Infrastructure Metric | Pattern / Marker Backup |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#0f62fe` | `#4589ff` | Managed resource fleet volume | Solid 2px stroke + sharp 0px end square |
| `--chart-2` | `#198038` | `#42be65` | Converged apply & `+ add` velocity | Solid 2px stroke + `+` summary prefix |
| `--chart-3` | `#8e6a00` | `#f1c21b` | Detected drift & `~ change` volume | Dashed `4 2` stroke + `~` prefix |
| `--chart-4` | `#da1e28` | `#ff8389` | Destructive `- destroy` & policy blocks | Dotted `2 2` stroke + `-` prefix |
| `--chart-5` | `#525252` | `#a8a8a8` | Baseline plan execution seconds | Thin 1.5px neutral reference line |

---

## 2. Architectural Chart Craft Rules

- **Strict 0px Geometry**: Plan bars, bar segments, endpoint markers, and label pill boxes strictly use `rx="0"` (`0px` corners).
- **Zero Text Collisions**: Every SVG axis label or live readout sits inside an opaque `0px` framed backdrop rectangle (`fill="var(--bd-carbon-surface)"` on dark panels or `fill="var(--surface)"` on light panels) positioned clear of plotted curves and grid hairlines.
- **Explicit Proportional Plan Bars**: Pair numeric `+ add / ~ change / - destroy` counters directly above horizontal `.bd-plan-bar` segments so operators immediately read relative blast radius.
- **Accessible Sparkline Tables (`Sparkline.tsx`)**: Every `<Sparkline />` provides `role="img"` with a quantified `aria-label` AND a `<table className="sr-only">` listing minimum, average, maximum, and latest values.
