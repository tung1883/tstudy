#include <stdlib.h>
#include <stdio.h>
#include <limits.h>

uint32_t dp[40000]; 
// for row i, col j: dp[i * n + j]  with n = total cols
// from index p to (i, j): j = p % n, i = (p - j) / n

int minPathSum(int** grid, int m, int* n1) {
    int n = *n1;
    dp[m * n - 1] = grid[m - 1][n - 1];

    for (int i = m * n - 2; i >= 0; --i) {
        int y = i % n;
        int x = (i - y) / n;
        dp[i] = grid[x][y];
        
        int right = INT_MAX;
        int left = INT_MAX;

        if (y != n - 1) right = dp[i + 1];
        if (x != m - 1) left = dp[i + n];

        if (right < left) dp[i] += right;
        else dp[i] += left;
    }

    return dp[0];
}

int main() {

}
