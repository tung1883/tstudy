#include <stdlib.h>
#include <stdio.h>

uint32_t dp[10000]; 
// for row i, col j: dp[i * n + j]  with n = total cols
// from index p to (i, j): j = p % n, i = (p - j) / n

int uniquePathsWithObstacles(int** grid, int m, int* n1) {
    int n = *n1;

    if (grid[m - 1][n - 1] == 1) return 0;
    dp[m * n - 1] = 1;

    for (int i = m * n - 2; i >= 0; --i) {
        dp[i] = 0;
        
        int y = i % n;
        int x = (i - y) / n;
            
        if (grid[x][y] == 1) continue;
        if (y != n - 1) dp[i] += dp[i + 1];
        if (x != m - 1) dp[i] += dp[i + n];
    }

    return dp[0];
}

int main() {

}
