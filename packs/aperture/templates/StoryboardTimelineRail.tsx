"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import {
  CaretLeft,
  CaretRight,
  FilmStrip,
  Pause,
  Play,
  Waveform,
} from "@phosphor-icons/react";
import { StatusBadge, type ApertureBadgeTone } from "./StatusBadge";

export interface StoryboardClip {
  id: string;
  code: string;
  title: string;
  aspectRatio: string;
  durationSec: number;
  seed: number;
  status: ApertureBadgeTone;
  motionEnergy?: number[];
}

export interface StoryboardTimelineRailProps {
  clips?: StoryboardClip[];
  activeClipId?: string;
  fps?: number;
  onSelectClip?: (clip: StoryboardClip) => void;
  className?: string;
}

const DEFAULT_CLIPS: StoryboardClip[] = [
  {
    id: "sh-001",
    code: "SH-001",
    title: "Observatory glass rain establishing push",
    aspectRatio: "21:9",
    durationSec: 4,
    seed: 84720911,
    status: "rendered",
    motionEnergy: [28, 36, 44, 52, 48, 60, 56, 42],
  },
  {
    id: "sh-002",
    code: "SH-002",
    title: "Basalt harbor lantern reflection dolly",
    aspectRatio: "21:9",
    durationSec: 6,
    seed: 51904482,
    status: "motion",
    motionEnergy: [40, 54, 68, 72, 65, 78, 70, 58],
  },
  {
    id: "sh-003",
    code: "SH-003",
    title: "Architect silhouette through wet mist",
    aspectRatio: "21:9",
    durationSec: 4,
    seed: 90441237,
    status: "synthesizing",
    motionEnergy: [32, 45, 58, 66, 74, 82, 76, 68],
  },
  {
    id: "sh-004",
    code: "SH-004",
    title: "Horizon twilight crane ascent finale",
    aspectRatio: "21:9",
    durationSec: 4,
    seed: 12883904,
    status: "queued",
    motionEnergy: [20, 26, 34, 42, 46, 52, 48, 38],
  },
];

