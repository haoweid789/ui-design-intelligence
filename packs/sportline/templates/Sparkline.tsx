"use client";

export interface SparklineProps {
  data: readonly number[];
  label: string;
  unit?: string;
  series?: 1 | 2 | 3 | 4 | 5;
  width?: number;
  height?: number;
  className?: string;
}

/**
 * Accessible biomechanical energy-return SVG sparkline bound to --chart-1..5
 * with an embedded screen-reader data summary table.
 */
export function Sparkline({
  data,
  label,
  unit = "%",
  series = 1,
  width = 160,
  height = 44,
  className = "",
}: SparklineProps) {
  const safeData = data.length >= 2 ? data : [0, 0];
  const min = Math.min(...safeData);
  const max = Math.max(...safeData);
  const span = max - min || 1;
  const padX = 4;
  const padY = 6;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const coords = safeData.map((val, idx) => {
    const x = padX + (idx / (safeData.length - 1)) * innerW;
    const y = padY + innerH - ((val - min) / span) * innerH;
    return { x, y, val };
  });

  const linePoints = coords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPoints = `${padX},${height - padY} ${linePoints} ${width - padX},${height - padY}`;
  const last = coords[coords.length - 1];
  const strokeVar = `var(--chart-${series})`;

  return (
    <div className={`inline-flex items-center ${className}`.trim()}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`${label}: latest ${last.val.toLocaleString("en-US")}${unit}`}
        className="overflow-visible"
      >
        <polygon points={areaPoints} fill={strokeVar} fillOpacity={0.1} />
        <polyline
          points={linePoints}
          fill="none"
          stroke={strokeVar}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={last.x} cy={last.y} r={3} fill={strokeVar} />
      </svg>
      <table className="sr-only">
        <caption>{label}</caption>
        <tbody>
          <tr>
            {safeData.map((v, i) => (
              <td key={i}>
                {v.toLocaleString("en-US")}
                {unit}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
