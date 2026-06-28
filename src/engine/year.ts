import { DAYS_IN_YEAR } from "@/math/constants";

/**
 * Returns progress [0,1) within the current year.
 */
export const getYearProgress = (now: Date): number => {
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  const msInYear = now.getTime() - startOfYear.getTime();
  const dayOfYear = msInYear / (24 * 60 * 60 * 1000);
  return (dayOfYear % DAYS_IN_YEAR) / DAYS_IN_YEAR;
};
