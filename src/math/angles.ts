import { DEGREES } from "./constants";

/**
 * Convert a progress value [0,1) to an angle in degrees.
 * @param progress 0 to 1 (exclusive at 1)
 * @returns angle in degrees
 */
export const progressToDegrees = (progress: number): number => {
  return (progress % 1) * DEGREES;
};

/**
 * Normalize an angle to [0, 360)
 */
export const normalizeDegrees = (angle: number): number => {
  return ((angle % DEGREES) + DEGREES) % DEGREES;
};
