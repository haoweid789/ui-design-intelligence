export type SparklineSeries = 1 | 2 | 3 | 4 | 5;

export interface SparklineProps {
  data: readonly number[];
  label?: string;
  unit?: string;
  series?: SparklineSeries;
  baseline?: number;
  height?: number;
  showSummary?: boolean;
  className?: string;
}

const SERIES_TOKEN: Record<SparklineSeries, string> = {
  1: "var(--chart-1)",
  2: "var(--chart-2)",
  3: "var(--chart-3)",
  4: "var(--chart-4)",
  5: "var(--chart-5)",
};

/**
 * Calm biometric trend sparkline (HRV, RHR, readiness, skin temp) bound exclusively
 * to semantic chart tokens with optional baseline reference rule and sr-only data table.
 */
export function Sparkline({
  data,
  label = "7-day biometric trend",
  unit = "",
  series = 2,
  baseline,
  height = 44,
  showSummary = false,
  className = "",
}: SparklineProps) {
  if (data.length < 2) return null;

  const width = 180;
  const padY = 6;
  const values = baseline !== undefined ? [...data, baseline] : [...data];
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const strokeToken = SERIES_TOKEN[series];

  const coords = data.map((value, idx) => {
    const x = (idx / (data.length - 1)) * width;
    const y = height - padY - ((value - min) / span) * (height - padY * 2);
    return { x, y, value };
  });

  const polylinePoints = coords
    .map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`)
    .join(" ");
  const areaPoints = `0,${height} ${polylinePoints} ${width},${height}`;
  const last = coords[coords.length - 1];
  const baselineY =
    baseline !== undefined
      ? height - padY - ((baseline - min) / span) * (height - padY * 2)
      : null;

  const formatMetric = (v: number) =>
    unit ? `${v} ${unit}`.trim() : String(v);

  return (
    <div className={`w-full ${className}`.trim()}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`${label}: latest ${formatMetric(last.value)}, range ${formatMetric(Math.min(...data))} to ${formatMetric(Math.max(...data))}`}
        className="w-full overflow-visible"
        style={{ height }}
      >
        {baselineY !== null && (
          <line
            x1={0}
            y1={baselineY.toFixed(1)}
            x2={width}
            y2={baselineY.toFixed(1)}
            stroke="var(--chart-axis)"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
        )}
        <polygon points={areaPoints} fill={strokeToken} fillOpacity="0.14" />
        <polyline
          fill="none"
          stroke={strokeToken}
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polylinePoints}
        />
        <circle
          cx={last.x.toFixed(1)}
          cy={last.y.toFixed(1)}
          r="3"
          fill={strokeToken}
          stroke="var(--card)"
          strokeWidth="1.5"
        />
      </svg>

      {showSummary && (
        <div className="mt-2 flex items-center justify-between font-mono text-[11px] tabular-nums text-[var(--muted-foreground)]">
          <span>Min {formatMetric(Math.min(...data))}</span>
          {baseline !== undefined && <span>Base {formatMetric(baseline)}</span>}
          <span className="font-medium text-[var(--foreground)]">
            Latest {formatMetric(last.value)}
          </span>
        </div>
      )}

      <table className="sr-only">
        <caption>{label}</caption>
        <thead>
          <tr>
            <th scope="col">Day</th>
            <th scope="col">Reading</th>
          </tr>
        </thead>
        <tbody>
          {data.map((value, idx) => (
            <tr key={`${idx}-${value}`}>
              <td>Day {idx + 1}</td>
              <td>{formatMetric(value)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
