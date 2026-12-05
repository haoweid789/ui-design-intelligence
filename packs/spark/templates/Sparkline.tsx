export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
  series?: "mint" | "violet" | "sky";
}

const SERIES_TOKEN: Record<NonNullable<SparklineProps["series"]>, string> = {
  mint: "var(--chart-1)",
  violet: "var(--chart-2)",
  sky: "var(--chart-3)",
};

/**
 * Spark accessible SVG telemetry sparkline driven by semantic --chart-* variables.
 */
export function Sparkline({
  data,
  label = "HMR rebuild latency trend",
  height = 38,
  series = "mint",
}: SparklineProps) {
  if (data.length < 2) return null;

  const width = 160;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const strokeColor = SERIES_TOKEN[series];

  const coords = data.map((value, idx) => {
    const x = (idx / (data.length - 1)) * width;
    const y = height - 5 - ((value - min) / span) * (height - 10);
    return { x, y };
  });

  const polylinePoints = coords
    .map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`)
    .join(" ");
  const areaPoints = `0,${height} ${polylinePoints} ${width},${height}`;
  const last = coords[coords.length - 1];
  const midY = (height / 2).toFixed(1);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
      className="w-full overflow-visible"
      style={{ height }}
    >
      <line
        x1="0"
        y1={midY}
        x2={width}
        y2={midY}
        stroke="var(--chart-grid)"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <polygon points={areaPoints} fill={strokeColor} fillOpacity="0.15" />
      <polyline
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={polylinePoints}
      />
      {last ? (
        <circle
          cx={last.x.toFixed(1)}
          cy={last.y.toFixed(1)}
          r="2.75"
          fill={strokeColor}
        />
      ) : null}
    </svg>
  );
}
