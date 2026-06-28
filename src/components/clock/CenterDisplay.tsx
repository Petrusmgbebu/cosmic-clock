import React from "react";
import { getGreatYearProgress } from "@/engine/greatYear";
import { getWeek } from "date-fns";

interface CenterDisplayProps {
  now: Date;
}

const CenterDisplay: React.FC<CenterDisplayProps> = ({ now }) => {
  const greatYearProgress = getGreatYearProgress(now);
  const greatYearPosition = (greatYearProgress * 100).toFixed(2);
  const currentWeek = getWeek(now);

  return (
    <div className="flex flex-col items-center justify-center text-center text-white">
      <div className="text-xl font-bold tracking-wider">
        {now.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}
      </div>
      <div className="text-base font-mono opacity-80">
        {now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })}
      </div>
      <div className="mt-1 text-[10px] uppercase tracking-widest opacity-60">
        Great Year: {greatYearPosition}%
      </div>
      <div className="text-[9px] uppercase tracking-widest opacity-50">
        Week {currentWeek}
      </div>
    </div>
  );
};

export default CenterDisplay;
