import React from "react";

interface GreatYearRingProps {
  angle: number; // degrees
  radius: number;
  cx: number;
  cy: number;
}

const GreatYearRing: React.FC<GreatYearRingProps> = ({
  angle,
  radius,
  cx,
  cy,
}) => {
  const circumference = 2 * Math.PI * radius;
  const tickCount = 12; // represent 12 ages or segments
  const tickLength = 12;

  return (
    <g transform={`rotate(${angle}, ${cx}, ${cy})`}>
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="none"
        stroke="#FFD700"
        strokeWidth={3}
        strokeDasharray={`${(circumference / tickCount) * 0.8} ${(circumference / tickCount) * 0.2}`}
        opacity={0.3}
      />
      {Array.from({ length: tickCount }).map((_, i) => {
        const tickAngle = (i / tickCount) * 360 - 90; // start at top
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
            stroke="#FFD700"
            strokeWidth={2}
          />
        );
      })}
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="none"
        stroke="#FFD700"
        strokeWidth={1}
        opacity={0.1}
      />
    </g>
  );
};

export default GreatYearRing;
