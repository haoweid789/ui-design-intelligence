# Touring — German Motorsport — Content & Microcopy Guide (v2.2.0)

## 1. Engineering Voice

Touring writes with crisp European engineering economy:
- **Stamped Designations + Measured Specs**: Pair bold uppercase chassis codes (`RS-640`, `ATELIER`, `TRACK DAYS`) with restrained technical proof (`640 HP`, `780 Nm`, `1,518 kg curb`, `340 kg downforce`).
- **Verifiable Hardware Tradeoffs**: State exact weight and aerodynamic deltas next to every Atelier package (`Forged Center-Lock: −14 kg`, `Carbon Ceramic: −18 kg`, `GT Aero Wing: +115 kg downforce`).
- **Original Neutral Naming**: Use original neutral designations (`Touring RS-640`, `Eifel North`, `Hockenheim GP`, `Spa-Ardennes`, `Monza Fast`) and RFC 2606 domains (`atelier@touring-motorsport.example.com`).

---

## 2. Tabular Formatting & Velocity Units

- Always apply `.tr-mono` (`tabular-nums`) to lap times (`1:24.812`), weights (`1,518 kg`), speeds (`318 km/h` / `198 mph`), RPM (`8,800 RPM`), and prices (`$148,500`).
- Format all values `>= 1,000` with `.toLocaleString("en-US")`.
- Respect user velocity unit selection (`km/h` vs `mph`) seamlessly across `Home`, `Atelier`, and `Track Days` (`1 km/h = 0.621371 mph`).

---

## 3. Empty, Error & Confirmation Microcopy

- **Search Placeholder**: `Filter laps or chassis builds by circuit, ID, or driver...`
- **Empty Manifest State**: `No track sessions or chassis allocations match that filter.` + `Reset Circuit Filter`
- **Clipboard Fallback**: `Clipboard restricted — copy command manually.`
- **Settings Confirmation**: `Motorsport settings applied to Atelier, Home, and Track Days for this session.`
