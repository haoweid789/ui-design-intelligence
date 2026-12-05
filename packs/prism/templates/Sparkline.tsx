export type SparklineSeries = "violet" | "coral" | "emerald" | "amber" | "sky";

export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
  series?: SparklineSeries;
  showEndDot?: boolean;
}

const SERIES_VAR: Record<SparklineSeries, string> = {
  violet: "var(--chart-1)",
  coral: "var(--chart-2)",
  emerald: "var(--chart-3)",
  amber: "var(--chart-4)",
  sky: "var(--chart-5)",
};

/**
 * Token-driven Prism SVG sparkline displaying KPI velocity, conversion uplift,
 * or ingestion throughput across Light & Dark themes.
 */
export function Sparkline({
  data,
  label = "Product analytics metric trend",
  height = 36,
  series = "violet",
  showEndDot = true,
}: SparklineProps) {
  if (data.length < 2) return null;

  const w = 160;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const strokeVar = SERIES_VAR[series];

  const coords = data.map((v, i) => {
    const x = (i / (data.length - 1)) * (w - 4) + 2;
    const y = h - 4 - ((v - min) / span) * (h - 8);
    return { x, y };
  });

  const points = coords.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`);
  const firstX = coords[0].x.toFixed(1);
  const lastPt = coords[coords.length - 1];
  const areaPoints = `${firstX},${h} ${points.join(" ")} ${lastPt.x.toFixed(1)},${h}`;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={label}
      className="w-full overflow-visible"
      style={{ height }}
    >
      <polygon points={areaPoints} fill={strokeVar} fillOpacity="0.14" />
      <polyline
        fill="none"
        stroke={strokeVar}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points.join(" ")}
      />
      {showEndDot && (
        <circle
          cx={lastPt.x.toFixed(1)}
          cy={lastPt.y.toFixed(1)}
          r="2.5"
          fill={strokeVar}
        />
      )}
    </svg>
  );
}
