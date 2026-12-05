export interface SparklineProps {
  data: number[];
  label?: string;
  unit?: string;
  height?: number;
  series?: 1 | 2 | 3 | 4 | 5;
  showBaseline?: boolean;
}

const SERIES_VAR: Record<NonNullable<SparklineProps["series"]>, string> = {
  1: "var(--chart-1)",
  2: "var(--chart-2)",
  3: "var(--chart-3)",
  4: "var(--chart-4)",
  5: "var(--chart-5)",
};

/**
 * Dual-mode razor-geometry aerospace telemetry sparkline bound strictly to --chart-1..--chart-5.
 */
export function Sparkline({
  data,
  label = "Telemetry stream",
  unit = "",
  height = 40,
  series = 2,
  showBaseline = true,
}: SparklineProps) {
  if (data.length < 2) return null;

  const w = 180;
  const h = height;
  const padY = 5;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const avg = data.reduce((sum, v) => sum + v, 0) / data.length;
  const span = max - min || 1;
  const strokeColor = SERIES_VAR[series];

  const coords = data.map((v, i) => {
    const x = (i / (data.length - 1)) * (w - 4) + 2;
    const y = h - padY - ((v - min) / span) * (h - padY * 2);
    return { x, y };
  });

  const polylinePoints = coords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const first = coords[0];
  const last = coords[coords.length - 1];
  const areaPoints = `${first.x.toFixed(1)},${h} ${polylinePoints} ${last.x.toFixed(1)},${h}`;
  const baselineY = h - padY - ((avg - min) / span) * (h - padY * 2);

  const latestVal = data[data.length - 1];
  const delta = latestVal - data[0];
  const trendWord = delta > 0 ? "rising" : delta < 0 ? "falling" : "steady";
  const unitSuffix = unit ? ` ${unit}` : "";
  const ariaSummary = `${label}: latest ${latestVal.toFixed(1)}${unitSuffix}, min ${min.toFixed(1)}${unitSuffix}, max ${max.toFixed(1)}${unitSuffix}, trend ${trendWord}`;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={ariaSummary}
      className="w-full overflow-visible"
      style={{ height }}
    >
      {showBaseline && (
        <line
          x1={0}
          x2={w}
          y1={baselineY}
          y2={baselineY}
          stroke="var(--chart-grid)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
      )}
      <polygon points={areaPoints} fill={strokeColor} fillOpacity="0.12" />
      <polyline
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="square"
        strokeLinejoin="miter"
        points={polylinePoints}
      />
      <rect
        x={last.x - 2.5}
        y={last.y - 2.5}
        width="5"
        height="5"
        fill={strokeColor}
      />
    </svg>
  );
}
