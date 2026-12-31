#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#ifdef _WIN32
#include <windows.h>
#include <psapi.h>
#endif

int* searchRange(int* nums, int numsSize, int target, int* returnSize) {
    *returnSize = 2;
    int left = 0;
    int right = numsSize - 1;
    int *res = (int*) malloc(sizeof(int) * 2);
    res[0] = -1;
    res[1] = -1;

    // find the left boundary
    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (nums[mid] >= target) {
            if (nums[mid] == target) res[0] = mid;
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    if (res[0]== -1) return res;

    left = 0;
    right = numsSize - 1;

    // find the right boundary
    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (nums[mid] <= target) {
            if (nums[mid] == target) res[1] = mid;
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return res;
}

/* ---------- test harness ---------- */

/* INTS(1, 2, 3) passes an array and its length as two arguments */
#define INTS(...) (int[]){__VA_ARGS__}, (int)(sizeof((int[]){__VA_ARGS__}) / sizeof(int))
#define NO_INTS (int[]){0}, 0

static void print_ints(const int* a, int n) {
    printf("[");
    for (int i = 0; i < n; ++i) printf(i ? ",%d" : "%d", a[i]);
    printf("]");
}

static void expect_ints(const char* name, const int* got, int got_n, const int* expected, int expected_n) {
    int pass = got_n == expected_n;
    for (int i = 0; pass && i < got_n; ++i) pass = got[i] == expected[i];
    printf("[%s] -> got=", name);
    print_ints(got, got_n);
    printf(", expected=");
    print_ints(expected, expected_n);
    printf(" -> %s\n", pass ? "PASS" : "FAIL");
}

static void run_test(const char* name, int* nums, int n, int target, int first, int last) {
    int size = 0;
    int* got = searchRange(nums, n, target, &size);
    expect_ints(name, got, size, INTS(first, last));
    free(got);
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

static int nums[100000];

/* frees the returned array; result is the last position */
static int bench_call(void) {
    int size = 0;
    int* got = searchRange(nums, 100000, 7, &size);
    int last = got[1];
    free(got);
    return last;
}

static void benchmark(void) {
    /* every element is the target */
    for (int i = 0; i < 100000; ++i) nums[i] = 7;

    int iterations = 1000000;
    size_t before = current_working_set_bytes();
    double start = high_res_ms();
    int result = 0;
    for (int k = 0; k < iterations; ++k) {
        result = bench_call();
    }
    double elapsed_ms = (high_res_ms() - start) / iterations;
    size_t after = current_working_set_bytes();

    printf("\n[benchmark] n=100000, all equal to target, result=%d, avg over %d calls, elapsed=%.5f ms\n",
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
    run_test("example 1", INTS(5, 7, 7, 8, 8, 10), 8, 3, 4);
    run_test("example 2 - not found", INTS(5, 7, 7, 8, 8, 10), 6, -1, -1);
    run_test("example 3 - empty", NO_INTS, 0, -1, -1);
    run_test("single, found", INTS(1), 1, 0, 0);
    run_test("whole array", INTS(2, 2, 2, 2), 2, 0, 3);
    run_test("two equal", INTS(2, 2), 2, 0, 1);
    run_test("at the start", INTS(1, 1, 2, 3), 1, 0, 1);
    run_test("at the end", INTS(1, 2, 3, 3), 3, 2, 3);
    run_test("bigger than all", INTS(1, 2, 3), 9, -1, -1);

    benchmark();

    return 0;
}
