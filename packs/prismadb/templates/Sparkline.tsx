export interface SparklineProps {
  data: number[];
  label?: string;
  series?: 1 | 2 | 3 | 4 | 5;
  height?: number;
  showArea?: boolean;
  className?: string;
}

const SERIES_VAR: Record<1 | 2 | 3 | 4 | 5, string> = {
  1: "var(--chart-1)",
  2: "var(--chart-2)",
  3: "var(--chart-3)",
  4: "var(--chart-4)",
  5: "var(--chart-5)",
};

/**
 * Accessible Prismadb SVG sparkline mapped to semantic --chart-1..5 tokens
 * for pooled query latency, cache hit ratio, and migration duration telemetry.
 */
export function Sparkline({
  data,
  label = "Pooled query latency trend",
  series = 1,
  height = 36,
  showArea = true,
  className = "",
}: SparklineProps) {
  if (data.length < 2) return null;

  const w = 160;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const stroke = SERIES_VAR[series];

  const coords = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - 4 - ((v - min) / span) * (h - 8);
    return { x, y };
  });

  const linePoints = coords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPoints = `0,${h} ${linePoints} ${w},${h}`;
  const last = coords[coords.length - 1];

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={label}
      className={`w-full overflow-visible ${className}`.trim()}
      style={{ height }}
    >
      <line
        x1={0}
        y1={h - 2}
        x2={w}
        y2={h - 2}
        stroke="var(--chart-grid)"
        strokeWidth="1"
      />
      {showArea && <polygon points={areaPoints} fill={stroke} fillOpacity="0.14" />}
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={linePoints}
      />
      {last && (
        <circle
          cx={last.x}
          cy={last.y}
          r="2.5"
          fill={stroke}
          stroke="var(--surface)"
          strokeWidth="1.25"
        />
      )}
    </svg>
  );
}
