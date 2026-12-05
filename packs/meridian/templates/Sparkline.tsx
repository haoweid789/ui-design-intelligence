export type SparklineTone = "amber" | "ice" | "emerald" | "violet" | "crimson";

export interface SparklineProps {
  data: number[];
  label?: string;
  unit?: string;
  height?: number;
  tone?: SparklineTone;
  showBaseline?: boolean;
  className?: string;
}

const TONE_COLOR: Record<SparklineTone, string> = {
  amber: "var(--chart-1)",
  ice: "var(--chart-2)",
  emerald: "var(--chart-3)",
  violet: "var(--chart-4)",
  crimson: "var(--chart-5)",
};

/**
 * Dual-mode Meridian telemetry sparkline with dashed median reference line,
 * crisp 1.75px polyline, latest-sample square reticle, and accessible summary.
 */
export function Sparkline({
  data,
  label = "Operational telemetry trend",
  unit = "",
  height = 40,
  tone = "amber",
  showBaseline = true,
  className = "",
}: SparklineProps) {
  if (data.length < 2) return null;

  const w = 180;
  const h = height;
  const padY = 5;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const strokeColor = TONE_COLOR[tone];

  const coords = data.map((value, idx) => {
    const x = (idx / (data.length - 1)) * w;
    const y = h - padY - ((value - min) / span) * (h - padY * 2);
    return { x, y, value };
  });

  const polylinePoints = coords.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(" ");
  const areaPoints = `0,${h} ${polylinePoints} ${w},${h}`;
  const latest = coords[coords.length - 1];
  const midY = (h / 2).toFixed(1);
  const suffix = unit ? ` ${unit}` : "";

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={`${label}: latest ${latest.value}${suffix}, min ${min}${suffix}, max ${max}${suffix}`}
      className={`w-full overflow-visible ${className}`}
      style={{ height }}
    >
      {showBaseline && (
        <line
          x1="0"
          y1={midY}
          x2={w}
          y2={midY}
          stroke="var(--chart-grid)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
      )}
      <polygon points={areaPoints} fill={strokeColor} fillOpacity="0.14" />
      <polyline
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="square"
        strokeLinejoin="miter"
        points={polylinePoints}
      />
      <rect
        x={latest.x - 2.25}
        y={latest.y - 2.25}
        width="4.5"
        height="4.5"
        rx="0.5"
        fill={strokeColor}
        stroke="var(--surface)"
        strokeWidth="1"
      />
    </svg>
  );
}
