export interface SparklineProps {
  data: readonly number[];
  label?: string;
  height?: number;
  series?: 1 | 2 | 3 | 4 | 5;
}

/**
 * Semantic Career SVG sparkline rendering weekly task velocity or hiring response trends
 * bound directly to dual-mode --chart-1..5 tokens with role="img" and baseline reference.
 */
export function Sparkline({
  data,
  label = "Weekly task completion trend",
  height = 36,
  series = 1,
}: SparklineProps) {
  if (data.length < 2) return null;

  const width = 160;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const strokeVar = `var(--chart-${series})`;

  const coords = data.map((value, index) => {
    const x = (index / (data.length - 1)) * (width - 8) + 4;
    const y = height - 5 - ((value - min) / span) * (height - 10);
    return { x, y };
  });

  const polylinePoints = coords.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(" ");
  const firstPt = coords[0];
  const lastPt = coords[coords.length - 1];
  const areaPoints = `${firstPt.x.toFixed(1)},${height} ${polylinePoints} ${lastPt.x.toFixed(1)},${height}`;
  const midY = (height / 2).toFixed(1);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
      className="w-full overflow-visible"
      style={{ height }}
    >
      <line
        x1="4"
        y1={midY}
        x2={width - 4}
        y2={midY}
        stroke="var(--chart-grid)"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <polygon points={areaPoints} fill={strokeVar} fillOpacity="0.14" />
      <polyline
        fill="none"
        stroke={strokeVar}
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={polylinePoints}
      />
      <circle cx={lastPt.x} cy={lastPt.y} r="2.75" fill={strokeVar} />
    </svg>
  );
}
