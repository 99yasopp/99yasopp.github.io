/** Number of monotone paths (right and down only) through an n×n grid. */
export function countPaths(n: number, blocked: ReadonlySet<number>): number {
  const dp = new Array<number>(n * n).fill(0);
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const i = r * n + c;
      if (blocked.has(i)) {
        dp[i] = 0;
        continue;
      }
      if (r === 0 && c === 0) {
        dp[i] = 1;
        continue;
      }
      dp[i] = (r > 0 ? dp[i - n] : 0) + (c > 0 ? dp[i - 1] : 0);
    }
  }
  return dp[n * n - 1];
}
