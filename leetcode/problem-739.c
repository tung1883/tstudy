#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>
#ifdef _WIN32
#include <windows.h>
#include <psapi.h>
#endif

int* dailyTemperatures(int* temperatures, int temperaturesSize, int* returnSize) {
    int* res = (int*) malloc(sizeof(int) * temperaturesSize);
    *returnSize = temperaturesSize;
    res[temperaturesSize - 1] = 0;

    for (int i = temperaturesSize - 2; i >= 0; --i) {
        int j = i + 1;

        while (temperatures[i] >= temperatures[j]) {
            if (res[j] == 0) {
                res[i] = 0;
                break;
            }

            j = j + res[j];
        }


        res[i] = (temperatures[i] >= temperatures[j]) ? 0 : j - i;
    }

    return res;
}

/* ---------- test harness ---------- */

typedef struct {
    const char* name;
    int size;
    int temps[16];
    int expected[16];
} TestCase;

static void print_ints(const int* a, int n) {
    printf("[");
    for (int i = 0; i < n; ++i) printf(i ? ",%d" : "%d", a[i]);
    printf("]");
}

static void run_test(TestCase tc) {
    int returnSize = -1;
    int* got = dailyTemperatures(tc.temps, tc.size, &returnSize);
    int pass = returnSize == tc.size && memcmp(got, tc.expected, tc.size * sizeof(int)) == 0;

    printf("[%s] -> got=", tc.name);
    print_ints(got, tc.size);
    printf(", expected=");
    print_ints(tc.expected, tc.size);
    if (returnSize != tc.size) printf(", returnSize=%d (should be %d)", returnSize, tc.size);
    printf(" -> %s\n", pass ? "PASS" : "FAIL");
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

static void benchmark(void) {
    int iterations = 200;
    /* largest input; falls from 100 to 30 again and again, so most days wait a long time */
    int n = 100000;
    int* temps = malloc(n * sizeof(int));
    for (int i = 0; i < n; ++i) temps[i] = 100 - i % 71;

    size_t before = current_working_set_bytes();
    double start = high_res_ms();
    int result = 0;
    for (int k = 0; k < iterations; ++k) {
        int returnSize;
        int* res = dailyTemperatures(temps, n, &returnSize);
        result = res[1];
        free(res);
    }
    double end = high_res_ms();
    size_t after = current_working_set_bytes();

    double elapsed_ms = (end - start) / iterations;
    printf("\n[benchmark] n=%d, res[1]=%d (should be 70), avg over %d calls, elapsed=%.5f ms\n",
           n, result, iterations, elapsed_ms);
#ifdef _WIN32
    double delta_kb = (after >= before) ? (after - before) / 1024.0 : 0.0;
    printf("Working set delta (dailyTemperatures calls only): %.2f KB\n", delta_kb);
    printf("Process working set (whole program, for reference): %.2f MB\n", after / (1024.0 * 1024.0));
#else
    printf("Memory benchmark only implemented for Windows in this file.\n");
#endif
    free(temps);
}

int main(void) {
    run_test((TestCase){"example 1", 8, {73, 74, 75, 71, 69, 72, 76, 73}, {1, 1, 4, 2, 1, 1, 0, 0}});
    run_test((TestCase){"example 2", 4, {30, 40, 50, 60}, {1, 1, 1, 0}});
    run_test((TestCase){"example 3", 3, {30, 60, 90}, {1, 1, 0}});
    run_test((TestCase){"single day", 1, {50}, {0}});
    run_test((TestCase){"falling", 3, {90, 80, 70}, {0, 0, 0}});
    run_test((TestCase){"equal is not warmer", 4, {70, 70, 70, 71}, {3, 2, 1, 0}});
    run_test((TestCase){"equal, never warmer", 2, {70, 70}, {0, 0}});
    run_test((TestCase){"long wait", 6, {80, 30, 31, 32, 79, 81}, {5, 1, 1, 1, 1, 0}});
    run_test((TestCase){"one hot day, never beaten", 5, {100, 30, 40, 30, 99}, {0, 1, 2, 1, 0}});

    benchmark();

    return 0;
}

/*Example 1:

Input: temperatures = [73,74,75,71,69,72,76,73]
Output: [1,1,4,2,1,1,0,0]

start from i = len - 1 = 7 --> res[7] = 0, maxTemp = 73
i = 6, temp[i] > temp[i + 1] && temp[i + 1] = 0 --> res[i] = 0
i = 5, temp[i] < temp[i + 1] --> res[i] = 1
i = 4  --> temp[i] = 1
i = 3   --> j = i + 1 --> temp[i] > temp[j] --> j = j + res[j] = 5 
        --> temp[i] < temp[j] --> res[i] = j - i
i = 2   --> j = i + 1 --> temp[i] > temp[j] --> j = j + res[j] = 5
        --> temp[i] > temp[j]   --> j = j + res[j] = 5 + 1 = 6
        --> temp[i] < temp[j]   --> res[i] = j - i = 6 - 2 = 4



Example 2:

Input: temperatures = [30,40,50,60]
Output: [1,1,1,0]

Example 3:

Input: temperatures = [30,60,90]
Output: [1,1,0]


*/
