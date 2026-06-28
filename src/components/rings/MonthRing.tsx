import React from "react";
import { getWeek } from "date-fns";

interface MonthRingProps {
  angle: number;
  radius: number;
  cx: number;
  cy: number;
  now?: Date;
}

const MonthRing: React.FC<MonthRingProps> = ({
  angle,
  radius,
  cx,
  cy,
  now,
}) => {
  const circumference = 2 * Math.PI * radius;
  const tickCount = 5;
  const tickLength = 8;

  // Get current week of year
  const currentDate = now || new Date();
  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1,
  );
  const firstWeekOfMonth = getWeek(firstDayOfMonth);
  const lastDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0,
  );
  const lastWeekOfMonth = getWeek(lastDayOfMonth);

  // Calculate weeks in this month
  let weeksInMonth = lastWeekOfMonth - firstWeekOfMonth + 1;
  if (weeksInMonth < 4) weeksInMonth = 4;
  if (weeksInMonth > 5) weeksInMonth = 5;

  // Explicitly type weekNumbers as number[]
  const weekNumbers: number[] = [];
  for (let i = 0; i < weeksInMonth; i++) {
    let weekNum = firstWeekOfMonth + i;
    if (weekNum > 52) weekNum = weekNum - 52;
    weekNumbers.push(weekNum);
  }

  const baseTickAngle = (i: number) => (i / tickCount) * 360 - 90;

  return (
    <g>
      <g transform={`rotate(${angle}, ${cx}, ${cy})`}>
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          stroke="#34D399"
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
              stroke="#34D399"
              strokeWidth={2}
            />
          );
        })}
      </g>

      {Array.from({ length: tickCount }).map((_, i) => {
        const tickAngle = baseTickAngle(i);
        const absoluteAngle = tickAngle + angle;
        const rad = (absoluteAngle * Math.PI) / 180;
        const labelRadius = radius - tickLength - 14;
        const lx = cx + labelRadius * Math.cos(rad);
        const ly = cy + labelRadius * Math.sin(rad);
        const weekNum = weekNumbers[i % weekNumbers.length];
        return (
          <text
            key={i}
            x={lx}
            y={ly}
            fill="#34D399"
            fontSize="11"
            fontFamily="sans-serif"
            textAnchor="middle"
            dominantBaseline="central"
            style={{ textShadow: "0 0 6px rgba(0,0,0,0.8)" }}
          >
            W{weekNum}
          </text>
        );
      })}
    </g>
  );
};

export default MonthRing;
