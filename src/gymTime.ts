/**
 * Calculates the minimum gym workout minutes required over a schedule,
 * constrained by a maximum number of consecutive days that can be skipped.
 *
 * @param daysCount - Total number of scheduled days (N)
 * @param maxSkipDays - Maximum consecutive days allowed to skip (K)
 * @param workoutMinutes - Required workout minutes for each day
 * @returns Minimum total workout minutes required
 */
export function gymTime(
  daysCount: number,
  maxSkipDays: number,
  workoutMinutes: readonly number[]
): number {
  if (daysCount <= 0 || maxSkipDays >= daysCount || workoutMinutes.length === 0) {
    return 0;
  }

  // 2D memoization table initialized with -1
  const memo: number[][] = Array.from({ length: daysCount }, () =>
    Array<number>(maxSkipDays + 1).fill(-1)
  );

  const minWorkoutFrom = (dayIndex: number, consecutiveSkips: number): number => {
    if (dayIndex >= daysCount) return 0;

    const cached = memo[dayIndex][consecutiveSkips];
    if (cached !== -1) return cached;

    // Option 1: Work out today (resets consecutive skip count)
    const workoutCost =
      workoutMinutes[dayIndex] + minWorkoutFrom(dayIndex + 1, 0);

    // Option 2: Skip today if allowed (otherwise Infinity)
    const canSkip = consecutiveSkips < maxSkipDays;
    const skipCost = canSkip
      ? minWorkoutFrom(dayIndex + 1, consecutiveSkips + 1)
      : Infinity;

    const result = Math.min(workoutCost, skipCost);
    memo[dayIndex][consecutiveSkips] = result;
    return result;
  };

  return minWorkoutFrom(0, 0);
}
