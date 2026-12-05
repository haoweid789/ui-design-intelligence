export interface SparklineProps {
  data: readonly number[];
  label?: string;
  height?: number;
}

/**
 * Hard-edged 1996 benchmark trend sparkline bound strictly to var(--chart-1)
 * with a crisp 0px terminal marker and coordinate baseline.
 */
export function Sparkline({
  data,
  label = "Hardware benchmark trend",
  height = 36,
}: SparklineProps) {
  if (data.length < 2) return null;

  const w = 160;
  const h = height;
  const pad = 4;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;

  const coords = data.map((value, index) => {
    const x = pad + (index / (data.length - 1)) * (w - pad * 2);
    const y = h - pad - ((value - min) / span) * (h - pad * 2);
    return { x, y };
  });

  const linePoints = coords.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(" ");
  const areaPoints = `${pad},${h - pad} ${linePoints} ${w - pad},${h - pad}`;
  const last = coords[coords.length - 1];

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={label}
      className="w-full overflow-visible"
      style={{ height }}
    >
      <line
        x1={pad}
        y1={h - pad}
        x2={w - pad}
        y2={h - pad}
        stroke="var(--chart-grid)"
        strokeWidth="1"
      />
      <polygon points={areaPoints} fill="var(--chart-1)" fillOpacity="0.16" />
      <polyline
        fill="none"
        stroke="var(--chart-1)"
        strokeWidth="1.75"
        points={linePoints}
      />
      <rect
        x={last.x - 2.5}
        y={last.y - 2.5}
        width="5"
        height="5"
        fill="var(--chart-1)"
        stroke="var(--border)"
        strokeWidth="1"
      />
    </svg>
  );
}
