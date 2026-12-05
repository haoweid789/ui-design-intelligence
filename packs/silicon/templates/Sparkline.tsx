export interface SparklineProps {
  data: readonly number[];
  label?: string;
  height?: number;
  series?: 1 | 2 | 3 | 4 | 5;
}

/**
 * Precision GPU telemetry sparkline bound strictly to semantic --chart-1..5 tokens.
 */
export function Sparkline({
  data,
  label = "GPU telemetry throughput curve",
  height = 40,
  series = 1,
}: SparklineProps) {
  if (data.length < 2) return null;

  const width = 180;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const strokeVar = `var(--chart-${series})`;

  const coords = data.map((val, idx) => {
    const x = (idx / (data.length - 1)) * width;
    const y = height - 4 - ((val - min) / span) * (height - 8);
    return { x, y };
  });

  const polyline = coords.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(" ");
  const polygon = `0,${height} ${polyline} ${width},${height}`;
  const last = coords[coords.length - 1];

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
        y1={height / 2}
        x2={width}
        y2={height / 2}
        stroke="var(--chart-grid)"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <polygon points={polygon} fill={strokeVar} fillOpacity="0.16" />
      <polyline
        fill="none"
        stroke={strokeVar}
        strokeWidth="1.75"
        points={polyline}
      />
      {last && (
        <rect
          x={last.x - 2.5}
          y={last.y - 2.5}
          width="5"
          height="5"
          fill={strokeVar}
        />
      )}
    </svg>
  );
}
