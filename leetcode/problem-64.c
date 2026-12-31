#include <stdlib.h>
#include <stdio.h>
#include <limits.h>
#include <stdint.h>
#include <time.h>
#ifdef _WIN32
#include <windows.h>
#include <psapi.h>
#endif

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

/* ---------- test harness ---------- */

/* INTS(1, 2, 3) passes an array and its length as two arguments */
#define INTS(...) (int[]){__VA_ARGS__}, (int)(sizeof((int[]){__VA_ARGS__}) / sizeof(int))

static void expect_int(const char* name, int got, int expected) {
    printf("[%s] -> got=%d, expected=%d -> %s\n", name, got, expected, got == expected ? "PASS" : "FAIL");
}

#define MAX_CELLS 256

/* cells are given row by row; the solution takes an array of row pointers */
static void run_test(const char* name, int* cells, int count, int rows, int cols, int expected) {
    int* grid[MAX_CELLS];
    int col_sizes[MAX_CELLS];
    if (count != rows * cols) { printf("bad test \"%s\": %d cells for %d x %d\n", name, count, rows, cols); exit(2); }
    for (int r = 0; r < rows; ++r) {
        grid[r] = cells + r * cols;
        col_sizes[r] = cols;
    }
    expect_int(name, minPathSum(grid, rows, col_sizes), expected);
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
    /* largest grid (fixed pseudo-random costs 0..200) */
    static int cells[40000];
    static int* grid[200];
    int cols = 200;
    unsigned x = 1;
    for (int i = 0; i < 40000; ++i) {
        x = x * 1103515245u + 12345u;
        cells[i] = (int)((x >> 16) % 201);
    }
    for (int r = 0; r < 200; ++r) grid[r] = cells + r * cols;

    int iterations = 500;
    size_t before = current_working_set_bytes();
    double start = high_res_ms();
    int result = 0;
    for (int k = 0; k < iterations; ++k) {
        result = minPathSum(grid, 200, &cols);
    }
    double elapsed_ms = (high_res_ms() - start) / iterations;
    size_t after = current_working_set_bytes();

    printf("\n[benchmark] 200 x 200, result=%d, avg over %d calls, elapsed=%.5f ms\n",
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
    run_test("example 1", INTS(1,3,1, 1,5,1, 4,2,1), 3, 3, 7);
    run_test("example 2", INTS(1,2,3, 4,5,6), 2, 3, 12);
    run_test("single cell", INTS(5), 1, 1, 5);
    run_test("single row", INTS(1,2,3), 1, 3, 6);
    run_test("single column", INTS(1, 2, 3), 3, 1, 6);
    run_test("zeros", INTS(0,0, 0,0), 2, 2, 0);
    run_test("cheap first step is a trap", INTS(1,1,9, 2,9,9, 1,1,1), 3, 3, 6);

    benchmark();

    return 0;
}
