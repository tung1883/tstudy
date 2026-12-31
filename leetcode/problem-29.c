#include <stdint.h>
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#ifdef _WIN32
#include <windows.h>
#include <psapi.h>
#endif

int divide(int dividend, int divisor) {
    if (dividend == INT_MIN && divisor == -1) return INT_MAX;
    int sign = (dividend < 0) ^ (divisor < 0) ? -1 : 1;

    uint32_t dd = (dividend < 0) ? 0u - (uint32_t) dividend : (uint32_t) dividend;
    uint32_t ds = (divisor < 0) ? 0u - (uint32_t) divisor : (uint32_t) divisor;
    uint32_t res = 0;

    for (int i = 31; i >= 0; --i) {
        if ((dd >> i) >= ds) {
            dd -= ds << i;
            res |= 1u << i;
        }
    }

    return (sign < 0) ? -(int64_t) res : res;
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
    /* largest quotient */

    int iterations = 3000000;
    size_t before = current_working_set_bytes();
    double start = high_res_ms();
    int result = 0;
    for (int k = 0; k < iterations; ++k) {
        result = divide(INT_MIN, 1);
    }
    double elapsed_ms = (high_res_ms() - start) / iterations;
    size_t after = current_working_set_bytes();

    printf("\n[benchmark] INT_MIN / 1, result=%d, avg over %d calls, elapsed=%.5f ms\n",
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
    expect_int("example 1", divide(10, 3), 3);
    expect_int("example 2 - truncates toward zero", divide(7, -3), -2);
    expect_int("both negative", divide(-7, -3), 2);
    expect_int("zero dividend", divide(0, 5), 0);
    expect_int("divisor larger", divide(3, 10), 0);
    expect_int("INT_MIN / -1 overflows, clamp", divide(INT_MIN, -1), INT_MAX);
    expect_int("INT_MIN / 1", divide(INT_MIN, 1), INT_MIN);
    expect_int("INT_MIN / 2", divide(INT_MIN, 2), -1073741824);
    expect_int("INT_MIN / INT_MIN", divide(INT_MIN, INT_MIN), 1);
    expect_int("INT_MAX / INT_MIN", divide(INT_MAX, INT_MIN), 0);
    expect_int("INT_MAX / 1", divide(INT_MAX, 1), INT_MAX);

    benchmark();

    return 0;
}
