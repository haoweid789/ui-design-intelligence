export type SparklineSeries = "teal" | "slate" | "success" | "warning" | "destructive";

export interface SparklineProps {
  data: readonly number[];
  label?: string;
  height?: number;
  series?: SparklineSeries;
}

const SERIES_VAR: Record<SparklineSeries, string> = {
  teal: "var(--chart-1)",
  slate: "var(--chart-2)",
  success: "var(--chart-3)",
  warning: "var(--chart-4)",
  destructive: "var(--chart-5)",
};

/**
 * Semantic Clarity SVG sparkline bound to --chart-1..5 tokens with an accessible
 * screen-reader summary table for citation recall, latency, and freshness KPIs.
 */
export function Sparkline({
  data,
  label = "Grounded citation recall trend",
  height = 36,
  series = "teal",
}: SparklineProps) {
  if (data.length < 2) return null;

  const w = 160;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const strokeColor = SERIES_VAR[series];

  const coords = data.map((value, idx) => {
    const x = (idx / (data.length - 1)) * w;
    const y = h - 4 - ((value - min) / span) * (h - 8);
    return { x, y };
  });

  const polylinePoints = coords.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(" ");
  const areaPoints = `0,${h} ${polylinePoints} ${w},${h}`;
  const last = coords[coords.length - 1];

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        role="img"
        aria-label={label}
        className="w-full overflow-visible"
        style={{ height }}
      >
        <polygon points={areaPoints} fill={strokeColor} fillOpacity="0.14" />
        <polyline
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polylinePoints}
        />
        <circle cx={last.x} cy={last.y} r="2.5" fill={strokeColor} />
      </svg>
      <table className="sr-only">
        <caption>{label}</caption>
        <thead>
          <tr>
            <th scope="col">Point</th>
            <th scope="col">Value</th>
          </tr>
        </thead>
        <tbody>
          {data.map((value, idx) => (
            <tr key={`${idx}-${value}`}>
              <td>{idx + 1}</td>
              <td>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
