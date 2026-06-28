import { MONTHS_IN_YEAR } from "@/math/constants";

/**
 * Returns progress [0,1) within the current month.
 * Uses day of month / daysInMonth for smooth progress.
 */
export const getMonthProgress = (now: Date): number => {
  const month = now.getMonth(); // 0-11
  const day = now.getDate(); // 1-31
  const daysInMonth = new Date(now.getFullYear(), month + 1, 0).getDate();
  const progress = (month + (day - 1) / daysInMonth) / MONTHS_IN_YEAR;
  return progress % 1;
};
