"use client";

import { useState } from "react";
import { Minus, Pause, Play, Plus, SlidersHorizontal, Waveform } from "@phosphor-icons/react";

export interface ChannelStrip {
  id: string;
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  step: number;
  accent?: boolean;
  muted?: boolean;
}

const DEFAULT_CHANNELS: ChannelStrip[] = [
  { id: "gain", label: "PREAMP GAIN", unit: "dB", value: -6, min: -24, max: 12, step: 2, accent: true },
  { id: "cutoff", label: "LP FILTER", unit: "Hz", value: 1800, min: 200, max: 4800, step: 200 },
  { id: "drive", label: "TAPE DRIVE", unit: "%", value: 42, min: 0, max: 100, step: 6 },
  { id: "mix", label: "WET / DRY", unit: "%", value: 65, min: 0, max: 100, step: 5 },
];

const DIAL_RADIUS = 26;
const DIAL_CIRCUMFERENCE = 2 * Math.PI * DIAL_RADIUS;
const DIAL_ARC_LENGTH = DIAL_CIRCUMFERENCE * 0.75;

/**
 * Interactive industrial hardware channel strip and transport deck
 * bound 100% to Chassis v2.2.0 semantic CSS variables across Matte Aluminum and Obsidian Rig themes.
 */
export function HardwareKnobGrid({
  initialChannels = DEFAULT_CHANNELS,
  initialBpm = 124,
}: {
  initialChannels?: ChannelStrip[];
  initialBpm?: number;
}) {
  const [channels, setChannels] = useState<ChannelStrip[]>(initialChannels);
  const [playing, setPlaying] = useState(true);
  const [bpm, setBpm] = useState(initialBpm);
  const [selectedId, setSelectedId] = useState(initialChannels[0]?.id ?? "gain");

  function nudgeChannel(id: string, delta: number) {
    setChannels((prev) =>
      prev.map((ch) => {
        if (ch.id !== id) return ch;
        const next = Math.max(ch.min, Math.min(ch.max, ch.value + delta * ch.step));
        return { ...ch, value: next };
      }),
    );
    setSelectedId(id);
  }

  function toggleMute(id: string) {
    setChannels((prev) =>
      prev.map((ch) => (ch.id === id ? { ...ch, muted: !ch.muted } : ch)),
    );
  }

  const armedChannels = channels.filter((ch) => !ch.muted).length;

  return (
    <section
      aria-label="Modular Hardware Parameter Console"
      className="rounded-[var(--ch-bezel-radius)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] shadow-[var(--ch-emboss)] p-4 sm:p-5 space-y-4"
    >
      {/* Top Pitch-Black OLED Schematic Readout Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--ch-keycap-radius)] bg-[var(--bay-bg)] text-[var(--bay-foreground)] px-4 py-3 border border-[var(--bay-border)]">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause transport" : "Start transport"}
            aria-pressed={playing}
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--ch-keycap-radius)] font-mono transition-transform active:translate-y-[1px] cursor-pointer ${
              playing
                ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                : "bg-[var(--bay-surface)] text-[var(--bay-foreground)] hover:opacity-85"
            }`}
          >
            {playing ? (
              <Pause className="h-4 w-4" weight="fill" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4" weight="fill" aria-hidden="true" />
            )}
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[var(--bay-muted)]">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  playing ? "bg-[var(--accent)] ch-led-pulse" : "bg-[var(--bay-muted)]"
                }`}
              />
              <span>FIELD ENGINE · {playing ? "RUNNING" : "STANDBY"}</span>
            </div>
            <div className="truncate font-mono text-xs font-bold tabular-nums text-[var(--bay-foreground)] mt-0.5">
              ACTIVE: {channels.find((c) => c.id === selectedId)?.label ?? "MASTER"}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs tabular-nums">
          <Waveform className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <span className="text-[var(--bay-muted)]">BPM</span>
          <button
            type="button"
            onClick={() => setBpm((b) => Math.max(60, b - 2))}
            aria-label="Decrease tempo"
            className="rounded-[var(--ch-keycap-radius)] border border-[var(--bay-border)] p-1 text-[var(--bay-foreground)] hover:bg-[var(--bay-surface)] active:translate-y-[1px] cursor-pointer"
          >
            <Minus className="h-3 w-3" aria-hidden="true" />
          </button>
          <span className="w-8 text-center font-bold">{bpm}</span>
          <button
            type="button"
            onClick={() => setBpm((b) => Math.min(200, b + 2))}
            aria-label="Increase tempo"
            className="rounded-[var(--ch-keycap-radius)] border border-[var(--bay-border)] p-1 text-[var(--bay-foreground)] hover:bg-[var(--bay-surface)] active:translate-y-[1px] cursor-pointer"
          >
            <Plus className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* 4-Column Molded Rotary Encoder Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {channels.map((ch) => {
          const ratio = Math.max(0, Math.min(1, (ch.value - ch.min) / (ch.max - ch.min || 1)));
          const angle = -135 + ratio * 270;
          const arcOffset = DIAL_ARC_LENGTH * (1 - ratio);
          const isSelected = ch.id === selectedId;

          return (
            <div
              key={ch.id}
              className={`rounded-[var(--ch-bezel-radius)] border p-3.5 transition-colors duration-150 ${
                isSelected
                  ? "border-[var(--accent)] bg-[var(--card)] shadow-[var(--ch-detent-shadow)]"
                  : "border-[var(--border)] bg-[var(--card)]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                  {ch.label}
                </span>
                <button
                  type="button"
                  onClick={() => toggleMute(ch.id)}
                  aria-pressed={Boolean(ch.muted)}
                  aria-label={`${ch.muted ? "Unmute" : "Mute"} ${ch.label}`}
                  className={`rounded-[var(--radius)] px-1.5 py-0.5 font-mono text-[9.5px] font-bold uppercase cursor-pointer ${
                    ch.muted
                      ? "bg-[var(--destructive)] text-[var(--destructive-foreground)]"
                      : "border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {ch.muted ? "MUTE" : "ON"}
                </button>
              </div>

              {/* Precision Tactile SVG Dial & Live Parameter Arc */}
              <div className="my-3 flex items-center justify-center">
                <div className="relative flex h-16 w-16 items-center justify-center">
                  <svg
                    viewBox="0 0 64 64"
                    className="absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    <circle
                      cx="32"
                      cy="32"
                      r={DIAL_RADIUS}
                      fill="none"
                      stroke="var(--border)"
                      strokeWidth="3"
                      strokeDasharray={`${DIAL_ARC_LENGTH.toFixed(2)} ${DIAL_CIRCUMFERENCE.toFixed(2)}`}
                      transform="rotate(135 32 32)"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r={DIAL_RADIUS}
                      fill="none"
                      stroke={
                        ch.muted
                          ? "var(--destructive)"
                          : ch.accent
                          ? "var(--accent)"
                          : "var(--foreground)"
                      }
                      strokeWidth="3"
                      strokeDasharray={`${DIAL_ARC_LENGTH.toFixed(2)} ${DIAL_CIRCUMFERENCE.toFixed(2)}`}
                      strokeDashoffset={arcOffset.toFixed(2)}
                      transform="rotate(135 32 32)"
                      className="transition-[stroke-dashoffset] duration-150"
                    />
                  </svg>
                  <div className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] shadow-[var(--ch-emboss)]">
                    <div
                      className="h-full w-full flex items-start justify-center pt-1.5 transition-transform duration-150"
                      style={{ transform: `rotate(${angle}deg)` }}
                    >
                      <span
                        className={`h-2.5 w-1 rounded-full ${
                          ch.muted
                            ? "bg-[var(--destructive)]"
                            : ch.accent
                            ? "bg-[var(--accent)]"
                            : "bg-[var(--foreground)]"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border)]">
                <button
                  type="button"
                  onClick={() => nudgeChannel(ch.id, -1)}
                  aria-label={`Decrease ${ch.label}`}
                  className="rounded-[var(--ch-keycap-radius)] border border-[var(--border)] bg-[var(--surface)] p-1 text-[var(--foreground)] hover:border-[var(--foreground)] active:translate-y-[1px] cursor-pointer"
                >
                  <Minus className="h-3 w-3" aria-hidden="true" />
                </button>
                <span className="font-mono text-xs font-bold tabular-nums text-[var(--foreground)]">
                  {ch.value} {ch.unit}
                </span>
                <button
                  type="button"
                  onClick={() => nudgeChannel(ch.id, 1)}
                  aria-label={`Increase ${ch.label}`}
                  className="rounded-[var(--ch-keycap-radius)] border border-[var(--border)] bg-[var(--surface)] p-1 text-[var(--foreground)] hover:border-[var(--foreground)] active:translate-y-[1px] cursor-pointer"
                >
                  <Plus className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[var(--muted-foreground)] pt-1">
        <span className="inline-flex items-center gap-1.5">
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          ANODIZED CNC MATRIX · 24-BIT / 96KHZ
        </span>
        <span className="tabular-nums">
          {armedChannels}/{channels.length} CHANNELS ARMED
        </span>
      </div>
    </section>
  );
}
