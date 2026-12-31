#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#ifdef _WIN32
#include <windows.h>
#include <psapi.h>
#endif

int search(int* nums, int numsSize, int target) {
    int left = 0;
    int right = numsSize - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (nums[mid] == target) return mid;

        if (nums[left] <= nums[mid]) {
            if (nums[left] <= target && target < nums[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } 

        if (nums[mid] < nums[right]) {
            if (nums[mid] < target && target <= nums[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }

    return -1;
}

/* ---------- test harness ---------- */

/* INTS(1, 2, 3) passes an array and its length as two arguments */
#define INTS(...) (int[]){__VA_ARGS__}, (int)(sizeof((int[]){__VA_ARGS__}) / sizeof(int))

static void expect_int(const char* name, int got, int expected) {
    printf("[%s] -> got=%d, expected=%d -> %s\n", name, got, expected, got == expected ? "PASS" : "FAIL");
}

/* tries every rotation of 0, 2, 4, ... with every present and absent target */
static void test_all_rotations(int max_n) {
    int cases = 0, wrong = 0;
    for (int n = 1; n <= max_n; ++n) {
        int nums[32];
        for (int rot = 0; rot < n; ++rot) {
            for (int i = 0; i < n; ++i) nums[i] = 2 * ((i + rot) % n);
            for (int target = -1; target <= 2 * n; ++target) {
                int expected = -1;
                for (int i = 0; i < n; ++i) if (nums[i] == target) expected = i;
                ++cases;
                if (search(nums, n, target) != expected) ++wrong;
            }
        }
    }
    printf("(%d cases) ", cases);
    expect_int("every rotation, wrong answers", wrong, 0);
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
    /* largest array, target missing */
    static int nums[5000];
    for (int i = 0; i < 5000; ++i) nums[i] = 2 * ((i + 1700) % 5000);

    int iterations = 1000000;
    size_t before = current_working_set_bytes();
    double start = high_res_ms();
    int result = 0;
    for (int k = 0; k < iterations; ++k) {
        result = search(nums, 5000, 4001);
    }
    double elapsed_ms = (high_res_ms() - start) / iterations;
    size_t after = current_working_set_bytes();

    printf("\n[benchmark] n=5000, target missing, result=%d, avg over %d calls, elapsed=%.5f ms\n",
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
    expect_int("example 1", search(INTS(4, 5, 6, 7, 0, 1, 2), 0), 4);
    expect_int("example 2 - not found", search(INTS(4, 5, 6, 7, 0, 1, 2), 3), -1);
    expect_int("example 3", search(INTS(1), 0), -1);
    expect_int("single, found", search(INTS(1), 1), 0);
    expect_int("two elements", search(INTS(3, 1), 1), 1);
    expect_int("not rotated", search(INTS(1, 2, 3, 4, 5), 4), 3);
    test_all_rotations(12);

    benchmark();

    return 0;
}
