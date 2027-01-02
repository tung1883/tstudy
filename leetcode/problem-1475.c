#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>
#include <limits.h>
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
 * Problem 1475: Final Prices With a Special Discount in a Shop
 * https://leetcode.com/problems/final-prices-with-a-special-discount-in-a-shop/
 *
 * Input:
 *   prices - 1 <= pricesSize <= 500, 1 <= prices[i] <= 1000
 *
 * Output:
 *   Item i gets a discount equal to prices[j], where j is the first index
 *   after i with prices[j] <= prices[i]. No such j means no discount.
 *   Return the final price of every item, in a malloced array, and set
 *   *returnSize to pricesSize.
 *
 * Examples:
 *   prices = [8,4,6,2,3]  -> [4,2,4,2,3]
 *   prices = [1,2,3,4,5]  -> [1,2,3,4,5]
 *   prices = [10,1,1,6]   -> [9,0,1,6]
 */
int* finalPrices(int* prices, int pricesSize, int* returnSize) {
    int stack[500];
    int top = 0;
    for (int i = 0; i < pricesSize; ++i) {
        while (top > 0 && prices[i] <= prices[stack[top - 1]]) {
            int idx = stack[--top];
            prices[idx] = prices[idx] - prices[i];
        }

        stack[top++] = i;
    }

    *returnSize = pricesSize;
    return prices;
}

/* ---------- test harness ---------- */

static int total = 0, passed = 0;

static void print_ints(const int* a, int n) {
    printf("[");
    for (int i = 0; i < n; ++i) printf(i ? ",%d" : "%d", a[i]);
    printf("]");
}

static void print_line(const char* label, const int* a, int n) {
    printf("        %-9s", label);
    print_ints(a, n);
    printf("\n");
}

typedef struct {
    const char* name;
    int size;
    int input[16];
    int expected[16];
} TestCase;

static void run_test(TestCase tc) {
    /* a copy, so the function may change or even return its input */
    int* input = malloc(tc.size * sizeof(int));
    memcpy(input, tc.input, tc.size * sizeof(int));
    int returnSize = -1;
    int* got = finalPrices(input, tc.size, &returnSize);
    int pass = got != NULL && returnSize == tc.size && memcmp(got, tc.expected, tc.size * sizeof(int)) == 0;

    ++total;
    passed += pass;
    printf("%s  %s\n", pass ? "PASS" : "FAIL", tc.name);

    if (!pass) {
        print_line("prices", tc.input, tc.size);
        print_line("expected", tc.expected, tc.size);
        if (got) print_line("got", got, tc.size); else printf("        got      NULL\n");
        if (returnSize != tc.size) printf("        returnSize is %d, should be %d\n", returnSize, tc.size);
        for (int i = 0; got && i < tc.size; ++i) {
            if (got[i] != tc.expected[i]) printf("        -> item %d (value %d): got %d, expected %d\n", i, tc.input[i], got[i], tc.expected[i]);
        }
        printf("\n");
    }
    if (got != input) free(input);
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

/* average time of one call for an input of size n, in ms; *result is a number that identifies the answer */
static double time_case(int n, long long* result) {
    int* source = malloc(n * sizeof(int));
    /* rising prices: nobody ever gets a discount */
    for (int i = 0; i < n; ++i) source[i] = i + 1;
    double total_ms = 0;
    int calls = 0;
    while (calls < 200 && total_ms < 300) {
        int* input = malloc(n * sizeof(int));
        memcpy(input, source, n * sizeof(int));
        int returnSize = 0;
        double start = high_res_ms();
        int* got = finalPrices(input, n, &returnSize);
        total_ms += high_res_ms() - start;
        ++calls;
        if (got) {
            long long hash = 0;
            for (int i = 0; i < n; ++i) hash = (hash * 31 + got[i] + 2000000000) % 1000000007;
            *result = hash;
        }
        if (got != input) free(input);
        free(got);
    }
    free(source);
    return total_ms / calls;
}

static void benchmark(void) {
    const int sizes[] = {5, 50, 500};
    const long long expected[] = {987625852, 928676500, 706159486};
    int count = sizeof(sizes) / sizeof(sizes[0]);
    size_t before = current_working_set_bytes();
    double previous = 0;

    printf("\n[benchmark]\n");
    for (int i = 0; i < count; ++i) {
        long long result = -1;
        double ms = time_case(sizes[i], &result);
        printf("  n=%-7d %11.5f ms   %s\n", sizes[i], ms, result == expected[i] ? "right answer" : "WRONG answer");
        /* guess the next time from the growth so far, so a slow version does not run for minutes */
        double next = previous > 0 ? ms * ms / previous : ms * 100;
        if (i + 1 < count && next > 5000) {
            printf("  n=%-7d skipped, it would take about %.0f s\n", sizes[i + 1], next / 1000);
            break;
        }
        previous = ms;
    }
    size_t after = current_working_set_bytes();
#ifdef _WIN32
    printf("Working set growth: %.0f KB (a missing free shows up here)\n", after >= before ? (after - before) / 1024.0 : 0.0);
#else
    (void)before; (void)after;
#endif
}

int main(void) {
    run_test((TestCase){"example 1", 5, {8, 4, 6, 2, 3}, {4, 2, 4, 2, 3}});
    run_test((TestCase){"example 2", 5, {1, 2, 3, 4, 5}, {1, 2, 3, 4, 5}});
    run_test((TestCase){"example 3", 4, {10, 1, 1, 6}, {9, 0, 1, 6}});
    run_test((TestCase){"single item", 1, {5}, {5}});
    run_test((TestCase){"equal price counts", 3, {7, 7, 7}, {0, 0, 7}});
    run_test((TestCase){"falling", 3, {5, 4, 3}, {1, 1, 3}});
    run_test((TestCase){"first smaller, not smallest", 3, {9, 5, 1}, {4, 4, 1}});
    run_test((TestCase){"discount comes late", 4, {5, 8, 9, 4}, {1, 4, 5, 4}});

    printf("\n%d of %d tests passed\n", passed, total);

    benchmark();

    return 0;
}
