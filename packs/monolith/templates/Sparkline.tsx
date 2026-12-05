export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
}

/**
 * Stark Monochrome SVG sparkline using --chart-2 for edge invocation & build duration trends,
 * paired with an sr-only summary table for screen-reader accessibility.
 */
export function Sparkline({
  data,
  label = "Edge latency sparkline",
  height = 36,
}: SparklineProps) {
  if (data.length < 2) return null;
  const w = 160;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const latest = data[data.length - 1];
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
        aria-label={`${label}: min ${min}, max ${max}, latest ${latest}`}
        className="w-full overflow-visible"
        style={{ height }}
      >
        <polygon points={areaPoints} fill="var(--chart-2)" fillOpacity="0.14" />
        <polyline
          fill="none"
          stroke="var(--chart-2)"
          strokeWidth="1.75"
          points={points.join(" ")}
        />
      </svg>
      <table className="sr-only">
        <caption>{label}</caption>
        <thead>
          <tr>
            <th scope="col">Points</th>
            <th scope="col">Min</th>
            <th scope="col">Max</th>
            <th scope="col">Latest</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{data.length}</td>
            <td>{min}</td>
            <td>{max}</td>
            <td>{latest}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
