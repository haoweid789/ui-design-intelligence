"use client";

import { useState } from "react";
import { Cpu, GameController, Sliders, SpeakerHigh } from "@phosphor-icons/react";
import { Sparkline } from "./Sparkline";
import { StatusBadge } from "./StatusBadge";

export interface ControllerPreset {
  id: string;
  label: string;
  pollingHz: number;
  latencyMs: string;
  triggerTravelMm: string;
  hapticTorque: string;
  batteryHours: number;
  summary: string;
  curveSamples: number[];
}

export interface ControllerSpecPanelProps {
  presets?: readonly ControllerPreset[];
  heroMediaSrc?: string;
  heroMediaAlt?: string;
}

const DEFAULT_PRESETS: readonly ControllerPreset[] = [
  {
    id: "esports-120",
    label: "Esports 120 Hz",
    pollingHz: 1000,
    latencyMs: "0.8 ms",
    triggerTravelMm: "1.2 mm lock",
    hapticTorque: "42% crisp",
    batteryHours: 14,
    summary: "Short-throw adaptive trigger locks paired with 1,000 Hz 2.4 GHz wireless or direct USB-C polling for tournament frame pacing.",
    curveSamples: [118, 120, 120, 119, 120, 120, 120, 119, 120, 120, 120, 120],
  },
  {
    id: "cinema-haptics",
    label: "Cinema Haptics",
    pollingHz: 500,
    latencyMs: "1.6 ms",
    triggerTravelMm: "4.8 mm full",
    hapticTorque: "100% dual-actuator",
    batteryHours: 11,
    summary: "Full progressive trigger tension and directional voice-coil actuators tuned for environmental weather, footsteps, and recoil.",
    curveSamples: [60, 60, 59, 60, 60, 60, 60, 60, 59, 60, 60, 60],
  },
  {
    id: "endurance",
    label: "Endurance Eco",
    pollingHz: 250,
    latencyMs: "2.4 ms",
    triggerTravelMm: "3.2 mm balanced",
    hapticTorque: "60% balanced",
    batteryHours: 19,
    summary: "Balanced actuator load and adaptive LED dimming extending long campaign sessions up to 19 hours on a single charge.",
    curveSamples: [88, 90, 90, 89, 90, 90, 90, 90, 89, 90, 90, 90],
  },
];

/**
 * Interactive tactile controller telemetry panel with live preset switching,
 * frame-pacing sparkline, and verified studio hardware imagery support.
 */
export function ControllerSpecPanel({
  presets = DEFAULT_PRESETS,
  heroMediaSrc = "/images/hero-esports.webp",
  heroMediaAlt = "Carbon-weave wireless tactile console controller floating above an illuminated hexagonal esports plinth",
}: ControllerSpecPanelProps) {
  const [activeId, setActiveId] = useState<string>(presets[0]?.id ?? "esports-120");
  const active = presets.find((p) => p.id === activeId) ?? presets[0];

  if (!active) return null;

  return (
    <section
      aria-label="Tactile controller hardware telemetry"
      style={{ boxShadow: "var(--ar-tile-shadow)" }}
      className="grid gap-6 rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 lg:grid-cols-12"
    >
      <div className="space-y-4 lg:col-span-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <StatusBadge tone="cyan" label="Pulse Tactile Controller" />
          <span className="ar-mono text-xs text-[var(--muted-foreground)]">
            2.4 GHz · USB-C Direct
          </span>
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)]">
          <img
            src={heroMediaSrc}
            alt={heroMediaAlt}
            className="h-full w-full object-cover"
          />
        </div>

        <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
          {active.summary}
        </p>
      </div>

      <div className="flex flex-col justify-between gap-5 lg:col-span-6">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Controller tuning profiles">
            {presets.map((preset) => {
              const selected = preset.id === active.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(preset.id)}
                  style={
                    selected
                      ? {
                          backgroundColor: "var(--primary)",
                          color: "var(--primary-foreground)",
                          borderColor: "var(--primary)",
                        }
                      : undefined
                  }
                  className="rounded-full border border-[var(--border)] bg-[var(--background)] px-3.5 py-1.5 text-xs font-semibold text-[var(--muted-foreground)] transition-colors hover:border-[var(--ring)] hover:text-[var(--foreground)]"
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-3.5">
              <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                <Cpu size={13} aria-hidden="true" />
                <span>Polling Rate</span>
              </div>
              <p className="ar-mono mt-1.5 text-xl font-semibold text-[var(--foreground)]">
                {active.pollingHz.toLocaleString("en-US")} Hz
              </p>
            </div>

            <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-3.5">
              <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                <Sliders size={13} aria-hidden="true" />
                <span>Input Latency</span>
              </div>
              <p className="ar-mono mt-1.5 text-xl font-semibold text-[var(--accent)]">
                {active.latencyMs}
              </p>
            </div>

            <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-3.5">
              <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                <GameController size={13} aria-hidden="true" />
                <span>Trigger Throw</span>
              </div>
              <p className="ar-mono mt-1.5 text-base font-semibold text-[var(--foreground)]">
                {active.triggerTravelMm}
              </p>
            </div>

            <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-3.5">
              <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                <SpeakerHigh size={13} aria-hidden="true" />
                <span>Haptic Torque</span>
              </div>
              <p className="ar-mono mt-1.5 text-base font-semibold text-[var(--foreground)]">
                {active.hapticTorque}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-4">
          <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-[var(--muted-foreground)]">
            <span>FRAME STABILITY · {active.label.toUpperCase()}</span>
            <span>EST. {active.batteryHours}H BATTERY</span>
          </div>
          <Sparkline
            data={active.curveSamples}
            label={`${active.label} frame pacing telemetry`}
            tone="cyan"
          />
        </div>
      </div>
    </section>
  );
}
