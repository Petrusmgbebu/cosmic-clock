import { HOURS_IN_DAY } from "@/math/constants";

/**
 * Returns progress [0,1) within the current day.
 */
export const getDayProgress = (now: Date): number => {
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const ms = now.getMilliseconds();
  const totalSeconds = hours * 3600 + minutes * 60 + seconds + ms / 1000;
  const secondsInDay = HOURS_IN_DAY * 3600;
  return (totalSeconds % secondsInDay) / secondsInDay;
};
