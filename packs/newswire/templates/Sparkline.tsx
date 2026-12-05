export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
}

/**
 * Editorial Newswire SVG velocity sparkline driven by --chart-1 (live crimson).
 */
export function Sparkline({
  data,
  label = "Hourly bureau dispatch velocity",
  height = 36,
}: SparklineProps) {
  if (data.length < 2) return null;
  const width = 160;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;

  const points = data.map((val, index) => {
    const x = (index / (data.length - 1)) * width;
    const y = height - 4 - ((val - min) / span) * (height - 8);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const areaPoints = `0,${height} ${points.join(" ")} ${width},${height}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
      className="w-full overflow-visible"
      style={{ height }}
    >
      <title>{label}</title>
      <polygon points={areaPoints} fill="var(--chart-1)" fillOpacity="0.12" />
      <polyline
        fill="none"
        stroke="var(--chart-1)"
        strokeWidth="1.75"
        points={points.join(" ")}
      />
    </svg>
  );
}
