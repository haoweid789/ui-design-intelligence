# CONTENT.md — Solis — Biometric Wellness Voice, Copy & Formatting (v2.2.0)

## 1. Editorial Health Voice & Tone

Solis speaks like a perceptive, calm physiologist writing morning field notes — warm, grounded in personal baselines, and completely free of guilt, hype, or diagnostic alarmism.

- **Observational, Not Prescriptive**: Describe what the sensor measured relative to the member's personal 14-day baseline (`"Overnight HRV rose 9 ms above your 14-day baseline"`) before offering a gentle suggestion (`"A steady morning for longer aerobic work"`).
- **Non-Diagnostic Clarity**: Wellness scores guide rest and movement habits; they are never clinical diagnoses. Use `"Elevated skin temperature (+0.6 °C) — consider extra rest"` rather than alarming medical assertions.
- **Zero Gamified Shaming**: Never punish low readiness or short sleep with harsh red warnings or streak-broken guilt. Frame lower scores calmly (`"Recovery day — prioritize an earlier wind-down"`).
- **Concise Editorial Cadence**: Keep card headlines under 5 words (`"Nocturnal Sleep Architecture"`, `"Morning Readiness"`), narrative insights under 22 words, and button labels to 2–3 direct verbs (`"Log Check-In"`, `"Save Preferences"`, `"Explore Solis"`).

---

## 2. Tabular Biometric Number & Unit Formatting

Every numerical reading MUST render in `font-mono tabular-nums` (`JetBrains Mono`) using consistent spacing between numbers and units:

| Biometric Dimension | Required Format | Good Example | Avoid |
| :--- | :--- | :--- | :--- |
| **Composite Score** | Integer `0`–`100` (no decimal) | `88` | `88.0%`, `88/100 pts` |
| **Baseline Delta** | Signed integer + concise window | `+4 vs 14d` | `up 4 points recently` |
| **Heart Rate Variability** | Integer + space + `ms` | `68 ms` | `68ms`, `68.42 milliseconds` |
| **Resting Heart Rate** | Integer + space + `bpm` | `51 bpm` | `51 BPM` |
| **Sleep Duration** | Hours + `h` + space + minutes + `m` | `7h 48m` | `7.8 hrs`, `07:48:00` |
| **Sleep Window** | 24-hour `HH:MM – HH:MM` (en-dash) | `22:54 – 06:42` | `10:54pm to 6:42am` |
| **Skin Temp Deviation** | Signed one-decimal + space + `°C` / `°F` | `+0.1 °C` / `-0.2 °C` | `0.1C`, `+0.14 °C` |
| **Respiratory Rate** | One decimal + space + `br/min` | `14.2 br/min` | `14.2 breaths per minute` |
| **Percentage / Efficiency** | Integer + `%` (no space) | `92%` | `92 %`, `92.0%` |

---

## 3. Microcopy Patterns (Empty, Sync, Validation & Success)

### Calibration / Empty Baseline
- **Headline**: `"Calibrating your nocturnal baseline"`
- **Body**: `"Wear your Solis sensor for three consecutive nights so readiness and HRV ranges adapt to your physiology."`
- **Action**: `"Preview Sample Night"`

### Sensor Sync Delayed / Error
- **Headline**: `"Last night's sync is paused"`
- **Body**: `"Bring your ring within Bluetooth range or charge above 15% to pull overnight sleep stages."`
- **Action**: `"Retry Sync"`

### Inline Form Validation
- **Missing Email**: `"Enter a valid email address such as clara@example.com."`
- **Out-of-Range Goal**: `"Sleep goals must sit between 5h 00m and 11h 00m."`

### Confirmation Toast (`role="status"`)
- `"Morning check-in saved — tagged with Magnesium & Evening Walk."`
- `"Temperature display switched to °F across dashboard views."`
