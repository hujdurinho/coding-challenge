# Gym Timing - Coding Challenge

This project provides a clean, modern TypeScript solution for the coding challenge. The algorithm computes the minimum workout minutes John must spend in the gym across $N$ days, given that he is allowed to skip at most $K$ consecutive days.

## Project Structure

- `src/gymTime.ts`: Core algorithm implemented using Top-Down Dynamic Programming with Memoization.
- `tests/gymTime.test.ts`: Declarative, table-driven Jest tests covering challenge examples and edge cases.
- `eslint.config.mjs`: Modern ESLint flat configuration for TypeScript code quality.
- `.nvmrc`: Pins the Node.js runtime version to `v24.18.0`.
- `.gitignore`: Standard rules ignoring `node_modules/`, `dist/`, logs, and OS/editor files.
- `package.json`, `tsconfig.json`, `jest.config.js`: Configuration files for Node.js, TypeScript, and Jest.

## Requirements

- **Node.js**: Pinned to **`v24.18.0`** (managed via Node Version Manager `nvm`).
- **npm**: v10+

## Setup & Execution

1. **Use the pinned Node version (`v24.18.0`):**
   ```bash
   nvm use
   ```
   *If Node `v24.18.0` is not yet installed on your system, install and use it via:*
   ```bash
   nvm install
   nvm use
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the test suite:**
   ```bash
   npm test
   ```

4. **Run the linter and type-checker:**
   ```bash
   npm run lint
   ```
   Runs ESLint and `tsc --noEmit` to verify code health and type safety.

## Implementation Details

The solution uses **Top-Down Dynamic Programming with Memoization**:

- **State Space**: `minWorkoutFrom(dayIndex, consecutiveSkips)`
  - `dayIndex`: Current scheduled day ($0$ to $N - 1$).
  - `consecutiveSkips`: Number of consecutive days skipped prior to `dayIndex` ($0$ to $K$).
- **Transitions**:
  - **Work out on day `dayIndex`**: Pay `workoutMinutes[dayIndex]` and reset consecutive skips to `0`.
  - **Skip day `dayIndex`**: Pay `0` minutes, but increment `consecutiveSkips` by `1` (only allowed if `consecutiveSkips < K`).
- **Complexity**:
  - **Time Complexity**: $\mathcal{O}(N \times K)$
  - **Space Complexity**: $\mathcal{O}(N \times K)$ for memoization table caching.
