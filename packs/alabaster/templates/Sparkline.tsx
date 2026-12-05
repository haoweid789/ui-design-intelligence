export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
}

/**
 * Warm Alabaster SVG sparkline bound to semantic chart tokens with an sr-only summary table.
 */
export function Sparkline({
  data,
  label = "Evaluation score sparkline",
  height = 36,
}: SparklineProps) {
  if (data.length < 2) return null;
  const w = 160;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;

  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - 4 - ((v - min) / span) * (h - 8);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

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
        <polygon points={areaPoints} fill="var(--chart-1)" fillOpacity="0.16" />
        <polyline
          fill="none"
          stroke="var(--chart-1)"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points.join(" ")}
        />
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
