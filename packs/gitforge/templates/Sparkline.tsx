export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
  series?: 1 | 2 | 3 | 4 | 5;
}

const SERIES_TOKEN: Record<1 | 2 | 3 | 4 | 5, string> = {
  1: "var(--chart-1)",
  2: "var(--chart-2)",
  3: "var(--chart-3)",
  4: "var(--chart-4)",
  5: "var(--chart-5)",
};

/**
 * Accessible Gitforge engineering velocity SVG sparkline bound to --chart-1..5
 * for PR throughput, CI pass rate, deployment cadence, and advisory burndown.
 */
export function Sparkline({
  data,
  label = "14-day engineering velocity sparkline",
  height = 36,
  series = 1,
}: SparklineProps) {
  if (data.length < 2) return null;
  const w = 160;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const strokeToken = SERIES_TOKEN[series];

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
      <title>{label}</title>
      <polygon points={areaPoints} fill={strokeToken} fillOpacity="0.14" />
      <polyline
        fill="none"
        stroke={strokeToken}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points.join(" ")}
      />
    </svg>
  );
}
