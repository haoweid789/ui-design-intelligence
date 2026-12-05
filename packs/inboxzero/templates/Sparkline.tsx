export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
  series?: 1 | 2 | 3 | 4 | 5;
}

/**
 * Inboxzero SVG sparkline bound to --chart-1..5 for triage velocity and reply latency.
 */
export function Sparkline({
  data,
  label = "Triage velocity sparkline",
  height = 36,
  series = 1,
}: SparklineProps) {
  if (data.length < 2) return null;
  const w = 160;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const chartToken = `var(--chart-${series})`;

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
      className="w-full overflow-visible"
      style={{ height }}
    >
      <polygon points={areaPoints} fill={chartToken} fillOpacity="0.16" />
      <polyline
        fill="none"
        stroke={chartToken}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points.join(" ")}
      />
    </svg>
  );
}
