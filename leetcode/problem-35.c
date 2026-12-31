#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <time.h>
#ifdef _WIN32
#include <windows.h>
#include <psapi.h>
#endif

int searchInsert(int* nums, int numsSize, int target) {
    int mid = numsSize / 2;
    
    while (true) {
        if (nums[mid] == target) return mid;
        else if (nums[mid] > target) {
            // if not found
            if (mid == 0 || nums[mid - 1] < target) {
                return mid;
            }

            --mid;
        } else {
            // if not found
            if (mid == numsSize - 1 || nums[mid + 1] > target) {
                return mid + 1;
            }

            ++mid;
        }
    }
}

/* ---------- test harness ---------- */

/* INTS(1, 2, 3) passes an array and its length as two arguments */
#define INTS(...) (int[]){__VA_ARGS__}, (int)(sizeof((int[]){__VA_ARGS__}) / sizeof(int))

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
    /* target smaller than everything: furthest from the middle */
    static int nums[10000];
    for (int i = 0; i < 10000; ++i) nums[i] = i;

    int iterations = 10000;
    size_t before = current_working_set_bytes();
    double start = high_res_ms();
    int result = 0;
    for (int k = 0; k < iterations; ++k) {
        result = searchInsert(nums, 10000, -1);
    }
    double elapsed_ms = (high_res_ms() - start) / iterations;
    size_t after = current_working_set_bytes();

    printf("\n[benchmark] n=10000, target=-1, result=%d, avg over %d calls, elapsed=%.5f ms\n",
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
    expect_int("example 1", searchInsert(INTS(1, 3, 5, 6), 5), 2);
    expect_int("example 2 - insert in the middle", searchInsert(INTS(1, 3, 5, 6), 2), 1);
    expect_int("example 3 - insert at the end", searchInsert(INTS(1, 3, 5, 6), 7), 4);
    expect_int("insert at the start", searchInsert(INTS(1, 3, 5, 6), 0), 0);
    expect_int("single, found", searchInsert(INTS(1), 1), 0);
    expect_int("single, before", searchInsert(INTS(1), 0), 0);
    expect_int("single, after", searchInsert(INTS(1), 2), 1);
    expect_int("last element", searchInsert(INTS(1, 3, 5, 6), 6), 3);
    expect_int("insert right of the middle", searchInsert(INTS(1, 3, 5, 7, 9), 8), 4);

    benchmark();

    return 0;
}
