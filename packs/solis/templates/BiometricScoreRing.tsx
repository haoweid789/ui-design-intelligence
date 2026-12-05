"use client";

import { useEffect, useRef, useState } from "react";
import {
  Heart,
  Lightning,
  Moon,
  Sun,
  TrendDown,
  TrendUp,
} from "@phosphor-icons/react";
import { StatusBadge, type BiometricBadgeTone } from "./StatusBadge";

export type BiometricPillar = "readiness" | "sleep" | "activity" | "strain";

export interface BiometricContributor {
  label: string;
  value: string;
}

export interface BiometricScoreRingProps {
  title: string;
  score: number;
  pillar?: BiometricPillar;
  statusLabel?: string;
  deltaLabel?: string;
  deltaDirection?: "up" | "down" | "flat";
  subtitle?: string;
  contributors?: readonly BiometricContributor[];
  size?: number;
  className?: string;
}

const PILLAR_CONFIG: Record<
  BiometricPillar,
  {
    stroke: string;
    halo: string;
    badgeTone: BiometricBadgeTone;
  }
> = {
  readiness: {
    stroke: "var(--success)",
    halo: "var(--success-wash)",
    badgeTone: "optimal",
  },
  sleep: {
    stroke: "var(--chart-1)",
    halo: "var(--accent-wash)",
    badgeTone: "synced",
  },
  activity: {
    stroke: "var(--chart-3)",
    halo: "var(--warning-wash)",
    badgeTone: "attention",
  },
  strain: {
    stroke: "var(--chart-4)",
    halo: "var(--strain-wash)",
    badgeTone: "strain",
  },
};

function PillarIcon({ pillar }: { pillar: BiometricPillar }) {
  const cls = "h-4 w-4 shrink-0";
  if (pillar === "readiness") return <Heart className={cls} weight="fill" aria-hidden="true" />;
  if (pillar === "sleep") return <Moon className={cls} weight="fill" aria-hidden="true" />;
  if (pillar === "activity") return <Sun className={cls} weight="fill" aria-hidden="true" />;
  return <Lightning className={cls} weight="fill" aria-hidden="true" />;
}

/**
 * Live Solis biometric recovery ring combining GPU-composited radial sweep (`ring-arc-sweep`),
 * eased tabular score counter (`metric-count-ease`), and offscreen-pausable respiratory halo
 * (`breath-halo-pulse`) with WCAG 2.2 meter semantics.
 */
export function BiometricScoreRing({
  title,
  score,
  pillar = "readiness",
  statusLabel = "Optimal",
  deltaLabel = "+4 vs 14d",
  deltaDirection = "up",
  subtitle,
  contributors = [],
  size = 136,
  className = "",
}: BiometricScoreRingProps) {
  const clampedScore = Math.max(0, Math.min(100, Math.round(score)));
  const containerRef = useRef<HTMLElement>(null);
  const [displayScore, setDisplayScore] = useState(clampedScore);
  const [arcProgress, setArcProgress] = useState(clampedScore);
  const [offscreen, setOffscreen] = useState(false);

  const config = PILLAR_CONFIG[pillar];
  const strokeWidth = 8.5;
  const radius = (size - strokeWidth * 2 - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - arcProgress / 100);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setOffscreen(!entry.isIntersecting);
        }
      },
      { threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setArcProgress(clampedScore);
      setDisplayScore(clampedScore);
      return;
    }

    setArcProgress(0);
    const frameId = window.requestAnimationFrame(() => {
      setArcProgress(clampedScore);
    });

    const durationMs = 620;
    const startTime = performance.now();
    let countFrame = 0;

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplayScore(Math.round(clampedScore * eased));
      if (elapsed < 1) {
        countFrame = window.requestAnimationFrame(tick);
      }
    };
    countFrame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.cancelAnimationFrame(countFrame);
    };
  }, [clampedScore]);

  return (
    <article
      ref={containerRef}
      data-offscreen={offscreen ? "true" : "false"}
      className={`sl-card sl-card-interactive flex flex-col justify-between p-6 ${className}`.trim()}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)]"
            style={{ color: config.stroke }}
          >
            <PillarIcon pillar={pillar} />
          </span>
          <div>
            <h3 className="sl-display text-[24px] leading-none text-[var(--foreground)]">
              {title}
            </h3>
            {subtitle && (
              <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        <StatusBadge label={statusLabel} tone={config.badgeTone} />
      </div>

      <div className="my-5 flex flex-col items-center justify-center">
        <div
          role="meter"
          aria-valuenow={clampedScore}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${title} score ${clampedScore} out of 100, ${statusLabel}`}
          className="relative flex items-center justify-center"
          style={{ width: size, height: size }}
        >
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            aria-hidden="true"
            className="sl-ring-sweep overflow-visible"
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius + 5}
              fill="none"
              stroke={config.halo}
              strokeWidth="6"
              className="sl-breath-halo"
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="var(--border)"
              strokeWidth={strokeWidth}
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={config.stroke}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
              className="transition-[stroke-dashoffset] duration-700 ease-out"
            />
          </svg>

          <div className="sl-metric-ease pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-[34px] font-semibold tabular-nums tracking-[-0.03em] leading-none text-[var(--foreground)]">
              {displayScore}
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.09em] text-[var(--muted-foreground)]">
              Score
            </span>
          </div>
        </div>

        {deltaLabel && (
          <div className="mt-3 inline-flex items-center gap-1 font-mono text-xs tabular-nums text-[var(--muted-foreground)]">
            {deltaDirection === "up" && (
              <TrendUp className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />
            )}
            {deltaDirection === "down" && (
              <TrendDown className="h-3.5 w-3.5 text-[var(--strain-ink)]" aria-hidden="true" />
            )}
            <span>{deltaLabel}</span>
          </div>
        )}
      </div>

      {contributors.length > 0 && (
        <dl className="grid grid-cols-3 gap-2 border-t border-[var(--border)] pt-3.5">
          {contributors.map((item) => (
            <div key={item.label} className="min-w-0">
              <dt className="truncate font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                {item.label}
              </dt>
              <dd className="mt-0.5 truncate font-mono text-xs font-medium tabular-nums text-[var(--foreground)]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  );
}
