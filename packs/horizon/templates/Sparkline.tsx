export interface SparklineProps {
  data: readonly number[];
  label?: string;
  height?: number;
}

/**
 * Precision Horizon SVG flight telemetry sparkline bound to semantic var(--chart-1).
 */
export function Sparkline({
  data,
  label = "Flight telemetry sparkline",
  height = 36,
}: SparklineProps) {
  if (data.length < 2) return null;
  const w = 160;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;

  const coords = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - 4 - ((v - min) / span) * (h - 8);
    return { x, y };
  });

  const polylinePoints = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
  const areaPoints = `0,${h} ${polylinePoints} ${w},${h}`;
  const last = coords[coords.length - 1];

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={label}
      className="w-full overflow-visible"
      style={{ height }}
    >
      <polygon points={areaPoints} fill="var(--chart-1)" fillOpacity="0.14" />
      <polyline
        fill="none"
        stroke="var(--chart-1)"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={polylinePoints}
      />
      {last && (
        <circle
          cx={last.x.toFixed(1)}
          cy={last.y.toFixed(1)}
          r="2.5"
          fill="var(--chart-1)"
        />
      )}
    </svg>
  );
}
