export type SparklineSeries = 1 | 2 | 3 | 4 | 5;

export interface SparklineProps {
  data: number[];
  label?: string;
  unit?: string;
  height?: number;
  series?: SparklineSeries;
  showBaseline?: boolean;
}

const SERIES_TOKEN: Record<SparklineSeries, string> = {
  1: "var(--chart-1)",
  2: "var(--chart-2)",
  3: "var(--chart-3)",
  4: "var(--chart-4)",
  5: "var(--chart-5)",
};

/**
 * Register 5-series SVG commerce telemetry sparkline driven by --chart-1..5 CSS variables.
 * Exposes a descriptive aria-label and an sr-only summary table for assistive technology.
 */
export function Sparkline({
  data,
  label = "Hourly countertop sales trend",
  unit = "USD",
  height = 44,
  series = 1,
  showBaseline = true,
}: SparklineProps) {
  if (data.length < 2) return null;

  const width = 196;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const latest = data[data.length - 1];
  const avg = data.reduce((acc, val) => acc + val, 0) / data.length;
  const span = max - min || 1;
  const strokeToken = SERIES_TOKEN[series];

  const coords = data.map((value, idx) => {
    const x = (idx / (data.length - 1)) * width;
    const y = height - 6 - ((value - min) / span) * (height - 12);
    return { x, y };
  });

  const polylinePoints = coords.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(" ");
  const areaPoints = `0,${height} ${polylinePoints} ${width},${height}`;
  const last = coords[coords.length - 1];

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`${label}: min ${min.toLocaleString("en-US")} ${unit}, max ${max.toLocaleString("en-US")} ${unit}, latest ${latest.toLocaleString("en-US")} ${unit}`}
        className="w-full overflow-visible"
        style={{ height }}
      >
        {showBaseline && (
          <line
            x1="0"
            y1={height / 2}
            x2={width}
            y2={height / 2}
            stroke="var(--chart-grid)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
        )}
        <polygon points={areaPoints} fill={strokeToken} fillOpacity="0.12" />
        <polyline
          fill="none"
          stroke={strokeToken}
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          points={polylinePoints}
        />
        <circle cx={last.x} cy={last.y} r="3.2" fill={strokeToken} />
      </svg>

      <table className="sr-only">
        <caption>{label}</caption>
        <thead>
          <tr>
            <th scope="col">Minimum</th>
            <th scope="col">Average</th>
            <th scope="col">Maximum</th>
            <th scope="col">Latest</th>
            <th scope="col">Samples</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{`${min.toLocaleString("en-US")} ${unit}`}</td>
            <td>{`${avg.toFixed(1)} ${unit}`}</td>
            <td>{`${max.toLocaleString("en-US")} ${unit}`}</td>
            <td>{`${latest.toLocaleString("en-US")} ${unit}`}</td>
            <td>{data.length}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