function formatTimecode(totalSeconds: number, fps: number): string {
  const safeSeconds = Math.max(0, totalSeconds);
  const mins = Math.floor(safeSeconds / 60);
  const secs = Math.floor(safeSeconds % 60);
  const frames = Math.floor((safeSeconds % 1) * fps);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}:${String(frames).padStart(2, "0")}`;
}

/**
 * Interactive multi-clip cinema storyboard rail with JetBrains Mono timecodes,
 * cinema-rose playhead scrubber, keyboard Space/Arrow navigation, and offscreen-paused render sweeps.
 */
export function StoryboardTimelineRail({
  clips = DEFAULT_CLIPS,
  activeClipId,
  fps = 24,
  onSelectClip,
  className = "",
}: StoryboardTimelineRailProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [internalClipId, setInternalClipId] = useState<string>(clips[0]?.id ?? "");
  const [playing, setPlaying] = useState(false);
  const [playheadSec, setPlayheadSec] = useState(0);

  const selectedId = activeClipId ?? internalClipId;

  const clipOffsets = useMemo(() => {
    let offsetSec = 0;
    return clips.map((clip) => {
      const start = offsetSec;
      const end = start + clip.durationSec;
      offsetSec = end;
      return { clip, start, end };
    });
  }, [clips]);

  const totalDuration = useMemo(
    () => clips.reduce((sum, clip) => sum + clip.durationSec, 0),
    [clips]
  );

  const activeEntry =
    clipOffsets.find((entry) => entry.clip.id === selectedId) ?? clipOffsets[0];

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          el.dataset.offscreen = entry.isIntersecting ? "false" : "true";
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || totalDuration <= 0) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stepMs = reduced ? 500 : 120;
    const stepSec = stepMs / 1000;

    const timer = window.setInterval(() => {
      setPlayheadSec((prev) => {
        const next = prev + stepSec;
        return next >= totalDuration ? 0 : next;
      });
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [playing, totalDuration]);

  useEffect(() => {
    const matched = clipOffsets.find(
      (entry) => playheadSec >= entry.start && playheadSec < entry.end
    );
    if (matched && matched.clip.id !== selectedId) {
      setInternalClipId(matched.clip.id);
      onSelectClip?.(matched.clip);
    }
  }, [playheadSec, clipOffsets, selectedId, onSelectClip]);

  function selectIndex(idx: number) {
    if (clipOffsets.length === 0) return;
    const clamped = ((idx % clipOffsets.length) + clipOffsets.length) % clipOffsets.length;
    const target = clipOffsets[clamped];
    setInternalClipId(target.clip.id);
    setPlayheadSec(target.start);
    onSelectClip?.(target.clip);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === " " || event.code === "Space") {
      event.preventDefault();
      setPlaying((prev) => !prev);
      return;
    }
    const currentIdx = clipOffsets.findIndex((entry) => entry.clip.id === selectedId);
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectIndex(currentIdx + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectIndex(currentIdx - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      selectIndex(clipOffsets.length - 1);
    }
  }

  const progressPct = totalDuration > 0 ? Math.min(100, (playheadSec / totalDuration) * 100) : 0;

  return (
    <section
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Storyboard timeline rail"
      style={{ boxShadow: "var(--ap-specular)" }}
      className={`rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-4 text-[var(--card-foreground)] ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setPlaying((prev) => !prev)}
            aria-label={playing ? "Pause storyboard sequence" : "Play storyboard sequence"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] transition-opacity duration-150 hover:opacity-95"
          >
            {playing ? (
              <Pause className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
            )}
          </button>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                const idx = clipOffsets.findIndex((e) => e.clip.id === selectedId);
                selectIndex(idx - 1);
              }}
              aria-label="Previous storyboard clip"
              className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-[var(--border)] bg-[var(--app-bg)] text-[var(--muted-foreground)] hover:border-[var(--ap-border-strong)] hover:text-[var(--foreground)]"
            >
              <CaretLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                const idx = clipOffsets.findIndex((e) => e.clip.id === selectedId);
                selectIndex(idx + 1);
              }}
              aria-label="Next storyboard clip"
              className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-[var(--border)] bg-[var(--app-bg)] text-[var(--muted-foreground)] hover:border-[var(--ap-border-strong)] hover:text-[var(--foreground)]"
            >
              <CaretRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs tabular-nums">
            <span className="font-semibold text-[var(--ap-rose)]">
              {formatTimecode(playheadSec, fps)}
            </span>
            <span className="text-[var(--ap-ink-faint)]">/</span>
            <span className="text-[var(--muted-foreground)]">
              {formatTimecode(totalDuration, fps)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums">
          <FilmStrip className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
          <span>{clips.length} shots</span>
          <span aria-hidden="true">·</span>
          <span>{fps} fps</span>
          {activeEntry && (
            <>
              <span aria-hidden="true">·</span>
              <span className="ap-scrub-glide font-semibold text-[var(--foreground)]">
                {activeEntry.clip.code}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Playhead Scrubber Track */}
      <div className="mt-3">
        <div className="relative flex items-center">
          <input
            type="range"
            aria-label="Scrub sequence timecode"
            aria-valuetext={formatTimecode(playheadSec, fps)}
            min={0}
            max={Math.max(totalDuration, 1)}
            step={0.1}
            value={playheadSec}
            onChange={(e) => setPlayheadSec(parseFloat(e.target.value))}
            className="h-6 w-full accent-[var(--ap-rose)]"
          />
        </div>
        <div className="relative mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[var(--app-bg)]">
          <div
            style={{
              width: `${progressPct}%`,
              backgroundColor: "var(--ap-rose)",
            }}
            className="h-full rounded-full transition-[width] duration-150"
          />
        </div>
      </div>

      {/* Horizontal Storyboard Clip Track */}
      <div className="mt-3 overflow-x-auto pb-1">
        <div className="relative grid min-w-[600px] grid-cols-4 gap-1.5">
          {clipOffsets.map(({ clip, start }, index) => {
            const isSelected = clip.id === selectedId;
            const bars = clip.motionEnergy ?? [30, 42, 54, 48, 62, 50, 40, 34];
            return (
              <button
                key={clip.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => selectIndex(index)}
                style={
                  isSelected
                    ? {
                        borderColor: "var(--ap-rose)",
                        backgroundColor: "var(--ap-surface-active)",
                      }
                    : undefined
                }
                className={`relative flex flex-col justify-between overflow-hidden rounded-[8px] border p-3 text-left transition-colors duration-150 ${
                  isSelected
                    ? "text-[var(--foreground)]"
                    : "border-[var(--border)] bg-[var(--app-bg)] text-[var(--foreground)] hover:border-[var(--ap-border-strong)]"
                }`}
              >
                {clip.status === "synthesizing" && (
                  <span
                    aria-hidden="true"
                    style={{
                      backgroundColor: "color-mix(in srgb, var(--ap-indigo) 16%, transparent)",
                    }}
                    className="ap-render-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2"
                  />
                )}
                <div className="relative flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-[var(--foreground)] tabular-nums">
                    {clip.code}
                  </span>
                  <StatusBadge tone={clip.status} label={clip.status} />
                </div>

                <p className="relative mt-2 line-clamp-1 text-xs font-medium text-[var(--foreground)]">
                  {clip.title}
                </p>

                <div className="relative mt-3 flex items-end justify-between gap-2">
                  <div className="flex items-end gap-0.5" aria-hidden="true">
                    <Waveform className="mr-1 h-3 w-3 text-[var(--muted-foreground)]" />
                    {bars.map((bar, barIdx) => (
                      <span
                        key={barIdx}
                        style={{
                          height: `${Math.max(4, Math.round(bar * 0.18))}px`,
                          backgroundColor: isSelected
                            ? "var(--ap-rose)"
                            : "var(--chart-1)",
                        }}
                        className="w-1 rounded-[2px] opacity-80"
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[10.5px] text-[var(--muted-foreground)] tabular-nums">
                    {formatTimecode(start, fps)} · {clip.durationSec}s
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-2 font-mono text-[10.5px] text-[var(--ap-ink-faint)]">
        Shortcuts: Space play/pause · Left/Right switch shot · Home/End jump reel
      </p>
    </section>
  );
}
