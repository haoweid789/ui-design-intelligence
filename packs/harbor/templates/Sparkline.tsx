export type SparklineSeries = 1 | 2 | 3 | 4 | 5;

export interface SparklineProps {
  data: number[];
  label?: string;
  series?: SparklineSeries;
  height?: number;
  dashed?: boolean;
  className?: string;
}

const SERIES_TOKEN: Record<SparklineSeries, string> = {
  1: "var(--chart-1)",
  2: "var(--chart-2)",
  3: "var(--chart-3)",
  4: "var(--chart-4)",
  5: "var(--chart-5)",
};

const SERIES_DASH: Record<SparklineSeries, string | undefined> = {
  1: undefined,
  2: undefined,
  3: "4 2",
  4: "2 2",
  5: "6 2 2 2",
};

/**
 * Harbor colorblind-safe telemetry sparkline bound to --chart-1..5.
 * Renders crisp polyline, subtle translucent fill, endpoint dot, and accessible SVG title.
 */
export function Sparkline({
  data,
  label = "Container runtime telemetry trend",
  series = 1,
  height = 36,
  dashed = false,
  className = "",
}: SparklineProps) {
  if (data.length < 2) return null;

  const w = 160;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const strokeColor = SERIES_TOKEN[series];
  const dashArray = dashed ? SERIES_DASH[series] ?? "4 2" : SERIES_DASH[series];

  const coords = data.map((v, i) => {
    const x = (i / (data.length - 1)) * (w - 6) + 3;
    const y = h - 4 - ((v - min) / span) * (h - 10);
    return { x, y };
  });

  const points = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
  const last = coords[coords.length - 1];
  const first = coords[0];
  const areaPoints = `${first.x.toFixed(1)},${h} ${points} ${last.x.toFixed(1)},${h}`;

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
        x1={0}
        y1={h - 1}
        x2={w}
        y2={h - 1}
        stroke="var(--chart-grid)"
        strokeWidth={1}
      />
      <polygon points={areaPoints} fill={strokeColor} fillOpacity={0.14} />
      <polyline
        fill="none"
        stroke={strokeColor}
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dashArray}
        points={points}
      />
      <circle cx={last.x} cy={last.y} r={2.5} fill={strokeColor} />
    </svg>
  );
}
