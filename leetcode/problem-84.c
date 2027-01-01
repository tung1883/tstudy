#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>
#include <time.h>
#ifdef _WIN32
#include <windows.h>
#include <psapi.h>
#endif

/*
 * Key notes:
 * - TODO
 */

/*
 * Problem 84: Largest Rectangle in Histogram
 * https://leetcode.com/problems/largest-rectangle-in-histogram/
 *
 * Input:
 *   heights     - bar heights, each bar has width 1, 0 <= heights[i] <= 10^4
 *
 * Output:
 *   Area of the largest rectangle that fits inside the histogram.
 *
 * Examples:
 *   heights = [2,1,5,6,2,3] -> 10  (bars 5 and 6: height 5, width 2)
 *   heights = [2,4]         -> 4
 */
int largestRectangleArea(int* heights, int heightsSize) {  
    static int start[10001];
    static int height[10001];

    int top = 0;
    int max = 0;

    for (int i = 0; i < heightsSize; ++i) {
        int startIdx = i;

        while (top > 0 && heights[i] < height[top - 1]) {
            --top;
            int rect = height[top] * (i - start[top]);
            if (rect > max) max = rect;
            startIdx = start[top];
        } 

        if (top == 0 || height[top - 1] != heights[i]){
            start[top] = startIdx;
            height[top++] = heights[i];
        }
    }

    while (top > 0) {
        int rect = height[top - 1] * (heightsSize - start[top - 1]);
        if (rect > max) max = rect;
        --top;
    }

    return max;
}

/* ---------- test harness ---------- */

typedef struct {
    const char* name;
    int size;
    int heights[16];
    int expected;
} TestCase;

static void run_test(TestCase tc) {
    int got = largestRectangleArea(tc.heights, tc.size);
    printf("[%s] -> got=%d, expected=%d -> %s\n", tc.name, got, tc.expected, got == tc.expected ? "PASS" : "FAIL");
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
    /* stops early after about a second, so a slow version does not run for minutes */
    int max_iterations = 200;
    /* largest input: rises from 0 to 999 again and again */
    int n = 100000;
    int* heights = malloc(n * sizeof(int));
    for (int i = 0; i < n; ++i) heights[i] = i % 1000;

    size_t before = current_working_set_bytes();
    double start = high_res_ms();
    int result = 0;
    int iterations = 0;
    while (iterations < max_iterations && high_res_ms() - start < 1000) {
        result = largestRectangleArea(heights, n);
        ++iterations;
    }
    double end = high_res_ms();
    size_t after = current_working_set_bytes();

    double elapsed_ms = (end - start) / iterations;
    printf("\n[benchmark] n=%d, result=%d (should be 250000), avg over %d calls, elapsed=%.5f ms\n",
           n, result, iterations, elapsed_ms);
#ifdef _WIN32
    double delta_kb = (after >= before) ? (after - before) / 1024.0 : 0.0;
    printf("Working set delta (largestRectangleArea calls only): %.2f KB\n", delta_kb);
    printf("Process working set (whole program, for reference): %.2f MB\n", after / (1024.0 * 1024.0));
#else
    printf("Memory benchmark only implemented for Windows in this file.\n");
#endif
    free(heights);
}

int main(void) {
    run_test((TestCase){"example 1", 6, {2, 1, 5, 6, 2, 3}, 10});
    run_test((TestCase){"example 2", 2, {2, 4}, 4});
    run_test((TestCase){"single bar", 1, {7}, 7});
    run_test((TestCase){"single empty bar", 1, {0}, 0});
    run_test((TestCase){"all the same", 4, {3, 3, 3, 3}, 12});
    run_test((TestCase){"rising", 5, {1, 2, 3, 4, 5}, 9});
    run_test((TestCase){"falling", 5, {5, 4, 3, 2, 1}, 9});
    run_test((TestCase){"low bar spans everything", 3, {2, 1, 2}, 3});
    run_test((TestCase){"split by an empty bar", 6, {4, 2, 0, 3, 2, 5}, 6});
    run_test((TestCase){"one tall bar wins", 5, {1, 1, 9, 1, 1}, 9});
    run_test((TestCase){"equal bars around a taller one", 5, {1, 4, 6, 4, 1}, 12});

    benchmark();

    return 0;
}
