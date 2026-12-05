"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  Copy,
  Microphone,
  Pause,
  Play,
  Record,
  Stop,
  VideoCamera,
  Waveform,
} from "@phosphor-icons/react";

export interface ClipChapter {
  time: string;
  seconds: number;
  label: string;
}

export interface AsyncClipRecorderCardProps {
  title?: string;
  speaker?: string;
  durationSeconds?: number;
  chapters?: ClipChapter[];
  initialMode?: "ready" | "recording" | "playing";
  shareUrl?: string;
  onSendClip?: (durationSec: number) => void;
}

const DEFAULT_CHAPTERS: ClipChapter[] = [
  { time: "00:00", seconds: 0, label: "Context" },
  { time: "00:34", seconds: 34, label: "Latency diff" },
  { time: "01:08", seconds: 68, label: "Next step" },
];

const WAVE_HEIGHTS = [36, 62, 48, 84, 58, 94, 72, 44, 88, 66, 52, 74];

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function AsyncClipRecorderCard({
  title = "Release 4.8 latency walkthrough",
  speaker = "Maya Lin · Northstar Labs",
  durationSeconds = 92,
  chapters = DEFAULT_CHAPTERS,
  initialMode = "ready",
  shareUrl = "https://northstar.example.com/clips/rel-48",
  onSendClip,
}: AsyncClipRecorderCardProps) {
  const [mode, setMode] = useState<"ready" | "recording" | "playing">(initialMode);
  const [elapsed, setElapsed] = useState(initialMode === "recording" ? 0 : 18);
  const [micEnabled, setMicEnabled] = useState(true);
  const [camEnabled, setCamEnabled] = useState(true);
  const [copied, setCopied] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        node.setAttribute("data-offscreen", entry.isIntersecting ? "false" : "true");
      },
      { threshold: 0 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (mode === "ready") return;
    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        if (mode === "playing" && prev + 1 >= durationSeconds) {
          setMode("ready");
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, durationSeconds]);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const activeWave = mode === "recording" || mode === "playing";
  const progressPct =
    mode === "recording"
      ? 100
      : Math.min(100, Math.round((elapsed / Math.max(1, durationSeconds)) * 100));

  return (
    <div
      ref={cardRef}
      className="iz-card overflow-hidden rounded-[var(--radius-lg)] p-4 text-[var(--foreground)]"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 space-y-0.5">
          <div className="flex items-center gap-2">
            <Waveform
              className="h-4 w-4 shrink-0 text-[var(--iz-violet-ink)]"
              weight="regular"
              aria-hidden="true"
            />
            <h3 className="truncate text-sm font-semibold tracking-[-0.01em] text-[var(--foreground)]">
              {title}
            </h3>
          </div>
          <p className="text-xs text-[var(--muted-foreground)]">{speaker}</p>
        </div>

        <div className="flex items-center gap-1.5">
          <span
            aria-live="polite"
            className="inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] tabular-nums text-[var(--foreground)]"
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full ${
                mode === "recording"
                  ? "bg-[var(--iz-destructive-ink)]"
                  : mode === "playing"
                    ? "bg-[var(--highlight)]"
                    : "bg-[var(--iz-violet)]"
              }`}
            />
            <span>
              {mode === "recording"
                ? `REC ${formatClock(elapsed)}`
                : `${formatClock(elapsed)} / ${formatClock(durationSeconds)}`}
            </span>
          </span>
        </div>
      </div>

      <div
        className="iz-panel relative mt-3.5 flex h-36 flex-col justify-between overflow-hidden rounded-[var(--radius)] p-3.5"
        style={{ backgroundImage: "var(--iz-crown-glow)" }}
      >
        <div className="flex items-center justify-between text-[11px] text-[var(--muted-foreground)]">
          <span className="font-mono uppercase tracking-[0.06em]">
            {mode === "recording" ? "Capturing screen + mic" : "Async video-thread clip"}
          </span>
          <span className="font-mono tabular-nums">1080p · 60fps</span>
        </div>

        <div
          aria-hidden="true"
          className="mx-auto flex h-12 items-end justify-center gap-1.5"
        >
          {WAVE_HEIGHTS.map((pct, idx) => (
            <span
              key={idx}
              className={`iz-clip-wave w-1.5 rounded-full ${
                activeWave ? "" : "iz-clip-wave-paused"
              } ${
                mode === "recording"
                  ? "bg-[var(--iz-destructive-ink)]"
                  : "bg-[var(--iz-violet)]"
              }`}
              style={{
                height: `${pct}%`,
                animationDelay: `${idx * 75}ms`,
              }}
            />
          ))}
        </div>

        <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--muted)]">
          <div
            className="h-full rounded-full bg-[var(--highlight)] transition-all"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {chapters.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {chapters.map((chapter) => (
            <button
              key={chapter.time}
              type="button"
              onClick={() => {
                setElapsed(chapter.seconds);
                setMode("playing");
              }}
              className="inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-[11px] transition-colors hover:bg-[var(--muted)]"
            >
              <span className="font-mono tabular-nums text-[var(--iz-highlight-ink)]">
                {chapter.time}
              </span>
              <span className="text-[var(--foreground)]">{chapter.label}</span>
            </button>
          ))}
        </div>
      )}

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              setMode((prev) => (prev === "playing" ? "ready" : "playing"))
            }
            className="inline-flex items-center gap-1.5 rounded-[var(--radius)] bg-[var(--iz-highlight-solid)] px-3 py-1.5 text-xs font-medium text-[var(--highlight-foreground)] transition-opacity hover:opacity-90"
          >
            {mode === "playing" ? (
              <>
                <Pause className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
                <span>Play clip</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              if (mode === "recording") {
                setMode("ready");
                onSendClip?.(elapsed);
              } else {
                setElapsed(0);
                setMode("recording");
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-[var(--radius)] border border-[var(--input)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]"
          >
            {mode === "recording" ? (
              <>
                <Stop className="h-3.5 w-3.5 text-[var(--iz-destructive-ink)]" weight="fill" aria-hidden="true" />
                <span>Stop</span>
              </>
            ) : (
              <>
                <Record className="h-3.5 w-3.5 text-[var(--iz-destructive-ink)]" weight="fill" aria-hidden="true" />
                <span>Record</span>
              </>
            )}
          </button>

          <button
            type="button"
            aria-label={micEnabled ? "Mute microphone" : "Enable microphone"}
            aria-pressed={micEnabled}
            onClick={() => setMicEnabled((v) => !v)}
            className={`rounded-[6px] border border-[var(--border)] p-1.5 transition-colors ${
              micEnabled
                ? "bg-[var(--surface)] text-[var(--foreground)]"
                : "bg-[var(--muted)] text-[var(--muted-foreground)] opacity-60"
            }`}
          >
            <Microphone className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label={camEnabled ? "Disable camera" : "Enable camera"}
            aria-pressed={camEnabled}
            onClick={() => setCamEnabled((v) => !v)}
            className={`rounded-[6px] border border-[var(--border)] p-1.5 transition-colors ${
              camEnabled
                ? "bg-[var(--surface)] text-[var(--foreground)]"
                : "bg-[var(--muted)] text-[var(--muted-foreground)] opacity-60"
            }`}
          >
            <VideoCamera className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--success)]" weight="regular" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[var(--muted-foreground)]" weight="regular" aria-hidden="true" />
              <span>Copy link</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
