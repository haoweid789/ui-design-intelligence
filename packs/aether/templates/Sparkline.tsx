"use client";

export interface SparklineProps {
  data: number[];
  label: string;
  strokeColor?: string;
  height?: number;
}

/**
 * Aether SVG telemetry sparkline bound to semantic var(--chart-1) by default,
 * paired with a screen-reader accessible data table summary.
 */
export function Sparkline({
  data,
  label,
  strokeColor = "var(--chart-1)",
  height = 36,
}: SparklineProps) {
  if (!data.length) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const width = 120;

  const coords = data.map((val, idx) => {
    const x = data.length === 1 ? width / 2 : (idx / (data.length - 1)) * width;
    const y = height - ((val - min) / range) * (height - 6) - 3;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const points = coords.join(" ");
  const areaPoints = data.length > 1 ? `0,${height} ${points} ${width},${height}` : "";

  return (
    <div className="inline-flex items-center">
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={label}
        className="overflow-visible"
      >
        {areaPoints && <polygon points={areaPoints} fill={strokeColor} fillOpacity={0.12} />}
        <polyline
          fill="none"
          stroke={strokeColor}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
      </svg>
      <table className="sr-only">
        <caption>{label}</caption>
        <tbody>
          {data.map((val, idx) => (
            <tr key={idx}>
              <th>Point {idx + 1}</th>
              <td>{val}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
