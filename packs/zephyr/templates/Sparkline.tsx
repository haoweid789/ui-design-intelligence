export type SparklineSeries = "orange" | "violet" | "sky" | "emerald" | "coral";

export interface SparklineProps {
  data: number[];
  label?: string;
  unit?: string;
  height?: number;
  series?: SparklineSeries;
  showBaseline?: boolean;
  className?: string;
}

const SERIES_STROKE: Record<SparklineSeries, string> = {
  orange: "var(--chart-1)",
  violet: "var(--chart-2)",
  sky: "var(--chart-3)",
  emerald: "var(--chart-4)",
  coral: "var(--chart-5)",
};

/**
 * Dual-mode Zephyr inference telemetry sparkline featuring a dashed median
 * datum rule, crisp 1.75px miter polyline, orthogonal latest reticle, and
 * accessible aria-label summary.
 */
export function Sparkline({
  data,
  label = "Inference telemetry series",
  unit = "",
  height = 42,
  series = "orange",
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
  const strokeColor = SERIES_STROKE[series];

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
      <polygon points={areaPoints} fill={strokeColor} fillOpacity="0.12" />
      <polyline
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="butt"
        strokeLinejoin="miter"
        points={polylinePoints}
      />
      <rect
        x={latest.x - 2.25}
        y={latest.y - 2.25}
        width="4.5"
        height="4.5"
        rx="0"
        fill={strokeColor}
        stroke="var(--surface)"
        strokeWidth="1"
      />
    </svg>
  );
}
