export type SparklineTone = "primary" | "highlight" | "warning";

export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
  tone?: SparklineTone;
}

/**
 * Accessible Edgehost SVG sparkline bound to semantic --chart-* tokens for
 * edge request throughput, CDN cache hit ratio, and P95 latency trend readouts.
 */
export function Sparkline({
  data,
  label = "Edge request throughput trend",
  height = 36,
  tone = "primary",
}: SparklineProps) {
  if (data.length < 2) return null;

  const w = 160;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;

  const strokeToken =
    tone === "highlight"
      ? "var(--chart-2)"
      : tone === "warning"
        ? "var(--chart-4)"
        : "var(--chart-1)";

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
      <polygon points={areaPoints} fill={strokeToken} fillOpacity="0.16" />
      <polyline
        fill="none"
        stroke={strokeToken}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points.join(" ")}
      />
    </svg>
  );
}
