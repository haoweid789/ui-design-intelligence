"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import {
  Camera,
  FrameCorners,
  Lock,
  LockOpen,
  Shuffle,
  Sliders,
  Sparkle,
} from "@phosphor-icons/react";

export type AspectPreset = "21:9" | "16:9" | "4:3" | "1:1" | "9:16";
export type CameraMotionPreset =
  | "Static"
  | "Slow Push"
  | "Dolly Left"
  | "Crane Up"
  | "Handheld";

export interface PromptGenerationPayload {
  prompt: string;
  aspectRatio: AspectPreset;
  cfgScale: number;
  seed: number;
  seedLocked: boolean;
  cameraMotion: CameraMotionPreset;
  durationSeconds: number;
  estimatedCredits: number;
}

export interface PromptParameterDeckProps {
  initialPrompt?: string;
  defaultAspectRatio?: AspectPreset;
  defaultCfgScale?: number;
  defaultSeed?: number;
  defaultSeedLocked?: boolean;
  defaultCameraMotion?: CameraMotionPreset;
  isGenerating?: boolean;
  onGenerate?: (payload: PromptGenerationPayload) => void;
  className?: string;
}

const ASPECT_PRESETS: AspectPreset[] = ["21:9", "16:9", "4:3", "1:1", "9:16"];
const CAMERA_MOTIONS: CameraMotionPreset[] = [
  "Static",
  "Slow Push",
  "Dolly Left",
  "Crane Up",
  "Handheld",
];

function nextDeterministicSeed(current: number): number {
  return ((current * 1664525 + 1013904223) % 89999999) + 10000000;
}

/**
 * JetBrains Mono prompt parameter deck with aspect ratio presets, CFG guidance control,
 * deterministic seed lock/shuffle, camera motion selector, and live credit estimation.
 */
