export type SparklineTone = "coral" | "cyan" | "emerald" | "amber" | "violet";

export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
  tone?: SparklineTone;
}

const TONE_VAR_MAP: Record<SparklineTone, string> = {
  coral: "var(--chart-1)",
  cyan: "var(--chart-2)",
  emerald: "var(--chart-3)",
  amber: "var(--chart-4)",
  violet: "var(--chart-5)",
};

/**
 * Component Workshop SVG sparkline bound to semantic chart tokens with sr-only table parity.
 */
export function Sparkline({
  data,
  label = "Component coverage trend sparkline",
  height = 36,
  tone = "coral",
}: SparklineProps) {
  if (data.length < 2) return null;

  const width = 160;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const latest = data[data.length - 1];
  const span = max - min || 1;
  const strokeVar = TONE_VAR_MAP[tone];

  const points = data.map((value, idx) => {
    const x = (idx / (data.length - 1)) * width;
    const y = height - 4 - ((value - min) / span) * (height - 8);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const areaPoints = `0,${height} ${points.join(" ")} ${width},${height}`;

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={label}
        className="w-full overflow-visible"
        style={{ height }}
      >
        <polygon points={areaPoints} fill={strokeVar} fillOpacity="0.15" />
        <polyline
          fill="none"
          stroke={strokeVar}
          strokeWidth="1.75"
          strokeLinejoin="round"
          strokeLinecap="round"
          points={points.join(" ")}
        />
      </svg>
      <table className="sr-only">
        <caption>{label}</caption>
        <thead>
          <tr>
            <th>Minimum</th>
            <th>Maximum</th>
            <th>Latest</th>
            <th>Samples</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{min}</td>
            <td>{max}</td>
            <td>{latest}</td>
            <td>{data.length}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
