"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play } from "@phosphor-icons/react";

export interface WaveformSynthesisCanvasProps {
  voiceLabel: string;
  seed?: number;
  playing: boolean;
  onTogglePlay: () => void;
  progress: number;
  durationSec?: number;
  sampleRateLabel?: string;
  latencyMs?: number;
  height?: number;
  barCount?: number;
  showCanvas?: boolean;
  className?: string;
}

function formatTimecode(sec: number): string {
  const safe = Math.max(0, sec);
  const mins = Math.floor(safe / 60);
  const rem = safe - mins * 60;
  return `${String(mins).padStart(2, "0")}:${rem.toFixed(1).padStart(4, "0")}`;
}

/**
 * Synthesizer procedural devicePixelRatio-crisp <canvas> audio waveform.
 * Automatically pauses animation offscreen via IntersectionObserver and renders
 * crisp deterministic static harmonic bars when prefers-reduced-motion is active.
 */
export function WaveformSynthesisCanvas({
  voiceLabel,
  seed = 1,
  playing,
  onTogglePlay,
  progress,
  durationSec = 8.4,
  sampleRateLabel = "48.0 kHz",
  latencyMs = 118,
  height = 88,
  barCount = 52,
  showCanvas = true,
  className = "",
}: WaveformSynthesisCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [offscreen, setOffscreen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const staticAmplitudes = useMemo(() => {
    const out: number[] = [];
    for (let i = 0; i < barCount; i++) {
      const t = i / Math.max(1, barCount - 1);
      const envelope = Math.sin(t * Math.PI);
      const harmonic =
        0.48 +
        0.28 * Math.sin(i * 0.62 + seed * 1.9) +
        0.24 * Math.cos(i * 1.18 + seed * 0.7);
      out.push(Math.max(0.14, Math.min(0.96, harmonic * (0.35 + 0.65 * envelope))));
    }
    return out;
  }, [barCount, seed]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setOffscreen(!entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!showCanvas) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;

    const drawFrame = (timestampMs: number) => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(240, rect.width);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cs = window.getComputedStyle(canvas);
      const activeColor = cs.getPropertyValue("--highlight").trim() || "rgb(56, 189, 248)";
      const idleColor = cs.getPropertyValue("--sy-border-strong").trim() || "rgb(75, 75, 92)";
      const gridColor = cs.getPropertyValue("--chart-grid").trim() || "rgba(245, 245, 247, 0.1)";

      const midY = height / 2;
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(width, midY);
      ctx.stroke();

      const gap = 3;
      const barW = Math.max(2, (width - gap * (barCount - 1)) / barCount);
      const maxBarH = height - 16;
      const phase = timestampMs * 0.0052;
      const shouldOscillate = playing && !offscreen && !reducedMotion;

      for (let i = 0; i < barCount; i++) {
        const ratio = i / Math.max(1, barCount - 1);
        const baseAmp = staticAmplitudes[i] ?? 0.4;
        const mod = shouldOscillate
          ? 0.72 + 0.34 * Math.sin(phase + i * 0.45 + seed)
          : 1;
        const barH = Math.max(6, Math.min(maxBarH, baseAmp * mod * maxBarH));
        const x = i * (barW + gap);
        const y = midY - barH / 2;
        const radius = Math.min(barW / 2, 3);

        ctx.fillStyle = ratio <= progress ? activeColor : idleColor;
        ctx.beginPath();
        if (typeof ctx.roundRect === "function") {
          ctx.roundRect(x, y, barW, barH, radius);
        } else {
          ctx.rect(x, y, barW, barH);
        }
        ctx.fill();
      }

      if (shouldOscillate) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, [barCount, height, offscreen, playing, progress, reducedMotion, seed, showCanvas, staticAmplitudes]);

  const elapsedSec = durationSec * Math.max(0, Math.min(1, progress));

  return (
    <div
      ref={wrapperRef}
      data-offscreen={offscreen ? "true" : "false"}
      className={`rounded-[var(--radius)] border p-4 ${className}`}
      style={{
        backgroundColor: "var(--sy-panel-inset)",
        borderColor: "var(--border)",
      }}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onTogglePlay}
            className="sy-btn-pill sy-pill-press h-9 px-4 text-xs"
            aria-label={playing ? `Pause ${voiceLabel}` : `Play ${voiceLabel}`}
          >
            {playing ? (
              <Pause size={14} weight="fill" aria-hidden="true" />
            ) : (
              <Play size={14} weight="fill" aria-hidden="true" />
            )}
            <span>{playing ? "Pause" : "Play sample"}</span>
          </button>
          <span className="text-xs font-medium" style={{ color: "var(--sy-ink-secondary)" }}>
            {voiceLabel}
          </span>
        </div>

        <div className="sy-mono flex items-center gap-3 text-[11px]" style={{ color: "var(--muted-foreground)" }}>
          <span>{formatTimecode(elapsedSec)} / {formatTimecode(durationSec)}</span>
          <span style={{ color: "var(--highlight)" }}>{latencyMs} ms TTFB</span>
          <span>{sampleRateLabel}</span>
        </div>
      </div>

      {showCanvas ? (
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={`${voiceLabel} audio waveform, ${playing ? "playing" : "paused"} at ${formatTimecode(elapsedSec)} of ${formatTimecode(durationSec)}, ${sampleRateLabel}`}
          className="block w-full"
          style={{ height }}
        />
      ) : (
        <div
          role="meter"
          aria-label={`${voiceLabel} audio level progress`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          className="flex h-10 items-center gap-3 px-2"
        >
          <div
            className="h-2 flex-1 overflow-hidden rounded-full"
            style={{ backgroundColor: "var(--sy-surface-hover)" }}
          >
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${Math.round(progress * 100)}%`,
                backgroundColor: "var(--highlight)",
              }}
            />
          </div>
          <span className="sy-mono text-xs" style={{ color: "var(--muted-foreground)" }}>
            {Math.round(progress * 100)}%
          </span>
        </div>
      )}
    </div>
  );
}
