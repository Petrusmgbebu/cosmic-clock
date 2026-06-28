import { GREAT_YEAR_LENGTH } from "@/math/constants";

/**
 * Returns a progress [0,1) for the Great Year cycle.
 * Assumes year 0 AD is at progress 0.
 */
export const getGreatYearProgress = (now: Date): number => {
  const year = now.getFullYear();
  // Fractional year (including months/days) – approximate
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  const msInYear = now.getTime() - startOfYear.getTime();
  const yearFraction = msInYear / (365.2425 * 24 * 60 * 60 * 1000);
  const absoluteYear = year + yearFraction;
  return (absoluteYear % GREAT_YEAR_LENGTH) / GREAT_YEAR_LENGTH;
};
