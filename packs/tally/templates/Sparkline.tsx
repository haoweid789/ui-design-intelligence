export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
  series?: "1" | "2" | "3" | "4" | "5";
  showEndpoint?: boolean;
}

/**
 * High-contrast Tally treasury & corporate spend SVG sparkline bound to
 * semantic --chart-1..--chart-5 tokens for automatic Light/Dark WCAG compliance.
 */
export function Sparkline({
  data,
  label = "30-day corporate spend trend",
  height = 36,
  series = "1",
  showEndpoint = true,
}: SparklineProps) {
  if (data.length < 2) return null;

  const w = 160;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const strokeToken = `var(--chart-${series})`;

  const coords = data.map((v, i) => {
    const x = (i / (data.length - 1)) * (w - 4) + 2;
    const y = h - 4 - ((v - min) / span) * (h - 8);
    return { x, y };
  });

  const polylinePoints = coords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPoints = `2,${h} ${polylinePoints} ${(w - 2).toFixed(1)},${h}`;
  const last = coords[coords.length - 1];

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={label}
      className="w-full overflow-visible"
      style={{ height }}
    >
      <title>{label}</title>
      <line
        x1="0"
        y1={h - 1}
        x2={w}
        y2={h - 1}
        stroke="var(--chart-grid)"
        strokeWidth="1"
      />
      <polygon points={areaPoints} fill={strokeToken} fillOpacity="0.11" />
      <polyline
        fill="none"
        stroke={strokeToken}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={polylinePoints}
      />
      {showEndpoint && last && (
        <circle cx={last.x} cy={last.y} r="2.5" fill={strokeToken} />
      )}
    </svg>
  );
}
