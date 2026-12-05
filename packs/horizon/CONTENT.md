# CONTENT.md — Horizon Voice, Technical Microcopy & Telemetry Formatting (v2.2.0)

## 1. Brand Voice Pillars

- **Calibrated & Factual**: Lead with measurable optical and flight engineering proof (`46 min endurance`, `14.8 stops dynamic range`, `15 m/s crosswind hold`) instead of vague hype adjectives.
- **Showroom Restraint**: Headlines stay tight (3–7 words); descriptions answer exact operator questions about payload weight, sensor readout speed, and reliability.
- **Unit Integrity**: Always display explicit engineering units (`min`, `mm`, `f/1.7`, `Mbps`, `m/s` / `mph`, `km` / `mi`, `g` / `oz`) and honor user unit preferences consistently across every screen.

---

## 2. Numeric & Tabular Formatting Rules

1. **Currency**: Always format with thousands separators via `.toLocaleString("en-US")` (e.g., `$2,199`, `$4,890` — never `$2199` or `$128490`).
2. **Tabular Alignment**: Wrap every price, firmware build (`v04.08.0210`), flight duration, and bitrate in `.hz-tabular` (`font-variant-numeric: tabular-nums`) so numbers never jitter when toggling bundles or unit systems.
3. **Neutral Sample Nomenclature**:
   - Flagship Cinema Rig: `Kestrel 4 Cine` (`HZ-K4C`)
   - Inspection / Documentary Rig: `Vesper 3 Pro` (`HZ-V3P`)
   - Ultracompact Travel Rig: `Arbor Mini Air` (`HZ-AMA`)
   - Handheld Stabilizer: `Helios 6K Handheld` (`HZ-H6K`)
   - Sample Operators / Studios: `Northstar Cinema`, `Meridian Aerial`, `Loomis Filmworks`, `Cinder Field Lab`, domain `horizon-optics.example.com`.

---

## 3. Microcopy Templates

| Surface | Good Copy | Avoid |
| :--- | :--- | :--- |
| Primary Hero CTA | `Compare Cinema Rigs` | `Get Started Now!` |
| Secondary CTA | `Firmware Releases` | `Click Here to Learn More` |
| Empty Firmware Search | `No firmware packages match "thermal" under Kestrel 4 Cine.` + `Reset filters` | `Nothing found :(` |
| Clipboard Fallback | `Clipboard unavailable — select and copy the command manually.` | Silent failure |
| Settings Save | `Studio preferences saved for this session (Imperial units active).` | `Success!` |
| Error Banner | `Telemetry link paused: unable to read calibration profile. Retry sync.` | `Error 500 occurred.` |
