export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
  series?: 1 | 2 | 3 | 4 | 5;
}

/**
 * Architectural 0px SVG sparkline bound strictly to semantic var(--chart-1..5)
 * with mitered corners and a crisp square terminal marker.
 */
export function Sparkline({
  data,
  label = "Allocation trend sparkline",
  height = 36,
  series = 1,
}: SparklineProps) {
  if (data.length < 2) return null;

  const width = 160;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const strokeVar = `var(--chart-${series})`;

  const coords = data.map((value, idx) => {
    const x = (idx / (data.length - 1)) * width;
    const y = height - 4 - ((value - min) / span) * (height - 8);
    return { x, y };
  });

  const polylinePoints = coords.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(" ");
  const areaPoints = `0,${height} ${polylinePoints} ${width},${height}`;
  const last = coords[coords.length - 1];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
      className="w-full overflow-visible"
      style={{ height }}
    >
      <line
        x1="0"
        y1={height - 1}
        x2={width}
        y2={height - 1}
        stroke="var(--chart-grid)"
        strokeWidth="1"
      />
      <polygon points={areaPoints} fill={strokeVar} fillOpacity="0.10" />
      <polyline
        fill="none"
        stroke={strokeVar}
        strokeWidth="1.5"
        strokeLinecap="butt"
        strokeLinejoin="miter"
        points={polylinePoints}
      />
      <rect
        x={last.x - 2}
        y={last.y - 2}
        width="4"
        height="4"
        fill={strokeVar}
      />
    </svg>
  );
}
