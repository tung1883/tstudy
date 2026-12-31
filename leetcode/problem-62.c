#include <stdlib.h>
#include <stdio.h>
#include <time.h>
#ifdef _WIN32
#include <windows.h>
#include <psapi.h>
#endif

int dp[10000]; 
// for row i, col j: dp[i * n + j]  with n = total cols
// from index p to (i, j): j = p % n, i = (p - j) / n

int uniquePaths(int m, int n) {
    dp[m * n - 1] = 1;

    for (int p = m * n - 2; p >= 0; --p) {
        dp[p] = 0;
        if (p % n != n - 1) dp[p] += dp[p + 1];
        if (p < (m - 1) * n) dp[p] += dp[p + n];
        
    }


    return dp[0];
}

/* ---------- test harness ---------- */

static void expect_int(const char* name, int got, int expected) {
    printf("[%s] -> got=%d, expected=%d -> %s\n", name, got, expected, got == expected ? "PASS" : "FAIL");
}

/* ---------- benchmark ---------- */

static size_t current_working_set_bytes(void) {
#ifdef _WIN32
    PROCESS_MEMORY_COUNTERS pmc;
    if (GetProcessMemoryInfo(GetCurrentProcess(), &pmc, sizeof(pmc))) {
        return pmc.WorkingSetSize;
    }
    return 0;
#else
    return 0;
#endif
}

/*
 * clock() only has ~1ms resolution on Windows, which is too coarse for a
 * call that itself takes a fraction of a millisecond. QueryPerformanceCounter
 * gives sub-microsecond resolution, so it actually resolves real differences.
 */
static double high_res_ms(void) {
#ifdef _WIN32
    static LARGE_INTEGER frequency = {0};
    if (frequency.QuadPart == 0) {
        QueryPerformanceFrequency(&frequency);
    }
    LARGE_INTEGER now;
    QueryPerformanceCounter(&now);
    return (double)now.QuadPart * 1000.0 / (double)frequency.QuadPart;
#else
    return 1000.0 * clock() / CLOCKS_PER_SEC;
#endif
}

static void benchmark(void) {
    /* largest 100-row grid whose answer stays under the 2 * 10^9 LeetCode guarantees */

    int iterations = 50000;
    size_t before = current_working_set_bytes();
    double start = high_res_ms();
    int result = 0;
    for (int k = 0; k < iterations; ++k) {
        result = uniquePaths(100, 7);
    }
    double elapsed_ms = (high_res_ms() - start) / iterations;
    size_t after = current_working_set_bytes();

    printf("\n[benchmark] 100 x 7, result=%d, avg over %d calls, elapsed=%.5f ms\n",
           result, iterations, elapsed_ms);
#ifdef _WIN32
    double delta_kb = (after >= before) ? (after - before) / 1024.0 : 0.0;
    printf("Working set delta (solution calls only): %.2f KB\n", delta_kb);
    printf("Process working set (whole program, for reference): %.2f MB\n", after / (1024.0 * 1024.0));
#else
    printf("Memory benchmark only implemented for Windows in this file.\n");
#endif
}

int main(void) {
    expect_int("example 1", uniquePaths(3, 7), 28);
    expect_int("example 2", uniquePaths(3, 2), 3);
    expect_int("single cell", uniquePaths(1, 1), 1);
    expect_int("single row", uniquePaths(1, 100), 1);
    expect_int("single column", uniquePaths(100, 1), 1);
    expect_int("symmetric", uniquePaths(7, 3), 28);
    expect_int("square", uniquePaths(10, 10), 48620);

    benchmark();

    return 0;
}
