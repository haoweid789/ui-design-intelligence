"use client";

import { useId } from "react";

export interface SparklineProps {
  data: readonly number[];
  width?: number;
  height?: number;
  label?: string;
  colorVar?: string;
  className?: string;
}

export function Sparkline({
  data,
  width = 128,
  height = 36,
  label = "Thermal and throughput telemetry trend",
  colorVar = "var(--chart-1)",
  className = "",
}: SparklineProps) {
  const gradId = useId();

  if (data.length < 2) return null;

  const pad = 4;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const innerW = width - pad * 2;
  const innerH = height - pad * 2;

  const coords = data.map((value, idx) => {
    const x = pad + (idx / (data.length - 1)) * innerW;
    const y = pad + innerH - ((value - min) / range) * innerH;
    return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
  });

  const linePath = coords
    .map((pt, idx) => `${idx === 0 ? "M" : "L"}${pt.x},${pt.y}`)
    .join(" ");
  const areaPath = `${linePath} L${coords[coords.length - 1].x},${height - pad} L${coords[0].x},${height - pad} Z`;
  const last = coords[coords.length - 1];

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
      className={`overflow-visible ${className}`.trim()}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={colorVar} stopOpacity="0.22" />
          <stop offset="100%" stopColor={colorVar} stopOpacity="0.01" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradId})`} />
      <path
        d={linePath}
        fill="none"
        stroke={colorVar}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={last.x} cy={last.y} r="3" fill={colorVar} />
    </svg>
  );
}
