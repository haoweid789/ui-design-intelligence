export type SparklineTone = "indigo" | "rose" | "emerald" | "amber" | "sky";

export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
  tone?: SparklineTone;
}

const TONE_VAR_MAP: Record<SparklineTone, string> = {
  indigo: "var(--chart-1)",
  rose: "var(--chart-2)",
  emerald: "var(--chart-3)",
  amber: "var(--chart-4)",
  sky: "var(--chart-5)",
};

const TONE_DASH_MAP: Record<SparklineTone, string | undefined> = {
  indigo: undefined,
  rose: "6 3",
  emerald: undefined,
  amber: "2 3",
  sky: "8 3 2 3",
};

/**
 * Cinema telemetry SVG sparkline bound to semantic --chart-1..5 CSS variables,
 * colorblind-safe dash encodings, and a screen-reader data table fallback.
 */
export function Sparkline({
  data,
  label = "Render telemetry sparkline",
  height = 38,
  tone = "indigo",
}: SparklineProps) {
  if (data.length < 2) return null;

  const w = 160;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const latest = data[data.length - 1];
  const span = max - min || 1;
  const strokeVar = TONE_VAR_MAP[tone];
  const strokeDasharray = TONE_DASH_MAP[tone];

  const coords = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - 5 - ((v - min) / span) * (h - 10);
    return { x, y };
  });

  const polylinePoints = coords
    .map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`)
    .join(" ");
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
        <line
          x1="0"
          y1={h - 1}
          x2={w}
          y2={h - 1}
          stroke="var(--chart-grid)"
          strokeWidth="1"
        />
        <polygon points={areaPoints} fill={strokeVar} fillOpacity="0.14" />
        <polyline
          fill="none"
          stroke={strokeVar}
          strokeWidth="1.75"
          strokeDasharray={strokeDasharray}
          strokeLinejoin="round"
          strokeLinecap="round"
          points={polylinePoints}
        />
        <circle cx={last.x} cy={last.y} r="2.6" fill={strokeVar} />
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
