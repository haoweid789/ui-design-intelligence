export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
}

/**
 * Relay SVG sparkline bound to semantic var(--chart-1), tracking AI resolution
 * deflection rates and median first-response SLA velocity across Light and Dark modes.
 */
export function Sparkline({
  data,
  label = "AI ticket deflection trend",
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
  );
}
