export type SparklineTone = "bid" | "ask" | "gold" | "cyan";

export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
  tone?: SparklineTone;
}

/**
 * Vault token-driven SVG sparkline for 7d market price series, PnL trajectories,
 * and custody reserve stability without hardcoded color values.
 */
export function Sparkline({
  data,
  label = "Market price trajectory",
  height = 36,
  tone = "gold",
}: SparklineProps) {
  if (data.length < 2) return null;

  const w = 160;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;

  const strokeToken: Record<SparklineTone, string> = {
    bid: "var(--vt-bid)",
    ask: "var(--vt-ask)",
    gold: "var(--chart-1)",
    cyan: "var(--chart-4)",
  };

  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - 4 - ((v - min) / span) * (h - 8);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const areaPoints = `0,${h} ${points.join(" ")} ${w},${h}`;
  const colorVar = strokeToken[tone];

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={label}
      className="w-full overflow-visible"
      style={{ height }}
    >
      <polygon points={areaPoints} fill={colorVar} fillOpacity="0.14" />
      <polyline
        fill="none"
        stroke={colorVar}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points.join(" ")}
      />
    </svg>
  );
}
