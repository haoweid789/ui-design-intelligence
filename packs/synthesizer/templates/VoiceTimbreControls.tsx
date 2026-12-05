"use client";

import { Microphone, SlidersHorizontal, Sparkle } from "@phosphor-icons/react";

export type VoicePersonaId = "narrator" | "broadcast" | "studio" | "multilingual";

export interface VoicePersonaOption {
  id: VoicePersonaId;
  name: string;
  role: string;
  accent: string;
  baseLatencyMs: number;
}

export interface VoiceTimbreValues {
  stability: number;
  clarity: number;
  pace: number;
}

export interface VoiceTimbreControlsProps {
  personas?: readonly VoicePersonaOption[];
  selectedPersona: VoicePersonaId;
  onSelectPersona: (id: VoicePersonaId) => void;
  values: VoiceTimbreValues;
  onChangeValues: (next: VoiceTimbreValues) => void;
  onGenerate: () => void;
  generating?: boolean;
}

export const DEFAULT_VOICE_PERSONAS: readonly VoicePersonaOption[] = [
  { id: "narrator", name: "Clara", role: "Narrator", accent: "Warm Studio EN", baseLatencyMs: 118 },
  { id: "broadcast", name: "Orion", role: "Broadcast", accent: "Crisp Documentary", baseLatencyMs: 109 },
  { id: "studio", name: "Maren", role: "Studio", accent: "Intimate Acoustic", baseLatencyMs: 124 },
  { id: "multilingual", name: "Kenji", role: "Multilingual", accent: "29 Languages", baseLatencyMs: 132 },
];

/**
 * Synthesizer voice persona deck + Stability / Clarity / Pace timbre sliders
 * with accessible numeric readouts and inverted ivory pill Generate Speech trigger.
 */
export function VoiceTimbreControls({
  personas = DEFAULT_VOICE_PERSONAS,
  selectedPersona,
  onSelectPersona,
  values,
  onChangeValues,
  onGenerate,
  generating = false,
}: VoiceTimbreControlsProps) {
  return (
    <section
      aria-label="Voice timbre and persona controls"
      className="sy-deck p-5 flex flex-col gap-5"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={16} weight="bold" style={{ color: "var(--highlight)" }} aria-hidden="true" />
          <h2 className="text-sm font-semibold">Voice Persona &amp; Timbre</h2>
        </div>
        <span className="sy-mono text-[11px]" style={{ color: "var(--muted-foreground)" }}>
          Neural v2.2
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2" role="radiogroup" aria-label="Voice persona">
        {personas.map((persona) => {
          const active = persona.id === selectedPersona;
          return (
            <button
              key={persona.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onSelectPersona(persona.id)}
              className="sy-voice-lift flex items-start justify-between gap-2 rounded-[var(--radius-sm)] border p-3 text-left transition-colors"
              style={{
                backgroundColor: active ? "var(--sy-surface-active)" : "var(--sy-panel-inset)",
                borderColor: active ? "var(--highlight)" : "var(--border)",
              }}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-sm font-semibold">
                  <Microphone
                    size={13}
                    weight={active ? "fill" : "regular"}
                    style={{ color: active ? "var(--highlight)" : "var(--muted-foreground)" }}
                    aria-hidden="true"
                  />
                  <span>{persona.name}</span>
                  <span className="text-xs font-normal" style={{ color: "var(--muted-foreground)" }}>
                    · {persona.role}
                  </span>
                </div>
                <div className="mt-1 text-xs" style={{ color: "var(--muted-foreground)" }}>
                  {persona.accent}
                </div>
              </div>
              <span className="sy-mono text-[11px] shrink-0" style={{ color: "var(--highlight)" }}>
                {persona.baseLatencyMs} ms
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4">
        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <label htmlFor="sy-tpl-stability" className="font-medium">
              Stability
            </label>
            <span className="sy-mono sy-detent-snap" style={{ color: "var(--highlight)" }}>
              {values.stability}%
            </span>
          </div>
          <input
            id="sy-tpl-stability"
            type="range"
            min={10}
            max={100}
            step={1}
            value={values.stability}
            aria-valuetext={`${values.stability} percent stability`}
            onChange={(e) => onChangeValues({ ...values, stability: Number(e.target.value) })}
            className="w-full"
            style={{ accentColor: "var(--highlight)" }}
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <label htmlFor="sy-tpl-clarity" className="font-medium">
              Clarity &amp; Presence
            </label>
            <span className="sy-mono sy-detent-snap" style={{ color: "var(--highlight)" }}>
              {values.clarity}%
            </span>
          </div>
          <input
            id="sy-tpl-clarity"
            type="range"
            min={20}
            max={100}
            step={1}
            value={values.clarity}
            aria-valuetext={`${values.clarity} percent clarity`}
            onChange={(e) => onChangeValues({ ...values, clarity: Number(e.target.value) })}
            className="w-full"
            style={{ accentColor: "var(--highlight)" }}
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <label htmlFor="sy-tpl-pace" className="font-medium">
              Delivery Pace
            </label>
            <span className="sy-mono sy-detent-snap" style={{ color: "var(--highlight)" }}>
              {values.pace.toFixed(2)}x
            </span>
          </div>
          <input
            id="sy-tpl-pace"
            type="range"
            min={0.75}
            max={1.35}
            step={0.05}
            value={values.pace}
            aria-valuetext={`${values.pace.toFixed(2)} times playback speed`}
            onChange={(e) => onChangeValues({ ...values, pace: Number(e.target.value) })}
            className="w-full"
            style={{ accentColor: "var(--highlight)" }}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={onGenerate}
        disabled={generating}
        className="sy-btn-pill sy-pill-press h-11 w-full px-5 text-sm"
      >
        <Sparkle size={16} weight="fill" aria-hidden="true" />
        <span>{generating ? "Synthesizing audio..." : "Generate Speech"}</span>
      </button>
    </section>
  );
}
