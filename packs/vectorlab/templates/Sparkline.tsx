export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
  seriesToken?: string;
}

/**
 * Vectorlab semantic SVG sparkline bound to chart CSS tokens
 * paired with an accessible screen-reader summary table.
 */
export function Sparkline({
  data,
  label = "Release adoption sparkline",
  height = 36,
  seriesToken = "var(--chart-2)",
}: SparklineProps) {
  if (data.length < 2) return null;
  const w = 160;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;

  const coords = data.map((val, idx) => {
    const x = (idx / (data.length - 1)) * w;
    const y = h - 4 - ((val - min) / span) * (h - 8);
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
        <polygon points={areaPoints} fill={seriesToken} fillOpacity="0.14" />
        <polyline
          fill="none"
          stroke={seriesToken}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polylinePoints}
        />
        <circle
          cx={last.x.toFixed(1)}
          cy={last.y.toFixed(1)}
          r="2.8"
          fill={seriesToken}
        />
      </svg>
      <table className="sr-only">
        <caption>{label}</caption>
        <thead>
          <tr>
            <th scope="col">Interval</th>
            <th scope="col">Value</th>
          </tr>
        </thead>
        <tbody>
          {data.map((value, idx) => (
            <tr key={`${idx}-${value}`}>
              <td>{idx + 1}</td>
              <td>{value.toLocaleString("en-US")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
