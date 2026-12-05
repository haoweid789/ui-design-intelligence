# CONTENT.md — Chassis Industrial Hardware Voice & Readouts (v2.2.0)

Chassis copywriting mirrors precision laboratory instrumentation and industrial equipment manuals: terse, schematic-first, falsifiable, and free of inflated marketing hype.

---

## 1. Editorial Voice & Engraving Conventions

- **Precision Over Adjectives**: Lead with measurable hardware specifications (`24-BIT / 96KHZ`, `1.4 MS ROUNDTRIP`, `CNC 6061 ALUMINUM`, `16-STEP MATRIX`) instead of vague superlatives (`revolutionary`, `magical`, `effortless`, `next-gen`).
- **Dual-Case Hardware Cadence**: Pair clean lowercase or sentence-case series headers (`chassis field series`, `Four-channel portable mixer`) with crisp uppercase `Space Mono` panel engravings (`PREAMP GAIN`, `LP FILTER`, `FIELD ENGINE · RUNNING`, `SEQ-16 MATRIX`).
- **Action-First Actuator Labels**: Keep button and command labels punchy and deterministic (`MOUNT MODULE`, `FLASH FIRMWARE`, `RESET ENGINE`, `RANDOM`, `CLEAR`, `EXPORT PATCH`). Avoid generic `Submit` or `Click here`.

---

## 2. Numeric, Telemetry & Coordinate Formatting

Every quantitative readout MUST use `font-mono tabular-nums`:
- **Audio & DSP Units**: Keep a single space between signed numeric value and unit (`-6 dB`, `+2.5 dB`, `1800 Hz`, `124 BPM`, `1.4 ms`, `42 %`).
- **Bit Depth & Clock**: Format cleanly in uppercase monospace (`24-BIT / 96KHZ`, `4/4 INTERNAL CLOCK`, `SYNC LOCKED`).
- **Step Coordinates & Counts**: Zero-pad sequence steps (`STEP 01/16` .. `STEP 16/16`) and group large inventory counts (`1,240 UNITS`).
- **Firmware & Serial Codes**: Render unit identifiers in compact monospace chips (`TX-01`, `OP-04`, `SEQ-16`, `DSP-96`, `FW v2.4.1`).

---

## 3. UI State Copy Templates

| UI State | Chassis Copy Pattern |
| :--- | :--- |
| **Empty Rack Bay** | Title: `RACK BAY EMPTY` · Body: `Slot 04 has no mounted DSP module. Attach a preamp, filter, or sequencer unit to route audio.` · CTA: `MOUNT MODULE` |
| **Validation Error** | `GAIN_RANGE_ERR: Preamp gain must remain between -24 dB and +12 dB.` |
| **DSP Overload Fault** | `DSP_OVERLOAD (E-409): Audio bus 02 exceeded 96 kHz buffer ceiling.` · Action: `RESET ENGINE` |
| **Factory Reset Confirm** | `Flashing TX-01 permanently clears 16 user pattern banks and calibration offsets. Type TX-01-RESET to confirm.` |
| **Copy Confirmation** | Toggle `COPY` → `COPIED` for `1.8s` + OLED toast `Firmware checksum copied to clipboard.` |

---

## 4. Brand-Safe Sample Entities & Truncation Hygiene

- **Approved Sample Brands & Labs**: `Chassis`, `Northstar Audio Lab`, `Meridian Acoustics`, `Helios Modular`, `Alder Instruments`.
- **Approved Unit Codes & Domains**: `TX-01`, `OP-04`, `SEQ-16`, `DSP-96`, `MOD-08`, `engineer@example.com`, `portal.example.com` (RFC 2606 domains only).
- **Strict Brand Safety**: Never include third-party audio hardware, synthesizer, or software trademarks anywhere in UI copy, docs, or sample fixtures.
- **Overflow Hygiene**: Apply `truncate` and `min-w-0` on OLED status lines, serial numbers, and navigation breadcrumbs so narrow `390px` viewports never overflow horizontally.
