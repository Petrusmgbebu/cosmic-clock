import React from "react";

interface YearRingProps {
  angle: number;
  radius: number;
  cx: number;
  cy: number;
}

const YearRing: React.FC<YearRingProps> = ({ angle, radius, cx, cy }) => {
  const circumference = 2 * Math.PI * radius;
  const tickCount = 12;
  const tickLength = 10;
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  // Base angle for each tick (starting at top = -90°)
  const baseTickAngle = (i: number) => (i / tickCount) * 360 - 90;

  return (
    <g>
      {/* Rotating group for circle and ticks */}
      <g transform={`rotate(${angle}, ${cx}, ${cy})`}>
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          stroke="#4A9EFF"
          strokeWidth={3}
          strokeDasharray={`${(circumference / tickCount) * 0.8} ${(circumference / tickCount) * 0.2}`}
          opacity={0.3}
        />
        {Array.from({ length: tickCount }).map((_, i) => {
          const tickAngle = baseTickAngle(i);
          const rad = (tickAngle * Math.PI) / 180;
          const x1 = cx + radius * Math.cos(rad);
          const y1 = cy + radius * Math.sin(rad);
          const x2 = cx + (radius - tickLength) * Math.cos(rad);
          const y2 = cy + (radius - tickLength) * Math.sin(rad);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#4A9EFF"
              strokeWidth={2}
            />
          );
        })}
      </g>

      {/* Non‑rotating labels: compute absolute position */}
      {Array.from({ length: tickCount }).map((_, i) => {
        const tickAngle = baseTickAngle(i);
        const absoluteAngle = tickAngle + angle; // ring rotation applied
        const rad = (absoluteAngle * Math.PI) / 180;
        const labelRadius = radius - tickLength - 16;
        const lx = cx + labelRadius * Math.cos(rad);
        const ly = cy + labelRadius * Math.sin(rad);
        return (
          <text
            key={i}
            x={lx}
            y={ly}
            fill="#4A9EFF"
            fontSize="12"
            fontFamily="sans-serif"
            textAnchor="middle"
            dominantBaseline="central"
            style={{ textShadow: "0 0 6px rgba(0,0,0,0.8)" }}
          >
            {months[i]}
          </text>
        );
      })}
    </g>
  );
};

export default YearRing;
