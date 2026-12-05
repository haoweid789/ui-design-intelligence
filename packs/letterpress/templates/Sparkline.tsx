export interface SparklineProps {
  data: readonly number[];
  label?: string;
  height?: number;
  series?: 1 | 2 | 3 | 4 | 5;
}

/**
 * Letterpress semantic SVG sparkline bound to --chart-1..5 with an accessible sr-only data table.
 */
export function Sparkline({
  data,
  label = "Editorial readership trend",
  height = 38,
  series = 1,
}: SparklineProps) {
  if (data.length < 2) return null;

  const w = 168;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const strokeVar = `var(--chart-${series})`;

  const points = data.map((value, idx) => {
    const x = (idx / (data.length - 1)) * w;
    const y = h - 4 - ((value - min) / span) * (h - 8);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const lastPoint = points[points.length - 1].split(",");
  const areaPoints = `0,${h} ${points.join(" ")} ${w},${h}`;

  return (
    <div className="w-full">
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
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points.join(" ")}
        />
        <circle cx={lastPoint[0]} cy={lastPoint[1]} r="2.75" fill={strokeVar} />
      </svg>

      <table className="sr-only">
        <caption>{label}</caption>
        <thead>
          <tr>
            <th scope="col">Issue</th>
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
