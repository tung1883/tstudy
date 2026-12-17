#include <stdlib.h>
#include <stdio.h>

int dp[10000]; 
// for row i, col j: dp[i * n + j]  with n = total cols
// from index p to (i, j): j = p % n, i = (p - j) / n

int uniquePaths(int m, int n) {
    dp[m * n - 1] = 1;

    for (int p = m * n - 2; p >= 0; --p) {
        dp[p] = 0;
        i
        if (p % n != n - 1) dp[p] += dp[p + 1];
        if (p < (m - 1) * n) dp[p] += dp[p + n];
        
    }


    return dp[0];
}

int main() {

}
