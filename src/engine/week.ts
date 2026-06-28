/**
 * Returns progress [0,1) within the current week.
 * Monday = 0, Sunday = 6 (or we can adjust to Sunday=0)
 * We'll use getDay() where Sunday=0, Monday=1, ... Saturday=6.
 * To make Monday=0, we map: (getDay() + 6) % 7
 */
export const getWeekProgress = (now: Date): number => {
  const day = now.getDay(); // 0=Sunday
  // Convert to Monday-based: Monday=0, Sunday=6
  const mondayBased = (day + 6) % 7;
  return mondayBased / 7;
};
