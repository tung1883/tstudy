#include <stdlib.h>
#include <stdio.h>
#include <string.h>
#include <time.h>

int min(int a, int b) {
    if (a < b) return a;
    return b;
}

int min3(int a, int b, int c) {
    return min(min(a, b), c);
}

int minDistance(char* word1, char* word2) {
    int m = strlen(word1);
    int n = strlen(word2);

    int dp[m + 1][n + 1];

    for (int i = 0; i <= m; ++i) {
        dp[i][0] = i;
    }

    for (int j = 0; j <= n; ++j) {
        dp[0][j] = j;
    }

    for (int i = 1; i <= m; ++i) {
        for (int j = 1; j <= n; ++j) {
            if (word1[i - 1] == word2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                dp[i][j] = 1 + min3(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
            }
        }
    }

    return dp[m][n];
}

/* ---------- test harness ---------- */

static void expect_int(const char* name, int got, int expected) {
    printf("[%s] -> got=%d, expected=%d -> %s\n", name, got, expected, got == expected ? "PASS" : "FAIL");
}

/* ---------- benchmark ---------- */

/* included down here because windows.h defines macros named min and max, used above */
#ifdef _WIN32
#include <windows.h>
#include <psapi.h>
#endif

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
    /* longest words allowed (fixed pseudo-random letters a..d) */
    static char word1[501], word2[501];
    unsigned x = 1;
    for (int i = 0; i < 1000; ++i) {
        x = x * 1103515245u + 12345u;
        (i < 500 ? word1 : word2)[i % 500] = (char)('a' + (x >> 16) % 4);
    }

    int iterations = 100;
    size_t before = current_working_set_bytes();
    double start = high_res_ms();
    int result = 0;
    for (int k = 0; k < iterations; ++k) {
        result = minDistance(word1, word2);
    }
    double elapsed_ms = (high_res_ms() - start) / iterations;
    size_t after = current_working_set_bytes();

    printf("\n[benchmark] lengths 500 and 500, result=%d, avg over %d calls, elapsed=%.5f ms\n",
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
    expect_int("example 1", minDistance("horse", "ros"), 3);
    expect_int("example 2", minDistance("intention", "execution"), 5);
    expect_int("both empty", minDistance("", ""), 0);
    expect_int("first empty", minDistance("", "abc"), 3);
    expect_int("second empty", minDistance("abc", ""), 3);
    expect_int("equal", minDistance("same", "same"), 0);
    expect_int("one replace", minDistance("cat", "cut"), 1);
    expect_int("one insert", minDistance("cat", "cart"), 1);
    expect_int("shifted", minDistance("abcdef", "bcdefa"), 2);
    expect_int("nothing in common", minDistance("abc", "xyz"), 3);

    benchmark();

    return 0;
}
