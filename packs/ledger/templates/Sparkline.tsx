export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
}

/**
 * Fintech Ledger SVG sparkline using --chart-1 for net volume & MRR trends.
 */
export function Sparkline({
  data,
  label = "Net payment volume sparkline",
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
      <title>{label}</title>
      <polygon points={areaPoints} fill="var(--chart-1)" fillOpacity="0.14" />
      <polyline
        fill="none"
        stroke="var(--chart-1)"
        strokeWidth="1.75"
        points={points.join(" ")}
      />
    </svg>
  );
}
