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
 * Broadsheet SVG readership & CMS telemetry sparkline bound to semantic --chart-1..5 tokens.
 */
export function Sparkline({
  data,
  label = "Editorial readership velocity trend",
  height = 38,
  series = 1,
}: SparklineProps) {
  if (data.length < 2) return null;

  const w = 160;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const strokeToken = SERIES_TOKEN[series];

  const coords = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - 4 - ((v - min) / span) * (h - 8);
    return { x, y };
  });

  const points = coords.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`);
  const areaPoints = `0,${h} ${points.join(" ")} ${w},${h}`;
  const last = coords[coords.length - 1];

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={label}
      className="w-full overflow-visible"
      style={{ height }}
    >
      <polygon points={areaPoints} fill={strokeToken} fillOpacity="0.16" />
      <polyline
        fill="none"
        stroke={strokeToken}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points.join(" ")}
      />
      {last && <circle cx={last.x.toFixed(1)} cy={last.y.toFixed(1)} r="2.75" fill={strokeToken} />}
    </svg>
  );
}
