export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
  tone?: "growth" | "ink" | "indigo";
}

/**
 * Crisp tabular-friendly SVG sparkline for MRR growth, subscriber velocity,
 * and issue open-rate trends driven entirely by Publisher CSS custom properties.
 */
export function Sparkline({
  data,
  label = "Monthly recurring revenue sparkline",
  height = 36,
  tone = "growth",
}: SparklineProps) {
  if (data.length < 2) return null;

  const width = 164;
  const padY = 4;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;

  const coords = data.map((val, idx) => {
    const x = (idx / (data.length - 1)) * width;
    const y = height - padY - ((val - min) / span) * (height - padY * 2);
    return { x, y };
  });

  const linePoints = coords
    .map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`)
    .join(" ");
  const areaPoints = `0,${height} ${linePoints} ${width},${height}`;
  const last = coords[coords.length - 1];

  const strokeToken =
    tone === "ink"
      ? "var(--chart-2)"
      : tone === "indigo"
        ? "var(--chart-3)"
        : "var(--chart-1)";

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
      className="w-full overflow-visible"
      style={{ height }}
    >
      <title>{label}</title>
      <polygon points={areaPoints} fill={strokeToken} fillOpacity="0.14" />
      <polyline
        fill="none"
        stroke={strokeToken}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={linePoints}
      />
      <circle
        cx={last.x}
        cy={last.y}
        r="2.8"
        fill={strokeToken}
        stroke="var(--card)"
        strokeWidth="1.2"
      />
    </svg>
  );
}