export function PromptParameterDeck({
  initialPrompt = "35mm anamorphic dolly across a rain-slick basalt harbor at twilight, cool indigo mist and distant amber pier beacon, shallow depth of field",
  defaultAspectRatio = "21:9",
  defaultCfgScale = 7.5,
  defaultSeed = 84720911,
  defaultSeedLocked = true,
  defaultCameraMotion = "Slow Push",
  isGenerating = false,
  onGenerate,
  className = "",
}: PromptParameterDeckProps) {
  const promptId = useId();
  const cfgId = useId();
  const seedId = useId();
  const motionId = useId();

  const [prompt, setPrompt] = useState(initialPrompt);
  const [aspectRatio, setAspectRatio] = useState<AspectPreset>(defaultAspectRatio);
  const [cfgScale, setCfgScale] = useState(defaultCfgScale);
  const [seed, setSeed] = useState(defaultSeed);
  const [seedLocked, setSeedLocked] = useState(defaultSeedLocked);
  const [cameraMotion, setCameraMotion] = useState<CameraMotionPreset>(defaultCameraMotion);
  const [durationSeconds, setDurationSeconds] = useState<number>(4);

  useEffect(() => {
    setAspectRatio(defaultAspectRatio);
  }, [defaultAspectRatio]);

  useEffect(() => {
    setSeedLocked(defaultSeedLocked);
  }, [defaultSeedLocked]);

  const estimatedCredits =
    (durationSeconds >= 8 ? 18 : 12) +
    (aspectRatio === "21:9" ? 2 : 0) +
    (cameraMotion === "Static" ? 0 : 2);

  function handleShuffleSeed() {
    setSeed((prev) => nextDeterministicSeed(prev));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = prompt.trim();
    if (!trimmed) return;
    const activeSeed = seedLocked ? seed : nextDeterministicSeed(seed);
    if (!seedLocked) {
      setSeed(activeSeed);
    }
    onGenerate?.({
      prompt: trimmed,
      aspectRatio,
      cfgScale,
      seed: activeSeed,
      seedLocked,
      cameraMotion,
      durationSeconds,
      estimatedCredits,
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Prompt parameter deck"
      style={{ boxShadow: "var(--ap-specular)" }}
      className={`rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-5 text-[var(--card-foreground)] ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div className="flex items-center gap-2">
          <Sliders className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
          <h2 className="font-[var(--font-display)] text-sm font-semibold tracking-[-0.015em] text-[var(--foreground)]">
            Prompt &amp; Optics Deck
          </h2>
        </div>
        <span className="font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums">
          --ar {aspectRatio} · --cfg {cfgScale.toFixed(1)} · --seed {seed}
        </span>
      </div>

      <div className="mt-4">
        <label
          htmlFor={promptId}
          className="mb-1.5 block font-mono text-[10.5px] font-medium uppercase tracking-[0.09em] text-[var(--muted-foreground)]"
        >
          Scene Direction Prompt
        </label>
        <textarea
          id={promptId}
          rows={3}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe lens, lighting, subject motion, and atmosphere..."
          className="w-full resize-y rounded-[8px] border border-[var(--border)] bg-[var(--app-bg)] px-3.5 py-2.5 font-mono text-[13px] leading-[1.55] text-[var(--foreground)] placeholder:text-[var(--ap-ink-faint)] transition-colors duration-150 focus:border-[var(--primary)]"
        />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <span className="mb-1.5 flex items-center gap-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.09em] text-[var(--muted-foreground)]">
            <FrameCorners className="h-3.5 w-3.5" aria-hidden="true" />
            Aspect Ratio
          </span>
          <div role="group" aria-label="Aspect ratio presets" className="flex flex-wrap gap-1.5">
            {ASPECT_PRESETS.map((preset) => {
              const active = aspectRatio === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setAspectRatio(preset)}
                  style={
                    active
                      ? {
                          backgroundColor: "var(--ap-pill-indigo-bg)",
                          borderColor: "var(--ap-pill-indigo-border)",
                          color: "var(--ap-pill-indigo-ink)",
                        }
                      : undefined
                  }
                  className={`rounded-[6px] border px-2.5 py-1.5 font-mono text-xs tabular-nums transition-colors duration-150 ${
                    active
                      ? "font-semibold"
                      : "border-[var(--border)] bg-[var(--app-bg)] text-[var(--muted-foreground)] hover:border-[var(--ap-border-strong)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {preset}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor={cfgId}
              className="font-mono text-[10.5px] font-medium uppercase tracking-[0.09em] text-[var(--muted-foreground)]"
            >
              CFG Guidance Scale
            </label>
            <span className="font-mono text-xs font-semibold text-[var(--primary)] tabular-nums">
              {cfgScale.toFixed(1)}
            </span>
          </div>
          <input
            id={cfgId}
            type="range"
            min={1}
            max={15}
            step={0.5}
            value={cfgScale}
            onChange={(e) => setCfgScale(parseFloat(e.target.value))}
            className="h-9 w-full accent-[var(--primary)]"
          />
        </div>

        <div>
          <label
            htmlFor={seedId}
            className="mb-1.5 block font-mono text-[10.5px] font-medium uppercase tracking-[0.09em] text-[var(--muted-foreground)]"
          >
            Deterministic Seed
          </label>
          <div className="flex items-center gap-1.5">
            <input
              id={seedId}
              type="number"
              value={seed}
              onChange={(e) => {
                const parsed = parseInt(e.target.value, 10);
                if (!Number.isNaN(parsed)) setSeed(Math.max(0, parsed));
              }}
              className="h-9 w-full rounded-[8px] border border-[var(--border)] bg-[var(--app-bg)] px-3 font-mono text-xs text-[var(--foreground)] tabular-nums focus:border-[var(--primary)]"
            />
            <button
              type="button"
              onClick={() => setSeedLocked((prev) => !prev)}
              aria-pressed={seedLocked}
              aria-label={seedLocked ? "Unlock render seed" : "Lock render seed"}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-[var(--border)] bg-[var(--app-bg)] text-[var(--foreground)] transition-colors duration-150 hover:border-[var(--ap-border-strong)]"
            >
              {seedLocked ? (
                <Lock className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
              ) : (
                <LockOpen className="h-4 w-4 text-[var(--muted-foreground)]" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={handleShuffleSeed}
              aria-label="Shuffle render seed"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-[var(--border)] bg-[var(--app-bg)] text-[var(--foreground)] transition-colors duration-150 hover:border-[var(--ap-border-strong)]"
            >
              <Shuffle className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div>
          <label
            htmlFor={motionId}
            className="mb-1.5 flex items-center gap-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.09em] text-[var(--muted-foreground)]"
          >
            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            Camera Motion &amp; Clip Length
          </label>
          <div className="flex items-center gap-2">
            <select
              id={motionId}
              value={cameraMotion}
              onChange={(e) => setCameraMotion(e.target.value as CameraMotionPreset)}
              className="h-9 flex-1 rounded-[8px] border border-[var(--border)] bg-[var(--app-bg)] px-3 font-mono text-xs text-[var(--foreground)] focus:border-[var(--primary)]"
            >
              {CAMERA_MOTIONS.map((motion) => (
                <option key={motion} value={motion}>
                  {motion}
                </option>
              ))}
            </select>
            <div role="group" aria-label="Clip duration" className="flex gap-1">
              {[4, 8].map((sec) => {
                const active = durationSeconds === sec;
                return (
                  <button
                    key={sec}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDurationSeconds(sec)}
                    style={
                      active
                        ? {
                            backgroundColor: "var(--ap-pill-rose-bg)",
                            borderColor: "var(--ap-pill-rose-border)",
                            color: "var(--ap-pill-rose-ink)",
                          }
                        : undefined
                    }
                    className={`h-9 rounded-[8px] border px-2.5 font-mono text-xs tabular-nums transition-colors duration-150 ${
                      active
                        ? "font-semibold"
                        : "border-[var(--border)] bg-[var(--app-bg)] text-[var(--muted-foreground)] hover:border-[var(--ap-border-strong)]"
                    }`}
                  >
                    {sec}s
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
        <div className="flex items-center gap-3 font-mono text-xs text-[var(--muted-foreground)] tabular-nums">
          <span>Est. {durationSeconds === 8 ? "09.4s" : "04.8s"}</span>
          <span aria-hidden="true">·</span>
          <span>{estimatedCredits} credits</span>
        </div>
        <button
          type="submit"
          disabled={isGenerating || prompt.trim().length === 0}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-5 py-2 text-xs font-semibold text-[var(--primary-foreground)] transition-opacity duration-150 hover:opacity-95 disabled:opacity-50"
        >
          <Sparkle className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
          <span>{isGenerating ? "Synthesizing Pass..." : "Generate Shot"}</span>
        </button>
      </div>
    </form>
  );
}
