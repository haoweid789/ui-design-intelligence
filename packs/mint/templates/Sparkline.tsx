export type SparklineSeries = "emerald" | "sky" | "amber" | "violet" | "destructive";

export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
  series?: SparklineSeries;
  className?: string;
}

const SERIES_VAR: Record<SparklineSeries, string> = {
  emerald: "var(--chart-1)",
  sky: "var(--chart-2)",
  amber: "var(--chart-3)",
  violet: "var(--chart-4)",
  destructive: "var(--chart-5)",
};

/**
 * Token-driven Mint Developer Docs SVG sparkline for API throughput, p95 latency,
 * and webhook delivery telemetry using --chart-1 through --chart-5.
 */
export function Sparkline({
  data,
  label = "API request latency trend",
  height = 36,
  series = "emerald",
  className = "",
}: SparklineProps) {
  if (data.length < 2) return null;

  const w = 160;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const strokeVar = SERIES_VAR[series];

  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - 4 - ((v - min) / span) * (h - 8);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const areaPoints = `0,${h} ${points.join(" ")} ${w},${h}`;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={label}
      className={`w-full overflow-visible ${className}`.trim()}
      style={{ height }}
    >
      <title>{label}</title>
      <line
        x1="0"
        y1={h - 1}
        x2={w}
        y2={h - 1}
        stroke="var(--chart-grid)"
        strokeWidth="1"
      />
      <polygon points={areaPoints} fill={strokeVar} fillOpacity="0.14" />
      <polyline
        fill="none"
        stroke={strokeVar}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points.join(" ")}
      />
    </svg>
  );
}
