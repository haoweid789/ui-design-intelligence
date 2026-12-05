export type ArenaSparklineTone = "cyan" | "cobalt" | "mint" | "amber" | "violet";

export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
  tone?: ArenaSparklineTone;
}

const TONE_VAR_MAP: Record<ArenaSparklineTone, string> = {
  cyan: "var(--chart-1)",
  cobalt: "var(--chart-2)",
  mint: "var(--chart-3)",
  amber: "var(--chart-4)",
  violet: "var(--chart-5)",
};

/**
 * Arena frame-pacing & polling telemetry sparkline driven strictly by semantic chart tokens,
 * paired with a screen-reader accessible data summary table.
 */
export function Sparkline({
  data,
  label = "Frame pacing telemetry sparkline",
  height = 36,
  tone = "cyan",
}: SparklineProps) {
  if (data.length < 2) return null;

  const w = 160;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const latest = data[data.length - 1];
  const span = max - min || 1;
  const strokeVar = TONE_VAR_MAP[tone];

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
        <polygon points={areaPoints} fill={strokeVar} fillOpacity="0.18" />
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
