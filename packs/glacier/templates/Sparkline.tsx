export type SparklineSeries = 1 | 2 | 3 | 4 | 5;

export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
  series?: SparklineSeries;
  showBaseline?: boolean;
  unit?: string;
}

const SERIES_TOKEN: Record<SparklineSeries, string> = {
  1: "var(--chart-1)",
  2: "var(--chart-2)",
  3: "var(--chart-3)",
  4: "var(--chart-4)",
  5: "var(--chart-5)",
};

/**
 * Glacier dual-mode SVG compute & storage sparkline bound to --chart-1..5.
 * Exposes an accessible img role alongside a screen-reader tabular breakdown.
 */
export function Sparkline({
  data,
  label = "Warehouse telemetry sparkline",
  height = 38,
  series = 1,
  showBaseline = true,
  unit = "",
}: SparklineProps) {
  if (data.length < 2) return null;

  const w = 172;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const strokeToken = SERIES_TOKEN[series];

  const coords = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - 5 - ((v - min) / span) * (h - 10);
    return { x, y, v };
  });

  const polylinePoints = coords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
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
        {showBaseline && (
          <line
            x1="0"
            y1={(h - 2).toFixed(1)}
            x2={w}
            y2={(h - 2).toFixed(1)}
            stroke="var(--chart-grid)"
            strokeWidth="1"
          />
        )}
        <polygon points={areaPoints} fill={strokeToken} fillOpacity="0.14" />
        <polyline
          fill="none"
          stroke={strokeToken}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polylinePoints}
        />
        <circle
          cx={last.x.toFixed(1)}
          cy={last.y.toFixed(1)}
          r="2.5"
          fill={strokeToken}
        />
      </svg>
      <table className="sr-only">
        <caption>{label}</caption>
        <thead>
          <tr>
            <th>Sample</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          {data.map((value, idx) => (
            <tr key={`${idx}-${value}`}>
              <td>{idx + 1}</td>
              <td>
                {value}
                {unit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
