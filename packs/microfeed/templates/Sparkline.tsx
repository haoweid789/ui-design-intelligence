export interface SparklineProps {
  data: number[];
  label?: string;
  height?: number;
  tone?: "primary" | "cobalt" | "repost";
}

/**
 * Monochrome-first SVG velocity sparkline for hourly posts, replies, and mention activity.
 */
export function Sparkline({
  data,
  label = "Hourly conversation velocity",
  height = 40,
  tone = "primary",
}: SparklineProps) {
  if (data.length < 2) return null;
  const w = 180;
  const h = height;
  const padY = 5;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;

  const strokeToken =
    tone === "cobalt"
      ? "var(--chart-2)"
      : tone === "repost"
        ? "var(--chart-3)"
        : "var(--chart-1)";

  const coords = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - padY - ((v - min) / span) * (h - padY * 2);
    return { x, y };
  });

  const points = coords.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`);
  const areaPoints = `0,${h} ${points.join(" ")} ${w},${h}`;
  const last = coords[coords.length - 1];

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={label}
      className="w-full overflow-visible"
      style={{ height }}
    >
      <polygon points={areaPoints} fill={strokeToken} fillOpacity="0.10" />
      <polyline
        fill="none"
        stroke={strokeToken}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points.join(" ")}
      />
      <circle cx={last.x} cy={last.y} r="2.75" fill={strokeToken} />
    </svg>
  );
}
