# Aurora — Electric Mobility — Content & Microcopy Guide (v2.2.0)

## 1. Editorial Voice

Aurora writes with calm, understated engineering confidence:
- **Zero Hype, Pure Specification**: Lead with concrete WLTP range (`710 km`), 0–100 sprint (`3.1 s`), 800V peak charging (`350 kW`), and transparent total pricing (`$64,900`).
- **Two-Action Restraint**: Every hero or configurator stage exposes at most one solid primary CTA (`Configure GT-E`, `Reserve Build`) and one ghost secondary CTA (`Deliveries`, `Compare Trims`).
- **Original Neutral Naming**: Use neutral original models and hubs (`Aurora GT-E`, `Nordic Ring Hub`, `Alpine Corridor`, `Pacific Coast Bay`, `Kyoto Fast-Charge`) and RFC 2606 domains (`concierge@aurora-mobility.example.com`).

---

## 2. Tabular Numeric & Unit Discipline

- Apply `.au-mono` (`tabular-nums`) to every distance, speed, power, stall count, and currency readout.
- Format all currency and thousands cleanly with `.toLocaleString("en-US")` (`$64,900`, `$1,049/mo`).
- Respect user Settings (`km` vs `mi`) consistently across `Home`, `Configurator`, and `Deliveries` (`1 km = 0.621371 mi`).

---

## 3. Empty, Error & Confirmation Copy

- **Search Placeholder**: `Filter hubs or reservations by city, ID, or region...`
- **Empty Hub State**: `No stations or build allocations match that filter.` + `Reset Region Filter`
- **Clipboard Fallback**: `Clipboard restricted — select and copy command manually.`
- **Settings Confirmation**: `Showroom preferences applied to Configurator and Deliveries for this session.`
