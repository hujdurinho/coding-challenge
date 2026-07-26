import { gymTime } from '../src/gymTime';

describe('gymTime', () => {
  it.each([
    {
      description: 'Example 1',
      daysCount: 7,
      maxSkipDays: 2,
      workoutMinutes: [10, 15, 8, 12, 18, 20, 25],
      expected: 26,
    },
    {
      description: 'Example 2',
      daysCount: 5,
      maxSkipDays: 1,
      workoutMinutes: [10, 12, 14, 13, 9],
      expected: 25,
    },
    {
      description: 'No days skipped',
      daysCount: 3,
      maxSkipDays: 0,
      workoutMinutes: [10, 20, 30],
      expected: 60,
    },
    {
      description: 'Skip all possible',
      daysCount: 5,
      maxSkipDays: 5,
      workoutMinutes: [10, 20, 30, 40, 50],
      expected: 0,
    },
    {
      description: 'N = 0 (empty schedule)',
      daysCount: 0,
      maxSkipDays: 2,
      workoutMinutes: [],
      expected: 0,
    },
    {
      description: 'Single day schedule (N = 1, K = 0)',
      daysCount: 1,
      maxSkipDays: 0,
      workoutMinutes: [15],
      expected: 15,
    },
    {
      description: 'Single day schedule (N = 1, K = 1)',
      daysCount: 1,
      maxSkipDays: 1,
      workoutMinutes: [15],
      expected: 0,
    },
    {
      description: 'K greater than N',
      daysCount: 3,
      maxSkipDays: 5,
      workoutMinutes: [10, 20, 30],
      expected: 0,
    },
  ])(
    '$description',
    ({ daysCount, maxSkipDays, workoutMinutes, expected }) => {
      expect(gymTime(daysCount, maxSkipDays, workoutMinutes)).toBe(expected);
    }
  );
});
