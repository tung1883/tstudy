#include <stdlib.h>
#include <stdio.h>
#include <time.h>
#ifdef _WIN32
#include <windows.h>
#include <psapi.h>
#endif

int divide(int *nums, int numsSize, int left, int right) {
    if (left == right) return nums[left];

    int mid = left + (right - left) / 2;
    
    // get left max
    int leftMax = divide(nums, numsSize, left, mid);

    // get right max
    int rightMax = divide(nums, numsSize, mid + 1, right);

    // if get crossmax
    int crossMax = nums[mid];
    int curMax = 0;
    int sum = 0;

    for (int i = mid - 1; i >= left; --i) {
        sum += nums[i];

        if (sum > curMax) curMax = sum;
    }

    if (curMax > 0) crossMax += curMax;

    curMax = 0;
    sum = 0;

    for (int i = mid + 1; i <= right; ++i) {
        sum += nums[i];

        if (sum > curMax) curMax = sum;
    }

    if (curMax > 0) crossMax += curMax;

    int res = (leftMax > rightMax) ? leftMax : rightMax;
    if (res < crossMax) return crossMax;
    return res;
}

// divide and conquer approach for problem 53
int maxSubArray(int* nums, int numsSize) {
    return divide(nums, numsSize, 0, numsSize - 1);   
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
    /* largest array, mixed signs (fixed pseudo-random values) */
    static int nums[100000];
    unsigned x = 1;
    for (int i = 0; i < 100000; ++i) {
        x = x * 1103515245u + 12345u;
        nums[i] = (int)((x >> 16) % 20001) - 10000;
    }

    int iterations = 100;
    size_t before = current_working_set_bytes();
    double start = high_res_ms();
    int result = 0;
    for (int k = 0; k < iterations; ++k) {
        result = maxSubArray(nums, 100000);
    }
    double elapsed_ms = (high_res_ms() - start) / iterations;
    size_t after = current_working_set_bytes();

    printf("\n[benchmark] n=100000, values -10000..10000, result=%d, avg over %d calls, elapsed=%.5f ms\n",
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
    expect_int("example 1", maxSubArray(INTS(-2, 1, -3, 4, -1, 2, 1, -5, 4)), 6);
    expect_int("example 2 - single", maxSubArray(INTS(1)), 1);
    expect_int("example 3", maxSubArray(INTS(5, 4, -1, 7, 8)), 23);
    expect_int("all negative", maxSubArray(INTS(-3, -1, -2)), -1);
    expect_int("best at the start", maxSubArray(INTS(8, -19, 5)), 8);
    expect_int("best at the end", maxSubArray(INTS(1, -5, 3, 4)), 7);
    expect_int("zeros", maxSubArray(INTS(-1, 0, -2)), 0);

    benchmark();

    return 0;
}
