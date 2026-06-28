"use client";

import React from "react";
import { useClock } from "@/hooks/useClock";
import GreatYearRing from "@/components/rings/GreatYearRing";
import YearRing from "@/components/rings/YearRing";
import MonthRing from "@/components/rings/MonthRing";
import WeekRing from "@/components/rings/WeekRing";
import DayRing from "@/components/rings/DayRing";
import CenterDisplay from "./CenterDisplay";

const Clock: React.FC = () => {
  const { greatYearAngle, yearAngle, monthAngle, weekAngle, dayAngle, now } =
    useClock();

  const size = 600;
  const cx = size / 2;
  const cy = size / 2;

  const radii = {
    greatYear: 280,
    year: 245,
    month: 210,
    week: 175,
    day: 140,
  };

  const labels = [
    { text: "Great Year", radius: radii.greatYear, color: "#FFD700" },
    { text: "Year", radius: radii.year, color: "#4A9EFF" },
    { text: "Month", radius: radii.month, color: "#34D399" },
    { text: "Week", radius: radii.week, color: "#A78BFA" },
    { text: "Day", radius: radii.day, color: "#F472B6" },
  ];

  // Pointer configuration: each pointer points inward at the top (12 o'clock)
  const pointers = [
    { radius: radii.greatYear, color: "#FFD700" },
    { radius: radii.year, color: "#4A9EFF" },
    { radius: radii.month, color: "#34D399" },
    { radius: radii.week, color: "#A78BFA" },
    { radius: radii.day, color: "#F472B6" },
  ];

  return (
    <div className="flex items-center justify-center w-screen h-screen bg-gray-900 overflow-hidden">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        width="100%"
        height="100%"
        className="max-w-3xl"
        style={{ fontFamily: "var(--font-inter), sans-serif" }}
      >
        <defs>
          {/* Glow filter */}
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow
              dx="0"
              dy="0"
              stdDeviation="6"
              floodColor="#fff"
              floodOpacity="0.3"
            />
          </filter>

          {/* Gradients for rings */}
          <linearGradient
            id="gradGreatYear"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FFD700" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FFA500" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="gradYear" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4A9EFF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#0066CC" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="gradMonth" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34D399" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="gradWeek" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="gradDay" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F472B6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#DB2777" stopOpacity="0.4" />
          </linearGradient>

          {/* Center glow */}
          <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Background glow */}
        <circle cx={cx} cy={cy} r={size / 2} fill="url(#centerGlow)" />

        {/* Rings with glow filter */}
        <g filter="url(#glow)">
          <GreatYearRing
            angle={greatYearAngle}
            radius={radii.greatYear}
            cx={cx}
            cy={cy}
          />
          <YearRing angle={yearAngle} radius={radii.year} cx={cx} cy={cy} />
          <MonthRing angle={monthAngle} radius={radii.month} cx={cx} cy={cy} />
          <WeekRing angle={weekAngle} radius={radii.week} cx={cx} cy={cy} />
          <DayRing angle={dayAngle} radius={radii.day} cx={cx} cy={cy} />
        </g>

        {/* Static pointers (triangles pointing inward) */}
        <g strokeWidth="2">
          {pointers.map(({ radius, color }) => {
            const x = cx;
            const y = cy - radius + 6; // slightly inward from the ring edge
            return (
              <polygon
                key={color}
                points={`${x - 2},${y - 2} ${x + 2},${y - 2} ${x},${y + 1}`}
                fill={color}
                stroke={color}
                strokeWidth="1"
                opacity="0.9"
                filter="url(#glow)"
              />
            );
          })}
        </g>

        {/* Static ring labels (identifiers at top) */}
        <g
          fontSize="11"
          fontWeight="500"
          letterSpacing="0.05em"
          textAnchor="middle"
          opacity="0.7"
        >
          {labels.map(({ text, radius, color }) => {
            const yPos = cy - radius + 14;
            return (
              <text key={text} x={cx} y={yPos} fill={color}>
                {text}
              </text>
            );
          })}
        </g>

        {/* Center display with subtle glow border */}
        <foreignObject x={cx - 90} y={cy - 60} width="180" height="120">
          <div className="w-full h-full flex items-center justify-center">
            <div className="bg-gray-900/80  border-white/10 rounded-lg p-4 shadow-2xl backdrop-blur-sm">
              <CenterDisplay now={now} />
            </div>
          </div>
        </foreignObject>

        {/* Blog link */}
        <foreignObject x={size - 140} y={size - 50} width="140" height="40">
          <div className="w-full h-full flex items-center justify-end">
            <a
              href="/blog"
              className="text-[11px] text-gray-500 hover:text-gray-300 transition-colors font-mono tracking-wider"
            >
              Blog →
            </a>
          </div>
        </foreignObject>
      </svg>
    </div>
  );
};

export default Clock;
