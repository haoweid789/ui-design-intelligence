export type SparklineTone = "amber" | "blue" | "emerald" | "violet" | "rose";

export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
  tone?: SparklineTone;
}

const TONE_VAR: Record<SparklineTone, string> = {
  amber: "var(--chart-1)",
  blue: "var(--chart-2)",
  emerald: "var(--chart-3)",
  violet: "var(--chart-4)",
  rose: "var(--chart-5)",
};

/**
 * Modelhub token-driven SVG sparkline bound to --chart-1..--chart-5 for weekly
 * model downloads, token throughput, evaluation curves, and VRAM telemetry.
 */
export function Sparkline({
  data,
  label = "30-day model pull velocity",
  height = 36,
  tone = "amber",
}: SparklineProps) {
  if (data.length < 2) return null;
  const w = 160;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const strokeColor = TONE_VAR[tone];

  const coords = data.map((value, idx) => {
    const x = (idx / (data.length - 1)) * w;
    const y = h - 4 - ((value - min) / span) * (h - 8);
    return { x, y };
  });

  const points = coords.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`);
  const areaPoints = `0,${h} ${points.join(" ")} ${w},${h}`;
  const last = coords[coords.length - 1];

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={label}
      className="w-full overflow-visible"
      style={{ height }}
    >
      <polygon points={areaPoints} fill={strokeColor} fillOpacity="0.13" />
      <polyline
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points.join(" ")}
      />
      <circle cx={last.x.toFixed(1)} cy={last.y.toFixed(1)} r="2.5" fill={strokeColor} />
    </svg>
  );
}
