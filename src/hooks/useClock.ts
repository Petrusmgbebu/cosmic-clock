import { useState, useEffect } from "react";
import { getGreatYearProgress } from "@/engine/greatYear";
import { getYearProgress } from "@/engine/year";
import { getMonthProgress } from "@/engine/month";
import { getWeekProgress } from "@/engine/week";
import { getDayProgress } from "@/engine/day";
import { progressToDegrees } from "@/math/angles";

export interface ClockState {
  greatYearAngle: number;
  yearAngle: number;
  monthAngle: number;
  weekAngle: number;
  dayAngle: number;
  now: Date;
}

export const useClock = (): ClockState => {
  const [state, setState] = useState<ClockState>(() => {
    const now = new Date();
    return computeState(now);
  });

  useEffect(() => {
    let frameId: number;

    const tick = () => {
      const now = new Date();
      setState(computeState(now));
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, []);

  return state;
};

const computeState = (now: Date): ClockState => {
  const greatYearProgress = getGreatYearProgress(now);
  const yearProgress = getYearProgress(now);
  const monthProgress = getMonthProgress(now);
  const weekProgress = getWeekProgress(now);
  const dayProgress = getDayProgress(now);

  const greatYearAngle = progressToDegrees(greatYearProgress);
  const yearAngle = -progressToDegrees(yearProgress);
  const monthAngle = -progressToDegrees(monthProgress);
  const weekAngle = -progressToDegrees(weekProgress);
  const dayAngle = -progressToDegrees(dayProgress);

  return {
    greatYearAngle,
    yearAngle,
    monthAngle,
    weekAngle,
    dayAngle,
    now,
  };
};
