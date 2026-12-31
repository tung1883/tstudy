#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#ifdef _WIN32
#include <windows.h>
#include <psapi.h>
#endif

void reverse(int* nums, int left, int right) {
    while (left < right) {
        int temp = nums[left];
        nums[left] = nums[right];
        nums[right] = temp;
        ++left; 
        --right;
    }
}

void nextPermutation(int* nums, int numsSize) {
    // the main idea:
    // find the right-most index i where nums[i]  < nums[i+1]
    // then, find the right-most index j > i where nums[j] > nums[i]
    // swap i and j, then reverse everything after i
    
    if (numsSize == 0) return;
    int i = numsSize - 2;
    
    while (i >= 0 && nums[i] >= nums[i + 1]) {
        --i;
    }

    // no i found, reverse everything
    if (i < 0) {
        reverse(nums, 0, numsSize - 1);
        return;
    }

    // find j and swap
    int j = numsSize - 1;
    while (nums[j] <= nums[i]) { --j; }
    int temp = nums[i];
    nums[i] = nums[j];
    nums[j] = temp;

    // reverse everything after i
    reverse(nums, i + 1, numsSize - 1);
}

/* ---------- test harness ---------- */

/* INTS(1, 2, 3) passes an array and its length as two arguments */
#define INTS(...) (int[]){__VA_ARGS__}, (int)(sizeof((int[]){__VA_ARGS__}) / sizeof(int))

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

static void run_test(const char* name, int* nums, int n, int* expected, int expected_n) {
    nextPermutation(nums, n); /* in place */
    expect_ints(name, nums, n, expected, expected_n);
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

static void reset_nums(int* nums) {
    for (int i = 0; i < 100; ++i) nums[i] = 100 - i;
}

static void benchmark(void) {
    /* descending: scans everything, then reverses everything */
    static int nums[100];

    int iterations = 100000;
    size_t before = current_working_set_bytes();
    double total_ms = 0;
    int result = 0;
    for (int k = 0; k < iterations; ++k) {
        reset_nums(nums); /* restore the input, not timed */
        double start = high_res_ms();
        result = (nextPermutation(nums, 100), nums[0]);
        total_ms += high_res_ms() - start;
    }
    double elapsed_ms = total_ms / iterations;
    size_t after = current_working_set_bytes();

    printf("\n[benchmark] n=100, descending, result=%d, avg over %d calls, elapsed=%.5f ms\n",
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
    run_test("example 1", INTS(1, 2, 3), INTS(1, 3, 2));
    run_test("example 2 - last wraps to first", INTS(3, 2, 1), INTS(1, 2, 3));
    run_test("example 3 - duplicates", INTS(1, 1, 5), INTS(1, 5, 1));
    run_test("single", INTS(1), INTS(1));
    run_test("pivot at the start", INTS(1, 3, 2), INTS(2, 1, 3));
    run_test("later value equal to pivot", INTS(2, 3, 2), INTS(3, 2, 2));
    run_test("pivot in the middle", INTS(1, 5, 8, 4, 7, 6, 5, 3, 1), INTS(1, 5, 8, 5, 1, 3, 4, 6, 7));
    run_test("duplicates after pivot", INTS(2, 3, 1, 3, 3), INTS(2, 3, 3, 1, 3));
    run_test("all the same", INTS(2, 2, 2), INTS(2, 2, 2));

    benchmark();

    return 0;
}
