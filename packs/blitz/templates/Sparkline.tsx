export interface SparklineProps {
  data?: number[];
  points?: number[];
  label?: string;
  height?: number;
}

/**
 * Blitz SVG sparkline bound strictly to semantic var(--chart-1) for concurrent players & XP velocity.
 */
export function Sparkline({
  data,
  points = [18, 24, 21, 30, 38, 44, 52],
  label = "Concurrent players telemetry",
  height = 36,
}: SparklineProps) {
  const series = data ?? points;
  if (series.length < 2) return null;
  const w = 160;
  const h = height;
  const min = Math.min(...series);
  const max = Math.max(...series);
  const span = max - min || 1;

  const coords = series.map((v, i) => {
    const x = (i / (series.length - 1)) * w;
    const y = h - 4 - ((v - min) / span) * (h - 8);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const areaPoints = `0,${h} ${coords.join(" ")} ${w},${h}`;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={label}
      className="w-full overflow-visible"
      style={{ height }}
    >
      <polygon points={areaPoints} fill="var(--chart-1)" fillOpacity="0.18" />
      <polyline
        fill="none"
        stroke="var(--chart-1)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={coords.join(" ")}
      />
    </svg>
  );
}
