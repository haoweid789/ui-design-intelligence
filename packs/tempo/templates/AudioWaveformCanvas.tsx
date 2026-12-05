"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";

export type WaveformStemMode = "master" | "vocals" | "drums" | "bass";

export interface AudioWaveformCanvasProps {
  playing?: boolean;
  progress?: number;
  mode?: WaveformStemMode;
  barCount?: number;
  height?: number;
  trackTitle?: string;
  onSeek?: (ratio: number) => void;
  className?: string;
}

const MODE_COLOR_TOKEN: Record<WaveformStemMode, string> = {
  master: "--chart-1",
  vocals: "--chart-2",
  drums: "--chart-3",
  bass: "--chart-4",
};

const MODE_PHASE_OFFSET: Record<WaveformStemMode, number> = {
  master: 0.0,
  vocals: 1.4,
  drums: 2.7,
  bass: 4.1,
};

function computeStaticProfile(count: number, offset: number): number[] {
  const bars: number[] = [];
  for (let i = 0; i < count; i += 1) {
    const norm = i / Math.max(1, count - 1);
    const envelope = Math.sin(norm * Math.PI);
    const harmonicA = Math.abs(Math.sin(i * 0.42 + offset));
    const harmonicB = Math.abs(Math.cos(i * 0.91 - offset * 0.6)) * 0.55;
    const amp = 0.16 + (0.28 + 0.56 * envelope) * Math.min(1, harmonicA * 0.72 + harmonicB);
    bars.push(Math.max(0.14, Math.min(0.96, amp)));
  }
  return bars;
}

/**
 * Procedural HTML5 <canvas> frequency waveform visualizer for Tempo Audio Studio.
 * Reads live CSS custom properties via getComputedStyle for Dark & Light mode parity,
 * pauses requestAnimationFrame automatically when scrolled offscreen via IntersectionObserver,
 * and paints crisp static acoustic bars when prefers-reduced-motion: reduce is active.
 */
export function AudioWaveformCanvas({
  playing = true,
  progress = 0.36,
  mode = "master",
  barCount = 48,
  height = 132,
  trackTitle = "Midnight Tape Loop",
  onSeek,
  className = "",
}: AudioWaveformCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [themeRevision, setThemeRevision] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener("change", syncMotion);
    return () => mq.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof MutationObserver === "undefined") return;
    const root = document.documentElement;
    const observer = new MutationObserver(() => {
      setThemeRevision((rev) => rev + 1);
    });
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-theme", "class"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = containerRef.current;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const offset = MODE_PHASE_OFFSET[mode];
    const baseBars = computeStaticProfile(barCount, offset);
    const peaks = baseBars.slice();

    const readPalette = () => {
      const styles = getComputedStyle(host);
      const activeColor =
        styles.getPropertyValue(MODE_COLOR_TOKEN[mode]).trim() ||
        styles.getPropertyValue("--primary").trim();
      const idleColor = styles.getPropertyValue("--tm-border-strong").trim();
      const capColor = styles.getPropertyValue("--foreground").trim();
      const gridColor = styles.getPropertyValue("--chart-grid").trim();
      return { activeColor, idleColor, capColor, gridColor };
    };

    let palette = readPalette();
    let rafId = 0;

    const resizeCanvas = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(240, Math.floor(rect.width));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timestampMs: number, animate: boolean) => {
      const width = canvas.clientWidth || 320;
      const h = height;
      ctx.clearRect(0, 0, width, h);

      // Subtle reference horizontal center and headroom hairlines
      ctx.strokeStyle = palette.gridColor || palette.idleColor;
      ctx.lineWidth = 1;
      for (const ratio of [0.25, 0.5, 0.75]) {
        const y = Math.round(h * ratio) + 0.5;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const gap = Math.max(2, Math.floor(width / (barCount * 3.8)));
      const barWidth = Math.max(2, (width - gap * (barCount - 1)) / barCount);
      const t = timestampMs * 0.0042;
      const clampedProgress = Math.max(0, Math.min(1, progress));

      for (let i = 0; i < barCount; i += 1) {
        let level = baseBars[i];
        if (animate) {
          const waveA = Math.sin(t + i * 0.34 + offset) * 0.16;
          const waveB = Math.cos(t * 1.65 - i * 0.21) * 0.12;
          level = Math.max(0.12, Math.min(0.96, baseBars[i] + waveA + waveB));
          peaks[i] = Math.max(level, peaks[i] - 0.008);
        } else {
          peaks[i] = level;
        }

        const barHeight = Math.max(6, level * (h - 14));
        const x = i * (barWidth + gap);
        const y = h - barHeight - 4;
        const barRatio = i / Math.max(1, barCount - 1);
        const isPlayed = barRatio <= clampedProgress;

        ctx.fillStyle = isPlayed ? palette.activeColor : palette.idleColor;
        const radius = Math.min(3, barWidth * 0.5);
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, radius);
        ctx.fill();

        if (isPlayed) {
          const peakY = Math.max(2, h - peaks[i] * (h - 14) - 8);
          ctx.globalAlpha = 0.48;
          ctx.fillStyle = palette.capColor;
          ctx.fillRect(x, peakY, barWidth, 2);
          ctx.globalAlpha = 1;
        }
      }
    };

    resizeCanvas();
    const shouldAnimate = playing && inView && !reducedMotion && !document.hidden;
    drawFrame(0, false);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        palette = readPalette();
        resizeCanvas();
        if (!shouldAnimate) {
          drawFrame(0, false);
        }
      });
      resizeObserver.observe(host);
    }

    const handleVisibility = () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!document.hidden && playing && inView && !reducedMotion && !rafId) {
        const tick = (now: number) => {
          drawFrame(now, true);
          rafId = requestAnimationFrame(tick);
        };
        rafId = requestAnimationFrame(tick);
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);

    if (shouldAnimate) {
      const tick = (now: number) => {
        drawFrame(now, true);
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [playing, progress, mode, barCount, height, inView, reducedMotion, themeRevision]);

  function handleClick(e: MouseEvent<HTMLCanvasElement>) {
    if (!onSeek || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    onSeek(ratio);
  }

  return (
    <div
      ref={containerRef}
      data-offscreen={!inView ? "true" : "false"}
      className={`relative w-full overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--muted)] p-3 ${className}`}
    >
      <canvas
        ref={canvasRef}
        role="img"
        onClick={handleClick}
        aria-label={`${trackTitle} ${mode} frequency equalizer, ${
          playing && !reducedMotion ? "animating live" : "static bars"
        } at ${Math.round(progress * 100)}% progress`}
        className="block w-full"
      />
    </div>
  );
}
