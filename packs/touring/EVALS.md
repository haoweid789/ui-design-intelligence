# Touring — German Motorsport — Evaluation Assertions (v2.2.0)

Automated and visual assertions required before releasing any Touring surface:

1. **Sharp `2px` Machined Geometry**:
   - All buttons, cards, selects, and drawers use `2px` (`0.125rem`) corners (`maxCornerRadiusRem: 0.25`), and `uikits-md check touring` exits with `0` errors.
2. **Studio Motorsport Photography Centerpiece (`CLS === 0`)**:
   - Hero embeds verified `/images/hero-motorsport.webp` (`fetchPriority="high"`, `object-fit: cover`, locked `16:9` aspect ratio, calibrated scrim). Zero cartoon car SVGs.
3. **Collision-Free SVG Tachometer Telemetry**:
   - Interactive drive-mode tabs (`Road` / `Sport` / `Track`) sweep the tachometer gauge and update HP, Torque Nm, and 0–100 readouts cleanly with zero overlapping text.
4. **Live Atelier Weight, Downforce & Price Calculator**:
   - Toggling Paint, Forged Wheels, Carbon Ceramic Brakes, and Track Telemetry Pack recalculates curb weight (`kg`), downforce (`kg`), and build price live, and submitting allocates a new record into `Track Days`.
5. **Settings Propagation & Capture-Phase Escape**:
   - Switching `km/h` vs `mph`, toggling tri-tone telemetry dividers, or selecting default circuit updates `Home`, `Atelier`, and `Track Days`; `Cmd/Ctrl+K` palette and `TouringSelect` respect nested Escape.
6. **Zero Overflow & Drawer Header Integrity**:
   - `0px` horizontal overflow and `0` overlapping/clipped header controls across `390px`, `720px`, `900px`, `960px`, `1080px`, and `1280px` widths.
