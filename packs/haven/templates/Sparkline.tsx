export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
  tone?: "primary" | "dusk" | "success";
}

const TONE_TOKEN: Record<NonNullable<SparklineProps["tone"]>, string> = {
  primary: "var(--chart-1)",
  dusk: "var(--chart-2)",
  success: "var(--chart-3)",
};

/**
 * Haven SVG sparkline displaying seasonal average nightly rate (ADR) or occupancy trends.
 */
export function Sparkline({
  data,
  label = "Seasonal nightly rate trend",
  height = 36,
  tone = "primary",
}: SparklineProps) {
  if (data.length < 2) return null;
  const w = 160;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const strokeVar = TONE_TOKEN[tone];

  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - 4 - ((v - min) / span) * (h - 8);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const areaPoints = `0,${h} ${points.join(" ")} ${w},${h}`;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={label}
      className="w-full overflow-visible"
      style={{ height }}
    >
      <polygon points={areaPoints} fill={strokeVar} fillOpacity="0.16" />
      <polyline
        fill="none"
        stroke={strokeVar}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points.join(" ")}
      />
    </svg>
  );
}
